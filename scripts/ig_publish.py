#!/usr/bin/env python3
"""
Direct Instagram Trial Reels Publisher only via Meta Graph API Resumable Upload (upload_type=resumable).
Zero Google Drive or third-party connector dependency; works from private GitHub Actions runners.
"""
import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

GRAPH_VERSION = "v27.0"


def http_json(url: str, method: str = "GET", params: dict | None = None, headers: dict | None = None, body: bytes | None = None):
    if params and method == "GET":
        url = f"{url}?{urllib.parse.urlencode(params)}"
    elif params and body is None:
        body = urllib.parse.urlencode(params).encode("utf-8")
        headers = {**(headers or {}), "Content-Type": "application/x-www-form-urlencoded"}

    req = urllib.request.Request(url, data=body, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        sys.exit(f"ERROR: Meta API HTTP {e.code} on {url}: {err_body}")


def main():
    p = argparse.ArgumentParser(description="Publish MP4 Trial Reel only via Meta Graph API")
    p.add_argument("--mp4", required=True, help="Path to IG-ready MP4 (<7MB recommended)")
    p.add_argument("--caption", default="", help="Reel caption text")
    p.add_argument("--caption-file", default="", help="Optional UTF-8 caption file")
    p.add_argument("--trial", action="store_true", required=True, help="Required: publish as Instagram Trial Reel only (graduation_strategy=MANUAL)")
    p.add_argument("--dry-run", action="store_true", help="Validate inputs without calling Meta API")
    args = p.parse_args()

    mp4_path = Path(args.mp4).resolve()
    if not mp4_path.exists():
        sys.exit(f"ERROR: MP4 not found: {mp4_path}")

    caption = args.caption
    if args.caption_file:
        caption = Path(args.caption_file).read_text(encoding="utf-8").strip()

    file_size = mp4_path.stat().st_size
    print(f"Prepared MP4: {mp4_path.name} ({file_size / (1024 * 1024):.2f} MB)")

    if args.dry_run:
        print("DRY RUN: skipping Meta Graph API upload.")
        return

    ig_user_id = os.environ.get("IG_USER_ID", "").strip()
    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if not ig_user_id or not token:
        sys.exit("ERROR: IG_USER_ID and IG_ACCESS_TOKEN environment variables are required.")

    # 1. Initialize Resumable Upload Container
    init_url = f"https://graph.facebook.com/{GRAPH_VERSION}/{ig_user_id}/media"
    init_params = {
        "media_type": "REELS",
        "upload_type": "resumable",
        "thumb_offset": 0,
        "caption": caption,
        "access_token": token,
    }
    # Trial is mandatory. Never create a regular Reel from this competitor branch.
    init_params["trial_params"] = json.dumps({"graduation_strategy": "MANUAL"})
    init_res = http_json(
        init_url,
        method="POST",
        params=init_params,
    )
    container_id = init_res.get("id")
    upload_uri = init_res.get("uri") or f"https://rupload.facebook.com/ig-api-upload/{GRAPH_VERSION}/{container_id}"
    if not container_id:
        sys.exit(f"ERROR: Failed to create container: {init_res}")
    print(f"Created IG container: {container_id}")

    # 2. Upload binary MP4 bytes directly to rupload.facebook.com
    mp4_bytes = mp4_path.read_bytes()
    upload_res = http_json(
        upload_uri,
        method="POST",
        headers={
            "Authorization": f"OAuth {token}",
            "offset": "0",
            "file_size": str(file_size),
            "Content-Type": "application/octet-stream",
        },
        body=mp4_bytes,
    )
    print(f"Uploaded bytes to Meta: {upload_res}")

    # 3. Poll container status until FINISHED
    status_url = f"https://graph.facebook.com/{GRAPH_VERSION}/{container_id}"
    for attempt in range(24):
        st = http_json(status_url, method="GET", params={"fields": "status_code,status", "access_token": token})
        code = st.get("status_code")
        print(f"Container status [{attempt + 1}/24]: {code}")
        if code == "FINISHED":
            break
        if code in ("ERROR", "EXPIRED"):
            sys.exit(f"ERROR: Container failed: {st}")
        time.sleep(5)
    else:
        sys.exit("ERROR: Timed out waiting for IG container processing.")

    # 4. Publish Reel
    pub_url = f"https://graph.facebook.com/{GRAPH_VERSION}/{ig_user_id}/media_publish"
    pub_res = http_json(
        pub_url,
        method="POST",
        params={"creation_id": container_id, "access_token": token},
    )
    print(f"PUBLISHED_MEDIA_ID={pub_res.get('id')}")


if __name__ == "__main__":
    main()
