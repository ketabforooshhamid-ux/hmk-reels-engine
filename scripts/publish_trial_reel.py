#!/usr/bin/env python3
"""
HMK V4 True Trial-Only Publisher
Enforces Instagram Trial Reels via Graph API `trial_params: {"graduation_strategy": "MANUAL"}`.
Never relies on `share_to_feed: false` alone.
"""
import argparse
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

GRAPH_BASE = "https://graph.facebook.com/v21.0"


def post_json(url: str, payload: dict) -> dict:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_json(url: str) -> dict:
    with urllib.request.urlopen(url, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def publish_trial_reel(
    ig_user_id: str,
    access_token: str,
    video_url: str,
    caption: str,
    strategy: str = "MANUAL",
    timeout_sec: int = 180,
) -> dict:
    if strategy not in ("MANUAL", "SS_PERFORMANCE"):
        raise ValueError(f"Invalid trial graduation strategy: {strategy}")

    # 1. Create Trial Reel container with mandatory trial_params
    create_url = f"{GRAPH_BASE}/{ig_user_id}/media?access_token={urllib.parse.quote(access_token)}"
    container = post_json(
        create_url,
        {
            "media_type": "REELS",
            "video_url": video_url,
            "caption": caption,
            "trial_params": {"graduation_strategy": strategy},
        },
    )
    creation_id = container.get("id")
    if not creation_id:
        raise RuntimeError(f"Container creation failed: {container}")

    # 2. Poll until FINISHED
    deadline = time.time() + timeout_sec
    status_code = "IN_PROGRESS"
    while time.time() < deadline:
        check_url = (
            f"{GRAPH_BASE}/{creation_id}"
            f"?fields=status_code,status&access_token={urllib.parse.quote(access_token)}"
        )
        status = get_json(check_url)
        status_code = status.get("status_code", "UNKNOWN")
        if status_code == "FINISHED":
            break
        if status_code == "ERROR":
            raise RuntimeError(f"Instagram rejected container {creation_id}: {status}")
        time.sleep(10)

    if status_code != "FINISHED":
        raise TimeoutError(f"Container {creation_id} stuck at {status_code}")

    # 3. Publish Trial Reel
    publish_url = f"{GRAPH_BASE}/{ig_user_id}/media_publish?access_token={urllib.parse.quote(access_token)}"
    return post_json(publish_url, {"creation_id": creation_id})


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--episode", required=True, help="Path to episode JSON")
    parser.add_argument("--video-url", required=True, help="Public direct HTTPS MP4 URL")
    parser.add_argument("--ig-user-id", default=os.environ.get("IG_USER_ID", ""))
    parser.add_argument("--token", default=os.environ.get("IG_ACCESS_TOKEN", ""))
    args = parser.parse_args()

    ep = json.loads(Path(args.episode).read_text(encoding="utf-8"))
    strategy = ep.get("trialParams", {}).get("graduation_strategy", "MANUAL")
    result = publish_trial_reel(
        ig_user_id=args.ig_user_id,
        access_token=args.token,
        video_url=args.video_url,
        caption=ep["caption"],
        strategy=strategy,
    )
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
