#!/usr/bin/env python3
"""HMK Trial League - shared harness for every competing branch (stdlib only).

Same file on every branch. State lives in a separate git branch (default
`league-ledger`) as one small JSON file per topic/post, so concurrent branches
never produce merge conflicts.

Commands
  init            fetch the ledger branch into .league-ledger (git worktree)
  status          quota / slot table for the current round
  round           open|close a round            (owner only)
  propose-topic   validate + store a topic proposal (agent finds its own topic)
  crossover       owner: make every candidate render the SAME topic (control round)
  gate            exit 1 unless this branch may publish right now
  register        record a published Trial Reel (parses ig_publish log)
  collect         pull Instagram insights once a post is snapshot_hours old
  report          leaderboard, fairness table, tag/combination analysis, verdict
  motion-lint     check that motion signatures are really different

Nothing here publishes to Instagram. Metrics are only ever read from the Graph
API; a missing token or a failed call is recorded as a gap, never invented.
"""
import argparse
import json
import os
import re
import statistics
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from itertools import combinations
from pathlib import Path

HERE = Path(__file__).resolve().parent
SEED_CONFIG = HERE / "league.json"
LEDGER_DIR = Path(os.environ.get("LEAGUE_LEDGER_DIR", ".league-ledger"))
GRAPH = "https://graph.facebook.com/v21.0"
MEDIA_ID_RE = re.compile(r"PUBLISHED(?:_TRIAL)?_MEDIA_ID=(\d+)")


# ----------------------------------------------------------------- utilities
def die(msg, code=1):
    print(msg, file=sys.stderr)
    raise SystemExit(code)


def now_utc():
    raw = os.environ.get("LEAGUE_NOW")
    if raw:
        return datetime.fromisoformat(raw.replace("Z", "+00:00")).astimezone(timezone.utc)
    return datetime.now(timezone.utc)


def iso(dt):
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_iso(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00")).astimezone(timezone.utc)


def sh(*cmd, cwd=None, check=True):
    r = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if check and r.returncode:
        die(f"command failed: {' '.join(cmd)}\n{r.stderr.strip()}")
    return r


# -------------------------------------------------------------------- ledger
def seed_config():
    return json.loads(SEED_CONFIG.read_text(encoding="utf-8"))


def load_cfg():
    p = LEDGER_DIR / "league.json"
    if p.is_file():
        return json.loads(p.read_text(encoding="utf-8"))
    return seed_config()


def read_json(rel, default=None):
    p = LEDGER_DIR / rel
    if not p.is_file():
        return default
    return json.loads(p.read_text(encoding="utf-8"))


def write_json(rel, obj):
    p = LEDGER_DIR / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(obj, ensure_ascii=False, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def read_dir(sub):
    d = LEDGER_DIR / sub
    if not d.is_dir():
        return []
    return [json.loads(p.read_text(encoding="utf-8")) for p in sorted(d.glob("*.json"))]


def get_state():
    return read_json("state.json", {"current_round": None, "rounds": {}})


def commit_push(message):
    if os.environ.get("LEAGUE_PUSH") != "1":
        return
    branch = load_cfg().get("ledger_branch", "league-ledger")
    sh("git", "add", "-A", cwd=LEDGER_DIR)
    if not sh("git", "status", "--porcelain", cwd=LEDGER_DIR).stdout.strip():
        return
    sh("git", "-c", "user.name=league-bot", "-c", "user.email=league-bot@users.noreply.github.com",
       "commit", "-m", f"{message} [skip ci]", cwd=LEDGER_DIR)
    for _ in range(6):
        if sh("git", "push", "origin", f"HEAD:{branch}", cwd=LEDGER_DIR, check=False).returncode == 0:
            return
        sh("git", "pull", "--rebase", "origin", branch, cwd=LEDGER_DIR)
    die("ledger push failed after retries")


def cmd_init(_a):
    branch = seed_config().get("ledger_branch", "league-ledger")
    if (LEDGER_DIR / ".git").exists():
        sh("git", "fetch", "origin", branch, cwd=LEDGER_DIR)
        sh("git", "reset", "--hard", f"origin/{branch}", cwd=LEDGER_DIR)
    else:
        sh("git", "fetch", "origin", f"{branch}:refs/remotes/origin/{branch}")
        sh("git", "worktree", "add", "-f", "-B", branch, str(LEDGER_DIR), f"origin/{branch}")
    print(f"ledger ready at {LEDGER_DIR} (branch {branch})")


# ------------------------------------------------------------------ helpers
def resolve_candidate(cfg, wanted):
    cid = wanted or os.environ.get("LEAGUE_CANDIDATE")
    if not cid:
        br = os.environ.get("GITHUB_REF_NAME") or sh("git", "rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
        for c in cfg["candidates"]:
            if c["branch"] == br:
                cid = c["id"]
    for i, c in enumerate(cfg["candidates"]):
        if c["id"] == cid:
            return i, c
    die(f"candidate not found (id={cid!r}); set --candidate or LEAGUE_CANDIDATE")


def active_candidates(cfg):
    return [c for c in cfg["candidates"] if c.get("active", True)]


def round_cfg(cfg, n):
    for r in cfg["rounds"]:
        if r["n"] == n:
            return r
    die(f"round {n} is not defined in league.json")


def current_round(cfg):
    st = get_state()
    n = st.get("current_round")
    if not n:
        die("no round is open yet (owner must run: league.py round open 1)")
    return n, st["rounds"].get(str(n), {})


def assigned_slot(cfg, cand_idx, rnd):
    slots = cfg["slots_utc"]
    return slots[(cand_idx + rnd - 1) % len(slots)]


def slot_offset_min(when, hhmm):
    h, m = (int(x) for x in hhmm.split(":"))
    best = None
    for d in (-1, 0, 1):
        t = (when + timedelta(days=d)).replace(hour=h, minute=m, second=0, microsecond=0)
        diff = round((when - t).total_seconds() / 60)
        if best is None or abs(diff) < abs(best):
            best = diff
    return best


AR2FA = str.maketrans({"ي": "ی", "ك": "ک", "ة": "ه", "ؤ": "و", "أ": "ا", "إ": "ا"})
STRIP = re.compile("[\u064b-\u065f\u0670\u0640\u200c\u200d\u200e\u200f]")
STOP = set("و در از به که را با این آن یا برای تا هم چرا چطور چه است بود های ها یک ی می نمی ما".split())


def tokens(text):
    t = STRIP.sub("", (text or "").translate(AR2FA)).lower()
    return {w for w in re.findall(r"[^\W_]+", t, re.UNICODE) if len(w) > 1 and w not in STOP}


def too_similar(a, b, cfg):
    ta, tb = tokens(a), tokens(b)
    if not ta or not tb:
        return False
    inter = len(ta & tb)
    rules = cfg["topic_rules"]
    jacc = inter / len(ta | tb)
    contain = inter / min(len(ta), len(tb))
    return jacc >= rules["jaccard_reject"] or (min(len(ta), len(tb)) >= 3 and contain >= rules["containment_reject"])


def posts_of(cid, rnd=None, include_void=False):
    out = []
    for p in read_dir("posts"):
        if p["candidate"] != cid or (rnd is not None and p["round"] != rnd):
            continue
        if p.get("status") == "void" and not include_void:
            continue
        out.append(p)
    return out


# ----------------------------------------------------------------- commands
def cmd_round(a):
    cfg = load_cfg()
    round_cfg(cfg, a.n)
    st = get_state()
    st.setdefault("rounds", {})
    if a.action == "open":
        st["current_round"] = a.n
        st["rounds"][str(a.n)] = {"status": "open", "opened_at": iso(now_utc()), "type": round_cfg(cfg, a.n)["type"]}
    else:
        st["rounds"].setdefault(str(a.n), {})["status"] = "closed"
        st["rounds"][str(a.n)]["closed_at"] = iso(now_utc())
    write_json("state.json", st)
    commit_push(f"league: round {a.n} {a.action}")
    print(f"round {a.n}: {a.action}")


def validate_proposal(p, cfg):
    rules, errs = cfg["topic_rules"], []
    for k, mn in (("topic", 6), ("hook", 8), ("angle", 8), ("discovery_method", 8), ("category", 2)):
        if len(str(p.get(k, "")).strip()) < mn:
            errs.append(f"'{k}' missing or too short (min {mn} chars)")
    if p.get("discovery_type") not in rules["discovery_types"]:
        errs.append(f"discovery_type must be one of {rules['discovery_types']}")
    if p.get("hook_type", "other") not in rules["hook_types"]:
        errs.append(f"hook_type must be one of {rules['hook_types']}")
    ev = p.get("evidence") or []
    good = [e for e in ev if isinstance(e, dict) and e.get("type") and len(str(e.get("ref", "")).strip()) >= 8]
    if len(good) < rules["min_evidence"]:
        errs.append(f"need >= {rules['min_evidence']} evidence items with type + ref (url or concrete note)")
    return errs


def cmd_propose_topic(a):
    cfg = load_cfg()
    idx, cand = resolve_candidate(cfg, a.candidate)
    rnd, rinfo = current_round(cfg)
    if rinfo.get("status") != "open":
        die(f"round {rnd} is not open")
    if round_cfg(cfg, rnd)["type"] != "free":
        die(f"round {rnd} is a crossover round: topic is assigned by the owner")
    proposal = json.loads(Path(a.file).read_text(encoding="utf-8"))
    errs = validate_proposal(proposal, cfg)
    if errs:
        die("PROPOSAL REJECTED:\n- " + "\n- ".join(errs))
    horizon = now_utc() - timedelta(days=cfg["topic_rules"]["dedupe_days"])
    mine = 0
    for t in read_dir("topics"):
        if t["candidate"] == cand["id"] and t["round"] == rnd:
            mine += 1
        recent = parse_iso(t["created_at"]) >= horizon or t["round"] == rnd
        if recent and t["candidate"] != cand["id"] and too_similar(proposal["topic"], t["topic"], cfg):
            die(f"PROPOSAL REJECTED: too similar to {t['id']} by {t['candidate']} ({t['topic']!r}). Find your own angle.")
    if mine >= cfg["topic_rules"]["max_proposals_per_round"]:
        die("PROPOSAL REJECTED: proposal limit for this round reached")
    tid = f"r{rnd}-{cand['id']}-{mine + 1}"
    rec = {**proposal, "id": tid, "candidate": cand["id"], "round": rnd, "status": "approved",
           "shared": False, "created_at": iso(now_utc())}
    write_json(f"topics/{tid}.json", rec)
    commit_push(f"league: topic {tid}")
    print(f"TOPIC_ID={tid}")


def cmd_crossover(a):
    cfg = load_cfg()
    rnd = a.round
    if round_cfg(cfg, rnd)["type"] != "crossover":
        die(f"round {rnd} is not a crossover round")
    text, source = a.topic, None
    if not text:
        scored = [p for p in compute_scores(cfg) if p.get("rel") is not None]
        if not scored:
            die("no collected free-round posts yet; pass --topic 'text' to choose manually")
        best = max(scored, key=lambda p: p["rel"])
        src = next(t for t in read_dir("topics") if t["id"] == best["topic_id"])
        text, source = src["topic"], src["id"]
    for c in active_candidates(cfg):
        tid = f"r{rnd}-{c['id']}-shared"
        write_json(f"topics/{tid}.json", {
            "id": tid, "candidate": c["id"], "round": rnd, "topic": text, "status": "approved", "shared": True,
            "category": "shared", "hook": "", "angle": "write your own script and angle for this topic",
            "discovery_type": "other", "discovery_method": "owner-assigned crossover topic",
            "source_topic": source, "created_at": iso(now_utc())})
    commit_push(f"league: crossover topic for round {rnd}")
    print(f"crossover topic set for round {rnd}: {text}")


def cmd_gate(a):
    cfg = load_cfg()
    idx, cand = resolve_candidate(cfg, a.candidate)
    problems, notes = [], []
    if not cand.get("active", True):
        problems.append("candidate is not active in league.json")
    rnd, rinfo = current_round(cfg)
    if rinfo.get("status") != "open":
        problems.append(f"round {rnd} is not open")
    topic = None
    if not a.topic_id:
        problems.append("no topic id: run propose-topic first and pass league_topic_id")
    else:
        topic = read_json(f"topics/{a.topic_id}.json")
        if not topic:
            problems.append(f"topic {a.topic_id} not found in ledger")
        else:
            if topic["candidate"] != cand["id"]:
                problems.append("topic belongs to another candidate")
            if topic["round"] != rnd:
                problems.append(f"topic is for round {topic['round']}, current round is {rnd}")
            if topic.get("status") != "approved":
                problems.append(f"topic status is {topic.get('status')}")
    used = len(posts_of(cand["id"], rnd))
    quota = cfg["posts_per_round"]
    if used >= quota:
        problems.append(f"quota used: {used}/{quota} posts in round {rnd}")
    if topic and any(p["topic_id"] == topic["id"] for p in posts_of(cand["id"], rnd)):
        problems.append("this topic already has a registered post")
    slot = assigned_slot(cfg, idx, rnd)
    off = slot_offset_min(now_utc(), slot)
    if abs(off) > cfg["slot_tolerance_min"]:
        msg = f"outside assigned slot {slot} UTC by {off:+d} min (tolerance {cfg['slot_tolerance_min']})"
        (problems if cfg["slot_enforcement"] == "strict" else notes).append(msg)
    for n in notes:
        print(f"WARN: {n}")
    if problems:
        die("GATE BLOCKED (" + cand["id"] + "):\n- " + "\n- ".join(problems))
    print(f"GATE OK: {cand['id']} round {rnd} topic {a.topic_id} slot {slot} UTC (offset {off:+d} min)")


def ig_get(path, params, token):
    url = f"{GRAPH}/{path}?{urllib.parse.urlencode({**params, 'access_token': token})}"
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.loads(r.read().decode("utf-8")), None
    except urllib.error.HTTPError as e:
        return None, f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:300]}"
    except Exception as e:  # noqa: BLE001
        return None, str(e)[:300]


def cmd_register(a):
    cfg = load_cfg()
    idx, cand = resolve_candidate(cfg, a.candidate)
    rnd, _ = current_round(cfg)
    media_id = a.media_id
    if not media_id and a.log:
        m = MEDIA_ID_RE.search(Path(a.log).read_text(encoding="utf-8", errors="replace"))
        media_id = m.group(1) if m else None
    if not media_id:
        die("REGISTER FAILED: no media id (pass --media-id or a --log containing PUBLISHED_MEDIA_ID=...)")
    topic = read_json(f"topics/{a.topic_id}.json")
    if not topic or topic["candidate"] != cand["id"] or topic["round"] != rnd:
        die("REGISTER FAILED: topic is missing, belongs to another candidate, or is for another round")
    if read_json(f"posts/{media_id}.json"):
        die(f"REGISTER FAILED: media {media_id} is already registered")
    if len(posts_of(cand["id"], rnd)) >= cfg["posts_per_round"]:
        die("REGISTER FAILED: quota already used for this round (owner can mark the extra post void)")
    when = parse_iso(a.published_at) if a.published_at else now_utc()
    permalink = a.permalink
    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if token and not permalink:
        data, err = ig_get(media_id, {"fields": "permalink,timestamp"}, token)
        if data:
            permalink = data.get("permalink")
            if data.get("timestamp") and not a.published_at:
                when = parse_iso(data["timestamp"].replace("+0000", "+00:00"))
        elif err:
            print(f"WARN: permalink lookup failed: {err}")
    sig = cfg["motion_signatures"].get(cand["id"], {})
    tags = [f"style:{cand['style']}", f"voice:{cand.get('voice', 'unknown')}",
            f"motion:{sig.get('primary_move', 'undeclared')}", f"camera:{sig.get('camera', 'undeclared')}",
            f"category:{topic.get('category', 'unknown')}", f"discovery:{topic.get('discovery_type', 'other')}",
            f"hook:{topic.get('hook_type', 'other')}"]
    tags += [t for t in (a.tags or "").split(",") if t.strip()]
    slot = assigned_slot(cfg, idx, rnd)
    post = {"id": media_id, "candidate": cand["id"], "round": rnd, "topic_id": topic["id"], "media_id": media_id,
            "permalink": permalink, "published_at": iso(when), "trial": True, "status": "published",
            "snapshot_due": iso(when + timedelta(hours=cfg["snapshot_hours"])), "tags": sorted(set(tags)),
            "slot_utc": slot, "slot_offset_min": slot_offset_min(when, slot), "metrics": None}
    write_json(f"posts/{media_id}.json", post)
    commit_push(f"league: post {media_id} ({cand['id']} r{rnd})")
    print(f"REGISTERED {media_id} for {cand['id']} round {rnd}; snapshot due {post['snapshot_due']}")


def cmd_collect(a):
    cfg = load_cfg()
    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if not token:
        print("SKIP collect: IG_ACCESS_TOKEN is not set (nothing is invented; posts stay pending)")
        return
    n_ok = 0
    for p in read_dir("posts"):
        if p["status"] not in ("published", "collect_failed") or (not a.force and now_utc() < parse_iso(p["snapshot_due"])):
            continue
        metrics, errors = {}, {}
        for m in cfg["record_metrics"]:
            data, err = ig_get(f"{p['media_id']}/insights", {"metric": m}, token)
            if err or not data or not data.get("data"):
                errors[m] = err or "empty response"
                continue
            item = data["data"][0]
            val = (item.get("total_value") or {}).get("value")
            if val is None and item.get("values"):
                val = item["values"][0].get("value")
            if isinstance(val, (int, float)):
                metrics[m] = val
            else:
                errors[m] = "non-numeric value"
        p["metrics"], p["metric_errors"] = metrics, errors
        p["collected_at"] = iso(now_utc())
        p["status"] = "collected" if cfg["primary_metric"] in metrics else "collect_failed"
        write_json(f"posts/{p['id']}.json", p)
        n_ok += p["status"] == "collected"
        print(f"{p['id']}: {p['status']} {metrics.get(cfg['primary_metric'])}")
    commit_push("league: collect metrics")
    print(f"collected {n_ok} post(s)")


# ------------------------------------------------------------------- report
def compute_scores(cfg):
    """Collected posts + round-relative score (views / median views of that round)."""
    pm = cfg["primary_metric"]
    posts = [p for p in read_dir("posts") if p.get("status") == "collected" and (p.get("metrics") or {}).get(pm) is not None]
    base = statistics.median(cfg["baseline_views"]) if cfg.get("baseline_views") else None
    by_round = {}
    for p in posts:
        by_round.setdefault(p["round"], []).append(p["metrics"][pm])
    for p in posts:
        vals = by_round[p["round"]]
        med = statistics.median(vals) if len(vals) >= 3 else None
        p["views"] = p["metrics"][pm]
        p["rel"] = (p["views"] / med) if med else None
        p["lift"] = (p["views"] / base) if base else None
    return posts


def fmt(x, d=2):
    return "-" if x is None else f"{x:.{d}f}"


def build_report(cfg):
    posts = compute_scores(cfg)
    cands = active_candidates(cfg)
    st = get_state()
    out = ["# HMK Trial League report", f"generated {iso(now_utc())}", ""]
    out.append("## Fairness (posts per round vs quota)")
    out.append("| candidate | " + " | ".join(f"r{r['n']}" for r in cfg["rounds"]) + " | total |")
    out.append("|---|" + "---|" * (len(cfg["rounds"]) + 1))
    unfair = []
    for c in cands:
        row, total = [], 0
        for r in cfg["rounds"]:
            n = len(posts_of(c["id"], r["n"]))
            total += n
            row.append(f"{n}/{cfg['posts_per_round']}")
            if st.get("rounds", {}).get(str(r["n"]), {}).get("status") == "closed" and n < cfg["posts_per_round"]:
                unfair.append(f"{c['id']} missed round {r['n']}")
        out.append(f"| {c['id']} | " + " | ".join(row) + f" | {total} |")
    if unfair:
        out += ["", "UNFAIR - closed rounds with missing posts: " + "; ".join(unfair)]
    out += ["", "## Leaderboard (primary metric: " + cfg["primary_metric"] + ")",
            "| candidate | posts | mean rel | median views | mean lift vs baseline | per round rel |", "|---|---|---|---|---|---|"]
    summary = {}
    for c in cands:
        mine = [p for p in posts if p["candidate"] == c["id"]]
        rels = [p["rel"] for p in mine if p["rel"] is not None]
        per_round = {p["round"]: p["rel"] for p in mine}
        summary[c["id"]] = {"n": len(mine), "mean_rel": statistics.mean(rels) if rels else None, "per_round": per_round}
        views = [p["views"] for p in mine]
        lifts = [p["lift"] for p in mine if p["lift"] is not None]
        out.append(f"| {c['id']} | {len(mine)} | {fmt(summary[c['id']]['mean_rel'])} | "
                   f"{fmt(statistics.median(views) if views else None, 0)} | {fmt(statistics.mean(lifts) if lifts else None)} | "
                   + ", ".join(f"r{k}:{fmt(v)}" for k, v in sorted(per_round.items())) + " |")
    dec = cfg["decision"]
    out += ["", "## Verdict"]
    ranked = sorted((c for c in summary if summary[c]["mean_rel"] is not None), key=lambda c: -summary[c]["mean_rel"])
    short = [c["id"] for c in cands if summary[c["id"]]["n"] < dec["min_posts_each"]]
    verdict = "INCONCLUSIVE"
    if short:
        out.append(f"INCONCLUSIVE: every candidate needs >= {dec['min_posts_each']} collected posts; still short: {', '.join(short)}")
    elif len(ranked) < 2:
        out.append("INCONCLUSIVE: not enough scored posts")
    else:
        lead, second = ranked[0], ranked[1]
        ratio = summary[lead]["mean_rel"] / summary[second]["mean_rel"] if summary[second]["mean_rel"] else float("inf")
        cross_rounds = [r["n"] for r in cfg["rounds"] if r["type"] == "crossover"]
        cross_ok = True
        if dec["require_crossover_lead"]:
            scores = {c: [summary[c]["per_round"].get(r) for r in cross_rounds if summary[c]["per_round"].get(r) is not None] for c in summary}
            avg = {c: statistics.mean(v) for c, v in scores.items() if v}
            cross_ok = bool(avg) and max(avg, key=avg.get) == lead
        if ratio >= dec["margin"] and cross_ok:
            verdict = f"WINNER: {lead}"
            out.append(f"WINNER: {lead} (mean rel x{ratio:.2f} vs {second}, leads the shared-topic crossover round)")
        else:
            out.append(f"NO CLEAR WINNER: leader {lead} is x{ratio:.2f} vs {second} (needs >= x{dec['margin']}); "
                       f"crossover lead: {'yes' if cross_ok else 'no'}")
    voices = {c.get("voice") for c in cands}
    off_slot = [p["id"] for p in posts if abs(p.get("slot_offset_min", 0)) > cfg["slot_tolerance_min"]]
    out += ["", "## Confound warnings"]
    out.append("- voice differs across candidates: " + ", ".join(sorted(map(str, voices))) if len(voices) > 1 else "- voice identical across candidates")
    out.append(f"- posts outside slot tolerance: {', '.join(off_slot) if off_slot else 'none'}")
    out.append(f"- baseline median {statistics.median(cfg['baseline_views']):.0f} views is from older posts; used for scale only")
    scored = [p for p in posts if p["rel"] is not None]
    tag_rel = {}
    for p in scored:
        for t in p["tags"]:
            tag_rel.setdefault(t, []).append(p["rel"])
    out += ["", "## What works (tags with >= 2 posts, mean rel)"]
    rows = sorted(((statistics.mean(v), t, len(v)) for t, v in tag_rel.items() if len(v) >= 2), reverse=True)
    out += [f"- {t}: {m:.2f} (n={n})" for m, t, n in rows[:8]] or ["- not enough data"]
    pair_rel, tag_posts = {}, {}
    for p in scored:
        for t in p["tags"]:
            tag_posts.setdefault(t, set()).add(p["id"])
        for x, y in combinations(sorted(p["tags"]), 2):
            if x.split(":")[0] != y.split(":")[0]:
                pair_rel.setdefault((x, y), []).append(p["rel"])
    out += ["", "## Combinations that work together (pairs of different tag kinds, n >= 2; collinear tags skipped)"]
    prow = sorted(((statistics.mean(v), k, len(v)) for k, v in pair_rel.items()
                   if len(v) >= 2 and tag_posts[k[0]] != tag_posts[k[1]]), reverse=True)
    out += [f"- {k[0]} + {k[1]}: {m:.2f} (n={n})" for m, k, n in prow[:8]] or ["- not enough data"]
    return "\n".join(out) + "\n", {"verdict": verdict, "summary": summary}


def cmd_report(a):
    cfg = load_cfg()
    text, data = build_report(cfg)
    if a.json:
        print(json.dumps(data, ensure_ascii=False, indent=2))
    else:
        print(text)
    if LEDGER_DIR.is_dir():
        (LEDGER_DIR / "report.md").write_text(text, encoding="utf-8")
        commit_push("league: report")


def cmd_status(_a):
    cfg = load_cfg()
    st = get_state()
    rnd = st.get("current_round")
    print(f"round: {rnd} {st.get('rounds', {}).get(str(rnd), {}) if rnd else ''}")
    print(f"{'candidate':26} {'branch':40} {'slot':6} posts")
    for i, c in enumerate(cfg["candidates"]):
        if not rnd:
            break
        used = len(posts_of(c["id"], rnd))
        print(f"{c['id']:26} {c['branch']:40} {assigned_slot(cfg, i, rnd):6} {used}/{cfg['posts_per_round']}"
              + ("" if c.get("active", True) else "  (inactive)"))


def cmd_motion_lint(_a):
    cfg = load_cfg()
    need = ["primary_move", "camera", "timing", "transition", "signature_gag"]
    errs = []
    sigs = cfg.get("motion_signatures", {})
    for c in active_candidates(cfg):
        s = sigs.get(c["id"])
        if not s:
            errs.append(f"{c['id']}: no motion signature")
            continue
        errs += [f"{c['id']}: missing '{k}'" for k in need if not str(s.get(k, "")).strip()]
    for k in ("primary_move", "camera", "transition"):
        seen = {}
        for cid, s in sigs.items():
            seen.setdefault(s.get(k), []).append(cid)
        errs += [f"'{k}' = {v!r} shared by {ids}" for v, ids in seen.items() if len(ids) > 1]
    if errs:
        die("MOTION LINT FAILED:\n- " + "\n- ".join(errs))
    print(f"MOTION LINT OK: {len(sigs)} distinct signatures")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("init").set_defaults(fn=cmd_init)
    sub.add_parser("status").set_defaults(fn=cmd_status)
    sub.add_parser("motion-lint").set_defaults(fn=cmd_motion_lint)
    p = sub.add_parser("round"); p.add_argument("action", choices=["open", "close"]); p.add_argument("n", type=int); p.set_defaults(fn=cmd_round)
    p = sub.add_parser("propose-topic"); p.add_argument("--file", required=True); p.add_argument("--candidate"); p.set_defaults(fn=cmd_propose_topic)
    p = sub.add_parser("crossover"); p.add_argument("--round", type=int, required=True); p.add_argument("--topic"); p.set_defaults(fn=cmd_crossover)
    p = sub.add_parser("gate"); p.add_argument("--topic-id", default=""); p.add_argument("--candidate"); p.set_defaults(fn=cmd_gate)
    p = sub.add_parser("register"); p.add_argument("--topic-id", required=True); p.add_argument("--candidate")
    p.add_argument("--log"); p.add_argument("--media-id"); p.add_argument("--permalink"); p.add_argument("--published-at"); p.add_argument("--tags"); p.set_defaults(fn=cmd_register)
    p = sub.add_parser("collect"); p.add_argument("--force", action="store_true"); p.set_defaults(fn=cmd_collect)
    p = sub.add_parser("report"); p.add_argument("--json", action="store_true"); p.set_defaults(fn=cmd_report)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
