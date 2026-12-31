{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)');
const gh = 'https://github.com/amanmaner011/';
const both = (p, t) => `<span class="p">${p}</span><span class="t">${t}</span>`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---- Content: edit these lists to update the site ---- */
const featured = [
  ['CloudMart', 'cloudmart-devops',
   'A practice online shop, built to learn what happens behind a real one. The whole set-up is written down as code, so it can be rebuilt from scratch.',
   'A React, Flask and PostgreSQL shop, set up to run on EKS. Terraform covers separate dev and prod environments. GitHub Actions tests, scans with Trivy and Bandit, then deploys with Helm.',
   'Terraform, EKS, Helm, GitHub Actions, Trivy, Prometheus, Grafana'],
  ['Notes app', 'Docker-Project---Django-Notes-App',
   'I took a simple notes app, packed each part into its own box and put it online. Plenty went wrong on the way. The questions further down come from it.',
   'An existing Django app that I containerised and deployed on EC2 with Compose. The README logs each problem, including a build cache that filled the 8 GB root volume.',
   'Docker Compose, EC2, Nginx, Gunicorn, Django, MySQL'],
  ['Expense tracker', 'Docker-MultiStage-Expense-Tracker',
   'An app for tracking what you spend. I packed it so only what it needs to run gets shipped, like sending the cake without the kitchen.',
   'A Spring Boot app with a multi-stage build. The final image carries only the Java runtime and the app, which waits for MySQL to pass its health check.',
   'Docker multi-stage, Compose, Spring Boot, MySQL']
];
const others = [
  ['Incident management platform', 'Collects alarms and puts the urgent ones first.', 'FastAPI, React, TimescaleDB, MongoDB and Redis, with backpressure on alerts.'],
  ['CI/CD pipeline with Jenkins', 'Builds and sends out each new version by itself.', 'Webhook-triggered runs with scripted deploy and rollback.'],
  ['CVE management API', 'A searchable list of known security holes.', 'A Flask REST API for vulnerability records.', 'CVE_Management_API'],
  ['NoteDeck', 'Sorts everyday spending notes. In progress.', 'A FastAPI expense-note parser, with tests. In progress.', 'NoteDeck'],
  ['Human detection', 'Spots and counts people in live video.', 'Detection and tracking with YOLOv8 and OpenCV.', 'Robust-Human-Detection-Tracking-Counting'],
  ['Camouflage detection', 'Picks out people in video footage.', 'YOLOv8 segmentation and tracking.', 'Camouflage-Detection']
];
/* From the problems logged in the notes app README */
const quiz = [
  { ask: ['The app is running, but visitors only see a page that loads forever.', 'Containers are healthy and curl works on the instance, but port 80 times out from outside.'],
    opts: [[['Turn it off and on again', 'Restart the stack'], ['It was already running, so nothing changes. Visitors are still stuck outside.', 'The containers were healthy. The packets never reach them.']],
      [['Unlock every door', 'Allow all inbound traffic'], ['Visitors get in. So does everyone else. Try something smaller.', 'It works, and exposes MySQL on 3306 to the internet.']],
      [['Unlock the visitors\' door', 'Allow inbound HTTP on 80'], ['That\'s it. I had left the public door locked. One small change let everyone in.', 'Right. Only port 22 was open in the security group.'], 1]] },
  { ask: ['Every update suddenly fails. The message says there is no space left.', 'docker build fails with "no space left on device" on an 8 GB root volume.'],
    opts: [[['Buy more space', 'Grow the volume'], ['It works for a while. Then it fills up again, and you pay more each month.', 'Buys time. The build cache keeps growing.']],
      [['Clear out old leftovers', 'Prune images and build cache'], ['That\'s it. Each update had kept a copy of the old one, and nobody threw them out.', 'Right. Old layers and build cache had filled the disk. Named volumes are left alone.'], 1],
      [['Delete everyone\'s notes', 'Delete the database volume'], ['There\'s space now, and every user has lost everything.', 'Frees a little space and destroys the only data that matters.']]] },
  { ask: ['You wrote ten notes yesterday. After last night\'s update, they are all gone.', 'After docker compose down and a rebuild, the MySQL tables are empty.'],
    opts: [[['Keep the notes outside the app', 'Mount a named volume'], ['That\'s it. The notes lived inside the part that gets replaced. Now they are kept safely outside it.', 'Right. mysql-data:/var/lib/mysql outlives the container.'], 1],
      [['Never update again', 'Stop recreating containers'], ['The notes are safe, but the app never improves, and one crash still wipes them.', 'Containers are meant to be replaced. The data should not depend on them.']],
      [['Take a copy every night', 'Add a nightly dump'], ['A good habit too, but you still lose everything since the last copy.', 'Worth doing as well. You still lose rows since the last dump.']]] }
];

const link = (r, n) => r ? `<a href="${gh}${r}" aria-label="${n} code on GitHub">View the code</a>` : '';
$('#featured').innerHTML = featured.map(([n, r, p, t, s], i) => `<article class="item${i ? '' : ' open'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="f${i}">${n}</button></h3><div class="fold" id="f${i}"><div><div class="in"><div><p>${both(p, t)}</p>${link(r, n)}</div><small>${s}</small></div></div></div></article>`).join('');
$('#others').innerHTML = others.map(([n, p, t, r]) => `<li><h3>${n}</h3><p>${both(p, t)}</p>${link(r, n)}</li>`).join('');
$('#featured').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const me = b.closest('.item'), on = !me.classList.contains('open');
  $$('.item').forEach(i => { const o = i === me && on; i.classList.toggle('open', o); i.querySelector('button').setAttribute('aria-expanded', o); });
};

/* ---- Questions ---- */
let q = 0;
const ask = focus => {
  $('#quiz').innerHTML = `<h3>Question ${q + 1} of ${quiz.length}</h3><p class="ask" tabindex="-1">${both(...quiz[q].ask)}</p><div class="opts">${quiz[q].opts.map(([o], i) => `<button type="button" data-i="${i}">${both(...o)}</button>`).join('')}</div><div id="reply" role="status">${both('What would you do?', 'Pick the fix.')}</div>`;
  if (focus) $('.ask').focus({ preventScroll: true });
};
$('#quiz').onclick = e => {
  if (e.target.closest('button.next')) { q++; ask(true); return; }
  const b = e.target.closest('[data-i]'); if (!b) return;
  const [, say, ok] = quiz[q].opts[b.dataset.i];
  b.className = ok ? 'yes' : 'no';
  $('#reply').innerHTML = `<p>${both(...say)}</p>${!ok ? '' : q === quiz.length - 1 ? `<a class="next" href="${gh}Docker-Project---Django-Notes-App">See the real project</a>` : '<button type="button" class="next">Next question</button>'}`;
};
ask();

/* ---- Words that light up as you read ---- */
$$('.read>span').forEach(s => { s.innerHTML = s.textContent.split(' ').map(w => `<i>${w}</i>`).join(' '); });
const read = () => {
  if (still.matches) return;
  const r = $('.read').getBoundingClientRect(), k = clamp((innerHeight * .9 - r.top) / (r.height + innerHeight * .3));
  $$('.read>span').forEach(s => { const w = s.children; for (let i = 0; i < w.length; i++) w[i].style.opacity = .18 + .82 * clamp(k * (w.length + 6) - i, 0, 6) / 6; });
};

/* ---- Plain or technical, keeping the reader's place ---- */
const setMode = m => {
  const keep = $$('h2,h3,.read').find(e => e.offsetParent && e.getBoundingClientRect().bottom > 90), was = keep?.getBoundingClientRect().top;
  root.dataset.mode = m;
  try { localStorage.mode = m; } catch {}
  $$('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m));
  if (keep && scrollY > 10) scrollBy({ top: keep.getBoundingClientRect().top - was, behavior: 'instant' });
};
$$('[data-set]').forEach(b => { b.onclick = () => setMode(b.dataset.set); });

/* ---- The threads: tangled on the left, calm on the right, and they always recover ---- */
const cv = $('#threads'), g = cv.getContext('2d');
let W, H, N, K, step, d, v, seeds;
const size = () => {
  const r = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
  N = W < 700 ? 34 : 64; step = Math.max(5, W / 150); K = Math.ceil(W / step) + 2;
  d = new Float32Array(N * K); v = new Float32Array(N * K);
  const rnd = (i, n) => { const s = Math.sin(i * 91.7 + n * 47.3) * 9973; return s - Math.floor(s); };
  seeds = [...Array(N)].map((_, i) => [rnd(i, 1) * 6.28, 1.2 + rnd(i, 2) * 2.4, rnd(i, 3) * 6.28, 2.5 + rnd(i, 4) * 3.5, .5 + rnd(i, 5) * .5]);
};
const mouse = { x: -999, y: -999, px: -999, py: -999, on: false };
addEventListener('pointermove', e => {
  if (!mouse.on) { mouse.px = e.clientX; mouse.py = e.clientY; }
  Object.assign(mouse, { x: e.clientX, y: e.clientY, on: true });
}, { passive: true });
root.addEventListener('pointerleave', () => { mouse.on = false; });
let broke = 0, t = 0, was = 0;
const frame = now => {
  const dt = clamp((now - was) / 16.7, .2, 2); was = now; t += dt * .0032;
  const deep = root.classList.contains('deep'), calm = deep ? 1 : clamp(scrollY / H);
  const mid = H * (deep ? .3 : W < 700 ? .46 : .42), gap = H * (deep ? .0065 : .0072) * 64 / N;
  const speed = Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py), dir = Math.sign(mouse.y - mouse.py) || 1;
  mouse.px = mouse.x; mouse.py = mouse.y;
  g.clearRect(0, 0, W, H); g.lineWidth = 1; g.lineJoin = 'round'; g.strokeStyle = deep ? '#b9cdb6' : '#12352a';
  let most = 0;
  const red = new Path2D();
  for (let i = 0; i < N; i++) {
    const [a, f1, b, f2, m] = seeds[i], own = (i - (N - 1) / 2) * gap, path = new Path2D();
    let py = 0;
    for (let k = 0; k < K; k++) {
      const x = (k - .5) * step, u = x / W, n = i * K + k;
      let e = clamp((.72 - u) / .62); e = e * e * (3 - 2 * e) * (1 - calm);
      const wild = (Math.sin(a + u * f1 * 3 + t * 1.3) * .24 + Math.sin(b + u * f2 * 2.4 - t) * .1) * H * m;
      const y0 = mid + own * (1 - e) + wild * e + Math.sin(u * 5 + t * 2 + i * .05) * H * .014;
      if (mouse.on && speed > 1) {
        const dx = x - mouse.x, dy = y0 + d[n] - mouse.y, q2 = (dx * dx + dy * dy) / 9025;
        if (q2 < 4) v[n] += (dir * Math.min(speed, 40) * .16 + Math.sign(dy) * 1.2) * Math.exp(-q2 * 2) * Math.sin(i * 7.3 + k * .4 + 2);
      }
      v[n] = (v[n] - d[n] * .013 * dt) * Math.pow(.952, dt); d[n] += v[n] * dt;
      const off = Math.abs(d[n]); if (off > most) most = off;
      const y = y0 + d[n];
      if (k) { path.lineTo(x, y); if (off > 3) { red.moveTo(x - step, py); red.lineTo(x, y); } } else path.moveTo(x, y);
      py = y;
    }
    g.globalAlpha = .28 + .4 * ((i * 7) % 5) / 5; g.stroke(path);
  }
  g.globalAlpha = .9; g.strokeStyle = deep ? '#ff8fb3' : '#c8285f'; g.stroke(red);
  if (broke && now - broke > 500 && most < 3) {
    $('#said').textContent = `Recovered in ${((now - broke) / 1000).toFixed(1)} seconds.`;
    broke = 0; $('#break').disabled = false;
  }
};
$('#break').onclick = () => {
  if (still.matches) { $('#said').textContent = 'Broken, and recovered.'; return; }
  for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) {
    const u = ((k - .5) * step - W * .62) / (W * .16);
    v[i * K + k] += Math.exp(-u * u) * H * .034 * Math.sin(i * 2.4 + k * .55) * (1 + (i % 3) * .5);
  }
  broke = performance.now(); $('#break').disabled = true; $('#said').textContent = 'Broken. Watch it recover.';
};

/* ---- Scrolling ---- */
const smooth = window.Lenis && !still.matches ? new Lenis({ lerp: .09 }) : null;
if (smooth) document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), to = a && $(a.getAttribute('href'));
  if (!to) return;
  e.preventDefault(); history.pushState(null, '', a.hash);
  smooth.resize(); smooth.scrollTo(scrollY, { immediate: true, force: true });
  smooth.scrollTo(to, { force: true, onComplete: () => { to.tabIndex = -1; to.focus({ preventScroll: true }); } });
});
let lastY = 0;
const onScroll = () => {
  const y = scrollY, c = $('.contact').getBoundingClientRect().top, h = $('header');
  root.classList.toggle('deep', c < innerHeight * .55);
  h.classList.toggle('solid', y > 80 && c > 60);
  if (Math.abs(y - lastY) > 6) { h.classList.toggle('away', y > lastY && y > 80); lastY = y; }
  read();
};
const loop = now => {
  smooth?.raf(now);
  if (scrollY < innerHeight || $('.contact').getBoundingClientRect().top < innerHeight) frame(now); else was = now;
  requestAnimationFrame(loop);
};
const start = () => { size(); onScroll(); if (still.matches) frame(0); };
let wide = innerWidth;
addEventListener('resize', () => { if (innerWidth !== wide || Math.abs(innerHeight - H) > 120) { wide = innerWidth; start(); } });
addEventListener('scroll', () => { onScroll(); if (still.matches) frame(0); }, { passive: true });
start(); setMode(root.dataset.mode);
if (!still.matches) requestAnimationFrame(loop);
}
