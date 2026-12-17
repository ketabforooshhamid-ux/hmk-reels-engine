import base64, json, os, subprocess, time
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

BASE = os.path.dirname(os.path.abspath(__file__))
OUT_MP4 = os.path.join(BASE, "hmk_raqib_logo_story.mp4")
QA_DIR = os.path.join(BASE, "qa_frames")
os.makedirs(QA_DIR, exist_ok=True)

with open(os.path.join(BASE, "story_env.json"), "r", encoding="utf-8") as f:
    story_env = json.load(f)

with open(os.path.join(BASE, "story_scene.html"), "r", encoding="utf-8") as f:
    html = f.read()

ready_path = os.path.join(BASE, "story_scene_ready.html")
with open(ready_path, "w", encoding="utf-8") as f:
    f.write(html.replace("__STORY_ENV__", json.dumps(story_env)))

dur = float(story_env["duration"])
render_fps = 15
out_fps = 30
total_steps = int(round(dur * render_fps))
qa_times = [2.2, 9.8, 15.5, 22.0, 28.5, 36.0]
qa_steps = {int(round(qt * render_fps)): f"qa_{qt:.1f}s.jpg" for qt in qa_times}

print(f"Duration: {dur:.3f}s | Rendering {total_steps} JPEG frames @ {render_fps}fps -> {out_fps}fps MP4", flush=True)

opts = Options()
opts.add_argument("--headless=new")
opts.add_argument("--no-sandbox")
opts.add_argument("--disable-dev-shm-usage")
opts.add_argument("--disable-gpu-sandbox")
opts.add_argument("--hide-scrollbars")
opts.add_argument("--force-device-scale-factor=1")
opts.add_argument("--window-size=1080,1920")

for cand in ["/usr/bin/chromium", "/usr/bin/google-chrome"]:
    if os.path.exists(cand):
        opts.binary_location = cand
        break

driver = webdriver.Chrome(options=opts)
driver.execute_cdp_cmd("Emulation.setDeviceMetricsOverride", {
    "width": 1080, "height": 1920, "deviceScaleFactor": 1, "mobile": False
})

log_path = os.path.join(BASE, "ffmpeg_story.log")
try:
    driver.get(f"file://{ready_path}")
    driver.execute_async_script("""
        const done = arguments[arguments.length - 1];
        document.fonts.ready.then(() => setTimeout(done, 150));
    """)

    with open(log_path, "w") as log_f:
        cmd = [
            "ffmpeg", "-y",
            "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(render_fps), "-i", "-",
            "-i", os.path.join(BASE, "story_master.m4a"),
            "-r", str(out_fps),
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "21", "-preset", "fast",
            "-c:a", "copy",
            "-shortest", "-movflags", "+faststart",
            OUT_MP4
        ]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=log_f)

        t0 = time.time()
        for step in range(total_steps):
            frame_30 = step * (out_fps / render_fps)
            driver.execute_script(f"window.setFrame({frame_30:.2f}, {out_fps});")
            res = driver.execute_cdp_cmd("Page.captureScreenshot", {"format": "jpeg", "quality": 92})
            jpg = base64.b64decode(res["data"])
            proc.stdin.write(jpg)
            if step in qa_steps:
                with open(os.path.join(QA_DIR, qa_steps[step]), "wb") as qf:
                    qf.write(jpg)
            if step % 100 == 0 or step == total_steps - 1:
                elapsed = time.time() - t0
                print(f"  frame {step+1}/{total_steps} ({elapsed:.1f}s)", flush=True)

        proc.stdin.close()
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"ffmpeg exited with {ret}; check {log_path}")

    sz = os.path.getsize(OUT_MP4) / (1024 * 1024)
    print(f"DONE: {OUT_MP4} ({sz:.2f} MB) in {time.time() - t0:.1f}s", flush=True)
finally:
    driver.quit()
