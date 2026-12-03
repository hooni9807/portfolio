// Animated version of test 2: the same room drawn as an illustration, with the dog moved by the
// fixture's dense tracks and posed by the scenario segment. The hidden <video> stays the clock, so
// the scene ribbon, analysis and name-tag overlay keep working unchanged.
// Copied from PawDay dist/js/scene-anim.js; interpolate() is the app's tracking.js version, simplified.
function interpolate(tracks, t) {
  const list = [...(tracks || [])].sort((a, b) => a.atSeconds - b.atSeconds);
  const prev = list.filter(s => s.atSeconds <= t).at(-1), next = list.find(s => s.atSeconds > t);
  if (!prev || !next || !prev.dogs[0] || !next.dogs[0] || next.atSeconds - prev.atSeconds > 2) return prev?.dogs || [];
  const k = (t - prev.atSeconds) / (next.atSeconds - prev.atSeconds), a = prev.dogs[0].box, b = next.dogs[0].box;
  return [{ ...prev.dogs[0], box: a.map((v, i) => v + (b[i] - v) * k) }];
}

// Room layout in video coordinates (0..1), traced from the test 2 camera.
const ROOM = {
  mat: [[.33, .29], [.5, .27], [.54, .34], [.36, .37]],
  bowl: [.79, .47], toy: [.36, .385],
  stand: [.56, .16, .21, .2], tv: [.62, .06, .11, .1],
};
const POSE_LABEL = { rest: '쉬는 중', active: '움직이는 중', food: '그릇 앞', attention: '확인할 장면', play: '장난감 놀이' };
const COLOR = { rest: '#8475ac', active: '#5f9b7c', food: '#e09a4f', attention: '#c4554d', play: '#5f9b7c' };

function segmentAt(fixture, t) {
  return fixture?.segments?.find(s => t >= s.start && t < s.end) || fixture?.segments?.at(-1);
}
function poly(g, pts, W, H) { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * W, y * H)); g.closePath(); }
function round(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

function drawRoom(g, W, H, t, seg) {
  // Walls and floor
  const wall = g.createLinearGradient(0, 0, 0, H * .35); wall.addColorStop(0, '#eef0ea'); wall.addColorStop(1, '#e3e6dd');
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  const floor = g.createLinearGradient(0, H * .2, 0, H); floor.addColorStop(0, '#e7dccb'); floor.addColorStop(1, '#d9c9b1');
  g.fillStyle = floor; poly(g, [[.12, .24], [.9, .2], [1, .55], [1, 1], [0, 1], [0, .4]], W, H); g.fill();
  g.strokeStyle = '#d2c3ab55'; g.lineWidth = 1;
  for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(W * (.12 + i * .09), H * .23); g.lineTo(W * (i * .14 - .2), H); g.stroke(); }
  // Window with soft daylight
  g.fillStyle = '#f8fbfb'; g.fillRect(W * .16, 0, W * .26, H * .2);
  g.strokeStyle = '#cfd6d4'; g.lineWidth = 2; g.strokeRect(W * .16, 0, W * .26, H * .2);
  g.beginPath(); g.moveTo(W * .29, 0); g.lineTo(W * .29, H * .2); g.stroke();
  const sun = g.createRadialGradient(W * .32, H * .3, 4, W * .32, H * .3, W * .25); sun.addColorStop(0, '#fff8e255'); sun.addColorStop(1, '#fff8e200');
  g.fillStyle = sun; g.fillRect(0, 0, W, H);
  // Plant
  g.fillStyle = '#c9a77c'; round(g, W * .1, H * .17, W * .035, H * .07, 3); g.fill();
  g.fillStyle = '#6f9a6a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(W * (.105 + Math.sin(i * 1.7) * .02), H * (.12 + i * .012), W * .022, H * .03, i, 0, 7); g.fill(); }
  // TV stand and TV
  const [sx, sy, sw, sh] = ROOM.stand;
  g.fillStyle = '#d4b58a'; round(g, W * sx, H * sy, W * sw, H * sh, 6); g.fill();
  g.fillStyle = '#c4a374'; g.fillRect(W * sx, H * (sy + sh * .62), W * sw, H * sh * .38);
  const [tx, ty, tw, th] = ROOM.tv; g.fillStyle = '#2f3532'; round(g, W * tx, H * ty, W * tw, H * th, 3); g.fill();
  g.fillStyle = '#6f9a6a'; g.beginPath(); g.ellipse(W * .75, H * .17, W * .025, H * .035, 0, 0, 7); g.fill();
  // Door on the right
  g.fillStyle = '#f4f4f0'; g.fillRect(W * .9, H * .02, W * .07, H * .48);
  g.strokeStyle = '#d6d9d2'; g.strokeRect(W * .9, H * .02, W * .07, H * .48);
  // Mat
  g.fillStyle = '#efe6d6'; poly(g, ROOM.mat, W, H); g.fill(); g.strokeStyle = '#dccfb8'; g.lineWidth = 2; g.stroke();
  // Bowl, with ripples while the dog is at it
  const [bx, by] = ROOM.bowl;
  g.fillStyle = '#9aa3a6'; g.beginPath(); g.ellipse(W * bx, H * by, W * .028, H * .018, 0, 0, 7); g.fill();
  g.fillStyle = '#c7e0ea'; g.beginPath(); g.ellipse(W * bx, H * by - 1, W * .02, H * .011, 0, 0, 7); g.fill();
  if (seg?.type === 'food') for (let i = 0; i < 2; i++) {
    const p = (t * .8 + i / 2) % 1; g.strokeStyle = `rgba(110,160,185,${1 - p})`; g.lineWidth = 1.2;
    g.beginPath(); g.ellipse(W * bx, H * by - 1, W * .02 * p, H * .011 * p, 0, 0, 7); g.stroke();
  }
  // Sofa (front-left, drawn over the floor)
  g.fillStyle = '#00000012'; poly(g, [[.02, .36], [.14, .34], [.4, .8], [.18, .9]], W, H); g.fill();
  g.fillStyle = '#8f9e6c'; poly(g, [[0, .3], [.1, .29], [.33, .74], [.26, .8], [0, .62]], W, H); g.fill();
  g.fillStyle = '#a8b682';
  [[.08, .34, .17, .5], [.17, .5, .26, .66], [.26, .66, .32, .76]].forEach(([x1, y1, x2, y2]) => { poly(g, [[x1, y1], [x1 + .035, y1 - .01], [x2 + .04, y2 - .01], [x2, y2]], W, H); g.fill(); });
  g.fillStyle = '#8c8f96'; g.beginPath(); g.ellipse(W * .27, H * .66, W * .03, H * .03, -.6, 0, 7); g.fill();
  g.fillStyle = '#efe9dc'; poly(g, [[.25, .7], [.32, .69], [.34, .8], [.27, .81]], W, H); g.fill();
}

function drawToy(g, x, y, s, angle = 0) {
  g.save(); g.translate(x, y); g.rotate(angle);
  g.strokeStyle = '#b98b6a'; g.lineWidth = s * .18; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke();
  g.fillStyle = '#d9a37b'; [-s, s].forEach(k => { g.beginPath(); g.arc(k, 0, s * .28, 0, 7); g.fill(); });
  g.restore();
}

// Side-view golden retriever. (x, y) = paws on the floor, s = body length in px, dir = 1 right / -1 left.
function drawDog(g, x, y, s, dir, pose, phase, t, carry) {
  g.save(); g.translate(x, y); g.scale(dir, 1);
  g.fillStyle = '#00000018'; g.beginPath(); g.ellipse(0, 0, s * .55, s * .1, 0, 0, 7); g.fill();
  const fur = '#dcae6e', dark = '#c4914f', light = '#ecc996';
  if (pose === 'rest') {
    const breath = 1 + Math.sin(t * 2.2) * .03;
    g.fillStyle = fur; g.beginPath(); g.ellipse(-s * .05, -s * .16, s * .46, s * .17 * breath, 0, 0, 7); g.fill();
    g.fillStyle = dark; g.beginPath(); g.ellipse(-s * .48, -s * .1, s * .16, s * .06, .5, 0, 7); g.fill();
    g.fillStyle = light; g.fillRect(s * .18, -s * .06, s * .34, s * .06);
    g.fillStyle = fur; g.beginPath(); g.arc(s * .4, -s * .2, s * .15, 0, 7); g.fill();
    g.fillStyle = light; g.beginPath(); g.ellipse(s * .55, -s * .15, s * .09, s * .06, 0, 0, 7); g.fill();
    g.fillStyle = dark; g.beginPath(); g.ellipse(s * .36, -s * .16, s * .06, s * .1, .3, 0, 7); g.fill();
    g.strokeStyle = '#4a3a2a'; g.lineWidth = Math.max(1, s * .02); g.beginPath(); g.arc(s * .46, -s * .23, s * .03, .2, 2.9); g.stroke();
    g.restore(); return;
  }
  const moving = pose === 'walk', bob = moving ? Math.sin(phase * 2) * s * .015 : 0, head = pose === 'food' ? .2 : 0;
  // Legs (back pair first, darker)
  const leg = (lx, k, shade) => { const swing = moving ? Math.sin(phase + k) * s * .09 : 0; g.strokeStyle = shade; g.lineWidth = s * .075; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, -s * .3); g.lineTo(lx + swing, -s * .02); g.stroke(); };
  leg(-s * .3, Math.PI, dark); leg(s * .25, 0, dark); leg(-s * .22, 0, fur); leg(s * .33, Math.PI, fur);
  // Tail
  const wag = Math.sin(t * (pose === 'play' ? 14 : 7)) * .35;
  g.strokeStyle = fur; g.lineWidth = s * .08; g.beginPath(); g.moveTo(-s * .4, -s * .4 + bob); g.quadraticCurveTo(-s * .62, -s * (.55 + wag * .3), -s * .7, -s * (.42 + wag)); g.stroke();
  // Body
  g.fillStyle = fur; g.beginPath(); g.ellipse(0, -s * .4 + bob, s * .44, s * .17, 0, 0, 7); g.fill();
  g.fillStyle = light; g.beginPath(); g.ellipse(s * .05, -s * .32 + bob, s * .3, s * .07, 0, 0, 7); g.fill();
  // Head (lowered at the bowl)
  g.save(); g.translate(s * .4, -s * (head ? .38 : .5) + bob); g.rotate(head * 5);
  g.fillStyle = fur; g.beginPath(); g.arc(s * .08, -s * .05, s * .15, 0, 7); g.fill();
  g.fillStyle = light; g.beginPath(); g.ellipse(s * .24, 0, s * .1, s * .065, 0, 0, 7); g.fill();
  g.fillStyle = '#3a2d22'; g.beginPath(); g.arc(s * .33, -s * .01, s * .025, 0, 7); g.fill();
  g.beginPath(); g.arc(s * .12, -s * .09, s * .02, 0, 7); g.fill();
  g.fillStyle = dark; g.beginPath(); g.ellipse(s * .02, -s * .02, s * .06, s * .11, .25, 0, 7); g.fill();
  g.fillStyle = '#3d6aa3'; g.fillRect(-s * .07, s * .06, s * .12, s * .035);
  if (carry) drawToy(g, s * .3, s * .06, s * .14, .1);
  g.restore();
  g.restore();
}

export function attachSceneAnim(video, getFixture) {
  if (!video?.parentElement) return () => {};
  const canvas = document.createElement('canvas');
  canvas.className = 'scene-canvas'; canvas.tabIndex = 0;
  canvas.setAttribute('role', 'button'); canvas.setAttribute('aria-label', '애니메이션 장면: 누르면 재생하거나 멈춰요');
  video.after(canvas); video.parentElement.classList.add('track-host', 'scene-host');
  let frame = 0, phase = 0, last = 0;
  const toggle = () => (video.paused ? video.play().catch(() => {}) : video.pause());
  canvas.onclick = toggle;
  canvas.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } };
  const paint = () => {
    const fx = getFixture(), r = window.devicePixelRatio || 1, cw = video.clientWidth, ch = video.clientHeight;
    Object.assign(canvas.style, { width: `${cw}px`, height: `${ch}px`, left: `${video.offsetLeft}px`, top: `${video.offsetTop}px` });
    if (canvas.width !== Math.round(cw * r)) { canvas.width = Math.round(cw * r); canvas.height = Math.round(ch * r); }
    const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height, t = video.currentTime || 0, seg = segmentAt(fx, t);
    g.save(); g.beginPath(); g.roundRect(0, 0, W, H, 10 * r); g.clip();
    drawRoom(g, W, H, t, seg);
    // The detector misses the dog on some frames; the illustration keeps it on screen between known spots.
    const tracks = (fx?.denseTracks || fx?.tracks || []).filter(s => s.dogs?.length);
    const at = s => interpolate(tracks, s)[0] || tracks.reduce((best, k) => !best || Math.abs(k.atSeconds - s) < Math.abs(best.atSeconds - s) ? k : best, null)?.dogs[0];
    const now = at(t), ahead = at(t + .4);
    const play = seg?.type === 'active' && /장난감을 물고/.test(seg.label || '');
    if (!play) drawToy(g, W * ROOM.toy[0], H * ROOM.toy[1], W * .02, -.15);
    if (now) {
      const [x, y, w, h] = now.box, dx = ahead ? ahead.box[0] + ahead.box[2] / 2 - (x + w / 2) : 0;
      const speed = Math.abs(dx) + (ahead ? Math.abs(ahead.box[1] - y) : 0);
      const pose = seg?.type === 'rest' ? 'rest' : seg?.type === 'food' ? 'food' : play ? 'play' : speed > .004 ? 'walk' : 'stand';
      const stamp = performance.now(); if (!video.paused && (pose === 'walk' || pose === 'play')) phase += (stamp - (last || stamp)) / 1000 * 9; last = stamp;
      drawDog(g, W * (x + w / 2), H * (y + h * .95), Math.max(W * .06, W * w * .95), dx < -.001 ? -1 : 1, pose === 'play' ? 'walk' : pose, phase, t, play);
      if (pose === 'rest') { g.fillStyle = '#8475acaa'; g.font = `700 ${12 * r}px system-ui`; g.fillText('z', W * (x + w * .8), H * y - 4 * r - Math.sin(t * 2) * 3 * r); g.font = `700 ${9 * r}px system-ui`; g.fillText('z', W * (x + w * .9), H * y - 14 * r - Math.sin(t * 2 + 1) * 3 * r); }
    }
    // HUD: scene chip, ANIMATION badge, progress
    const label = seg ? (play ? POSE_LABEL.play : POSE_LABEL[seg.type] || '') : '', color = COLOR[play ? 'play' : seg?.type] || '#5f9b7c';
    g.font = `700 ${12 * r}px system-ui, sans-serif`;
    const text = `${label} · ${seg?.label || ''}`, tw = Math.min(g.measureText(text).width, W * .7);
    g.fillStyle = '#ffffffe6'; g.beginPath(); g.roundRect(12 * r, 12 * r, tw + 30 * r, 28 * r, 14 * r); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(25 * r, 26 * r, 4.5 * r, 0, 7); g.fill();
    g.fillStyle = '#263d34'; g.fillText(text, 36 * r, 30.5 * r, W * .7);
    g.font = `800 ${10 * r}px system-ui, sans-serif`; const badge = 'ANIMATION', bw = g.measureText(badge).width + 18 * r;
    g.fillStyle = '#2b5543'; g.beginPath(); g.roundRect(W - bw - 12 * r, 14 * r, bw, 22 * r, 11 * r); g.fill();
    g.fillStyle = '#fff'; g.fillText(badge, W - bw - 3 * r, 29 * r);
    const d = video.duration || fx?.durationSeconds || 1;
    g.fillStyle = '#2b554322'; g.fillRect(0, H - 4 * r, W, 4 * r); g.fillStyle = color; g.fillRect(0, H - 4 * r, W * Math.min(1, t / d), 4 * r);
    if (video.paused) {
      g.fillStyle = '#203f33b0'; g.beginPath(); g.arc(W / 2, H / 2, 30 * r, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(W / 2 - 9 * r, H / 2 - 13 * r); g.lineTo(W / 2 + 14 * r, H / 2); g.lineTo(W / 2 - 9 * r, H / 2 + 13 * r); g.closePath(); g.fill();
    }
    g.restore();
  };
  const loop = () => { paint(); if (!video.paused && !video.ended) frame = requestAnimationFrame(loop); };
  const events = ['loadedmetadata', 'seeked', 'timeupdate', 'pause'];
  events.forEach(e => video.addEventListener(e, paint));
  video.addEventListener('play', loop);
  const resize = new ResizeObserver(paint); resize.observe(video);
  paint();
  return () => { cancelAnimationFrame(frame); events.forEach(e => video.removeEventListener(e, paint)); video.removeEventListener('play', loop); resize.disconnect(); canvas.remove(); video.parentElement?.classList.remove('scene-host'); };
}
