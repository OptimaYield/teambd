// BANIk AI — Seamless 60fps Infinite "B.ai" Kinetic Block-Morphing Engine
const PALETTE = ['#D97757', '#6E7F74', '#C8A96B', '#4A6FA5', '#7A6C8E', '#3D4852', '#8EA899', '#B58463'];

const BAI_GRID = [
  '11110000000000',
  '10001000000001',
  '10001000011000',
  '11110000000101',
  '10001000011101',
  '10001000100101',
  '11110010011101'
];

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

export function startBaiBlockMovie(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 320, H = 260;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const targets = [];
  for (let r = 0; r < BAI_GRID.length; r++) {
    for (let c = 0; c < BAI_GRID[r].length; c++) {
      if (BAI_GRID[r][c] === '1') {
        const isAccent = (c === 6 && r === 6) || (c === 13 && r === 1);
        targets.push({ tx: 36 + c * 18.5, ty: 68 + r * 20, isAccent, colIdx: c });
      }
    }
  }

  const total = targets.length + 36;
  const blocks = Array.from({ length: total }, (_, i) => {
    const ring = (i % 4) + 1;
    const baseAngle = (i / total) * Math.PI * 2 + ring * 0.55;
    const radius = 26 + ring * 24;
    const t = targets[i] || null;
    return {
      ring, baseAngle, radius,
      tx: t ? t.tx : W / 2 + Math.cos(baseAngle) * (radius + 14),
      ty: t ? t.ty : H / 2 + Math.sin(baseAngle) * (radius + 8),
      isLetter: Boolean(t),
      isAccent: t ? t.isAccent : false,
      colIdx: t ? t.colIdx : i % 14,
      color: t && t.isAccent ? '#D97757' : PALETTE[i % PALETTE.length],
      delay: (i % 10) * 0.024
    };
  });

  const smoothStep = (x) => {
    const c = Math.max(0, Math.min(1, x));
    return 0.5 - 0.5 * Math.cos(c * Math.PI);
  };

  const LOOP_SEC = 7.6;
  const startMs = performance.now();

  const frame = (now) => {
    if (!canvas.isConnected) return;
    const totalSec = (now - startMs) / 1000;
    const cycle = totalSec % LOOP_SEC;
    ctx.clearRect(0, 0, W, H);

    let morph = 0;
    if (cycle >= 1.3 && cycle < 3.2) morph = (cycle - 1.3) / 1.9;
    else if (cycle >= 3.2 && cycle < 5.7) morph = 1;
    else if (cycle >= 5.7 && cycle < 7.3) morph = 1 - (cycle - 5.7) / 1.6;

    const shimmerX = cycle >= 3.4 && cycle <= 5.5 ? ((cycle - 3.4) / 2.1) * 16 - 1 : -99;

    for (const b of blocks) {
      const m = smoothStep((morph - b.delay) / (1 - b.delay));
      const spin = totalSec * (0.36 - b.ring * 0.045);
      const rx = W / 2 + Math.cos(b.baseAngle + spin) * b.radius;
      const ry = H / 2 + Math.sin(b.baseAngle + spin) * b.radius * 0.88;
      const x = rx + (b.tx - rx) * m;
      const y = ry + (b.ty - ry) * m;
      const w = b.isLetter ? 10 + 3.5 * m : 8.5;
      const h = b.isLetter ? 12 + 3.5 * m : 10.5;
      const alpha = b.isLetter ? 0.68 + 0.32 * m : 0.58 - 0.44 * m;
      const lit = b.isLetter && Math.abs(b.colIdx - shimmerX) < 1.8;

      ctx.globalAlpha = Math.max(0.12, alpha);
      ctx.fillStyle = lit ? '#D97757' : (b.isLetter && m > 0.65 && !b.isAccent ? '#1F1E1C' : b.color);
      drawRoundRect(ctx, x - w / 2, y - h / 2, w, h, 3);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
