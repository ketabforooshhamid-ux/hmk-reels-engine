import * as k from "./signature_kit.ts";
const eq = (c: boolean, m: string) => { if (!c) { console.error("FAIL", m); process.exit(1); } };
eq(k.stepped(5, 2) === 4 && k.stepped(6, 2) === 6, "stepped");
eq(k.noise(1.5) === k.noise(1.5), "noise deterministic");
let mx = 0; for (let f = 0; f < 600; f++) { const h = k.handheld(f, 3, 7); mx = Math.max(mx, Math.abs(h.x), Math.abs(h.y)); }
eq(mx <= 3.0001 && mx > 0.3, `handheld bounded & alive (max ${mx.toFixed(2)})`);
eq(k.snapZoom(0, [10]) === 1 && k.snapZoom(13, [10]) > 1.1 && k.snapZoom(40, [10]) === 1, "snapZoom");
eq(k.holdThenSnap(5, [10, 50]) === 0 && k.holdThenSnap(14, [10, 50]) === 1 && Math.abs(k.holdThenSnap(60, [10, 50]) - 2) < 1e-9, "holdThenSnap");
const w0 = k.whipPan(0, 10), w1 = k.whipPan(14, 10), w2 = k.whipPan(30, 10);
eq(w0.offsetX === 0 && w2.offsetX === 1080 && w1.blurPx > 0 && w2.blurPx === 0, "whipPan");
eq(k.shadowWipe(0, 5) === 0 && k.shadowWipe(30, 5) === 100, "shadowWipe");
const r0 = k.rackFocus(0, 5), r1 = k.rackFocus(60, 5); eq(r0.nearBlur === 0 && r1.nearBlur > r0.nearBlur && r1.farBlur === 0, "rackFocus");
const b = k.brickDrop(0, 3, 10); eq(b.opacity === 0, "brick hidden before start"); eq(Math.abs(k.brickDrop(200, 3, 10).y) < 3.01, "brick settled");
eq(k.strikeProgress(0, 5) === 0 && k.strikeProgress(50, 5) === 1, "strike");
eq(k.silenceBeat(95, 100) === 0 && k.silenceBeat(80, 100) === 1 && k.silenceBeat(100, 100) === 1, "silenceBeat");
console.log("signature_kit: all checks passed");
