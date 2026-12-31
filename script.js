{
const $ = id => document.getElementById(id);
const gh = 'https://github.com/amanmaner011/';
const both = (p, t) => `<span class="p">${p}</span><span class="t">${t}</span>`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const code = c => `<pre tabindex="0"><code>${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;

/* ---- Content: edit these lists to update the site ---- */
const featured = [
  { name: 'CloudMart', repo: 'cloudmart-devops',
    what: 'An online shop built to practise the whole DevOps path: a React frontend, a Flask API and PostgreSQL, set up to run on AWS EKS.',
    plain: 'A practice online shop, built to learn everything that happens behind a real one: setting up the computers, checking each new version automatically, sending it out and watching over it. The whole set-up is written down as code, so it can be rebuilt from scratch.',
    detail: 'Terraform modules cover the VPC, EKS, RDS and ECR for separate dev and prod environments. GitHub Actions lints, tests, builds and scans with Trivy and Bandit, then deploys with Helm. Prometheus and Grafana handle metrics and alerts.',
    path: [['Build it', 'GitHub Actions'], ['Inspect it', 'Trivy and Bandit'], ['Store it', 'ECR'], ['Set it up', 'Helm'], ['Run it', 'EKS'], ['Watch it', 'Prometheus']] },
  { name: 'Django notes app on EC2', repo: 'Docker-Project---Django-Notes-App',
    what: 'An existing notes app that I containerised and deployed on an EC2 instance with Docker Compose.',
    plain: 'A simple app for writing notes. I took an existing app, packed each part into its own box and put it online. Plenty went wrong on the way: the three mysteries above all come from this project.',
    detail: 'Builds kept failing with "no space left on device". I traced it to old image layers and build cache filling the 8 GB root volume, and fixed it with Docker pruning. The README records the setup, a diagram and each problem I solved.',
    path: [['You', 'Browser'], ['Receptionist', 'Nginx'], ['Messenger', 'Gunicorn'], ['The app', 'Django'], ['Filing cabinet', 'MySQL']] },
  { name: 'Expense tracker on EC2', repo: 'Docker-MultiStage-Expense-Tracker',
    what: 'A Spring Boot and MySQL app, packaged with a multi-stage Docker build and run with Docker Compose.',
    plain: 'An app for tracking what you spend. I packed it so that only what it needs to run gets shipped, like sending the cake without the kitchen. It also waits until its database is ready before opening for business.',
    detail: 'The final image carries only the Java runtime and the app, not the compiler or source. The app waits for MySQL to pass its health check before starting, a gap I had noted in the notes app project.',
    path: [['Bake it', 'Maven build'], ['Box it', 'JRE image'], ['Start in order', 'Compose'], ['The app', 'Spring Boot'], ['Filing cabinet', 'MySQL']] }
];
const others = [
  ['Incident management platform', both('A control room for when things break: it collects alarms, sorts the urgent ones first and tracks each problem until it is fixed.', 'A full-stack take-home project with FastAPI, React, PostgreSQL/TimescaleDB, MongoDB and Redis. An asyncio queue applies backpressure when alerts arrive too fast.')],
  ['CI/CD pipeline with Jenkins', both('An assembly line for software. Each time the code changes, it builds and sends out the new version by itself. Manual effort fell by about 30%.', 'A GitHub webhook starts each run, and deployment and rollback are scripted in Bash and Python. Manual deployment effort fell by about 30%.')],
  ['CVE management API', both('A searchable list of known security holes in software, so a team can look one up and keep the details current.', 'A Flask REST API to add, look up, update and delete known security vulnerabilities.'), 'CVE_Management_API'],
  ['NoteDeck', both('In progress. It reads spending notes typed in everyday words and works out what was food, travel or bills.', 'In progress. A FastAPI backend that reads plain-text expense notes and sorts each line into a category, with tests.'), 'NoteDeck'],
  ['Human detection and tracking', both('Software that watches live video, spots the people in it and counts them.', 'Finds, follows and counts people in live video, using YOLOv8 and OpenCV.'), 'Robust-Human-Detection-Tracking-Counting'],
  ['Camouflage detection', both('Software that looks for people in video footage and keeps track of each one.', 'Uses YOLOv8 segmentation to pick out and track people in video footage.'), 'Camouflage-Detection']
];
const skills = {
  'Cloud': ['Rented computers', 'Setting up and looking after computers, storage and networks on Amazon Web Services', 'EC2, S3, IAM, VPC, RDS, CloudWatch'],
  'Containers': ['Packing', 'Sealing apps into boxes that run the same anywhere, and managing lots of them at once', 'Docker, Kubernetes, EKS, Helm, Nginx'],
  'CI/CD': ['Assembly lines', 'Making new versions build, test and ship themselves', 'Jenkins, GitHub Actions, Git, GitHub'],
  'Infrastructure as code': ['Blueprints', 'Writing a whole set-up down as a recipe, so it can be rebuilt the same way each time', 'Terraform, Ansible'],
  'Monitoring': ['Keeping watch', 'Dashboards and alarms that speak up before customers do', 'CloudWatch, Prometheus, Grafana'],
  'Linux and scripting': ['Tools and chores', 'Fixing problems on servers, and writing small programs that do the boring parts', 'Bash, Python, Log review, Troubleshooting'],
  'Databases': ['Filing cabinets', 'Running the places where apps keep their information', 'PostgreSQL, MySQL, MongoDB, Redis']
};
const link = (repo, name) => repo ? `<a href="${gh}${repo}" aria-label="${name} code on GitHub">View the code</a>` : '';
$('featured').innerHTML = featured.map(p => `<article class="project"><div><h3>${p.name}</h3><p class="p">${p.plain}</p><p class="t">${p.what}</p><p class="t">${p.detail}</p>${link(p.repo, p.name)}</div><ol class="path" aria-label="How it fits together">${p.path.map(s => `<li>${both(...s)}</li>`).join('')}</ol></article>`).join('');
$('others').innerHTML = others.map(([n, d, r]) => `<li><h4>${n}</h4><p>${d}</p>${link(r, n) || `<a href="#contact" aria-label="Ask me about ${n}">No public code. Ask me about it</a>`}</li>`).join('');
$('skillset').innerHTML = Object.entries(skills).map(([k, [pk, pv, v]]) => `<div><dt>${both(pk, k)}</dt><dd><span class="p">${pv}</span><span class="names">${v}</span></dd></div>`).join('');

/* Tools I use in my job get a black label */
const atWork = new Set(['EC2', 'S3', 'IAM', 'VPC', 'RDS', 'CloudWatch', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Bash', 'Python', 'Log review', 'Troubleshooting']);
document.querySelectorAll('.names').forEach(n => { n.innerHTML = n.textContent.split(', ').map(s => `<span${atWork.has(s) ? ' class="job1"' : ''}>${s}</span>`).join(''); });

/* ---- The port ---- */
const W = 120, H = 50;
const box = (x, y, c, t = '', ink = '#fff') => `<g transform="translate(${x} ${y})"><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="4" fill="${c}"/><path d="${[...Array(11)].map((_, i) => `M${10 + i * 10} 5v40`).join('')}" stroke="#0a0b0e" stroke-opacity=".09" stroke-width="2"/><path d="M4 2.500h${W - 8}" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><text x="60" y="33" fill="${ink}">${t}</text></g>`;
const R = '#ff7a1a', N = '#3a3f4a', S = '#5a606d', B = '#a4a8b2', C = '#e6e5df', D = '#0a0b0e';
const tools = {
  Linux: ['The basic system most of the internet runs on. It is where I spend my working day.', 'Where I read logs, check processes and disks, and trace failures to the root cause.'],
  Docker: ['Packs an app into a sealed box with everything it needs, so it runs the same anywhere.', 'Multi-stage builds, Compose stacks with health checks, and release checks at work.'],
  AWS: ['Computers you rent from Amazon by the hour, so you need not buy your own.', 'EC2, S3, IAM, VPC, RDS and CloudWatch at work. EKS and ECR in CloudMart.'],
  Python: ['A programming language that reads almost like English. I use it to hand chores to the computer.', 'Automation scripts at work, plus Flask, FastAPI and Django projects.'],
  Git: ['An undo history for a whole team. Every change is saved with a name and a reason.', 'Every pipeline I run starts from a push or a pull request.'],
  Terraform: ['A written recipe for a whole set of computers. Run it, and they are built for you.', 'Modules for VPC, EKS, RDS and ECR, shared by dev and prod in CloudMart.'],
  Helm: ['An instruction sheet for setting up lots of boxes at once, in the right order.', 'The CloudMart chart covers deployments, autoscaling, ingress and network policy.'],
  Jenkins: ['A tireless assistant that builds and tests every new version for you.', 'Build, test and deploy pipelines started by GitHub webhooks, with scripted rollback.'],
  Grafana: ['A car dashboard, but for software. One look tells you if something is wrong.', 'Dashboards on top of Prometheus metrics in CloudMart.'],
  Ansible: ['Sets up many computers the same way, so you never do it by hand.', 'Playbooks that set up EC2 hosts and deploy the app in CloudMart.'],
  MySQL: ['A filing cabinet where an app keeps its information.', 'Backs the notes app and the expense tracker, on named volumes with health checks.'],
  Nginx: ['The receptionist. It greets each visitor and sends them to the right place.', 'Reverse proxy in front of Gunicorn in the notes app.'],
  Redis: ['A notepad kept within reach, for things the app needs again in a moment.', 'Part of the data layer in my incident management platform.']
};
const tool = (x, y, c, t, ink) => `<g class="tool" data-tool="${t}" role="button" tabindex="0" aria-label="${t}: what does it do?">${box(x, y, c, t, ink)}<path class="ring" d="M${x + 3} ${y + 3}h${W - 6}v${H - 6}h${6 - W}z"/></g>`;
const stack = [[680,300,S,'Linux'],[800,300,N,'Docker'],[920,300,B,'AWS',D],[1040,300,C,'Python',D],
  [680,250,C,'Git',D],[920,250,N,'Terraform'],[1040,250,S,'Helm'],[920,200,C,'Jenkins',D],[1040,200,B,'Grafana',D]];
$('port').innerHTML = `<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#222732"/><stop offset="1" stop-color="#0e1014"/></linearGradient></defs>
<path d="M-700 420V350L0 340Q120 250 250 290T480 270Q620 230 760 300T1050 270Q1200 220 1400 300L2100 340V420H-700z" fill="#38200f"/>
<path d="M-700 420V380L0 370Q160 310 330 345T700 335T1080 340T1400 330L2100 360V420H-700z" fill="#1a130f"/>
<path d="M-700 385h2800v115H-700z" fill="url(#sea)"/>
<path d="M660 397h120M1290 402h90M1230 418h60" stroke="#ff8a33" stroke-width="3" opacity=".6"/>
${stack.map(b => tool(...b)).join('')}
<path d="M1180 170h90v180h-90z" fill="${C}"/><path d="M1240 170h30v180h-30z" fill="#b5b4ad"/><path d="M1168 158h114v14h-114z" fill="${D}"/><path d="M1190 188h70v16h-70zM1190 222h70v10h-70zM1190 250h70v10h-70z" fill="${S}"/><path d="M1210 110h34v48h-34z" fill="${N}"/><path d="M1210 122h34v10h-34z" fill="${C}"/>
<path d="M642 350H1330L1296 452H684z" fill="${D}"/><path d="M642 350H1330L1326 362H646z" fill="#fff" opacity=".22"/><path d="M669 420H1307L1296 452H684z" fill="${N}"/>
<path d="M600 440q50 -12 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0H2100V500H600z" fill="#171a21"/><path d="M690 470h130M960 480h190" stroke="#ff8a33" stroke-width="3" opacity=".5"/>
<path d="M-700 400h1340v100H-700z" fill="#23262d"/><path d="M-700 400h1340v12H-700z" fill="#6b717d"/><path d="M600 412h40v88h-40z" opacity=".25"/>
${tool(60,350,N,'Ansible')}${tool(180,350,S,'MySQL')}${tool(120,300,C,'Nginx',D)}${tool(300,350,B,'Redis',D)}
<path d="M438 400V104M612 400V104" stroke="#4b515d" stroke-width="20"/><path d="M434 400V104M608 400V104" stroke="#7b818d" stroke-width="11"/><path d="M438 300h174M438 300L612 130" stroke="#7b818d" stroke-width="7"/>
<path d="M525 100V70L330 100M525 70L940 100" fill="none" stroke="#7b818d" stroke-width="4"/><path d="M516 100V66h18v34z" fill="#7b818d"/>
<path d="M320 96h640v20H320z" fill="#7b818d"/><path d="M320 110h640v6H320z" fill="#4b515d"/><path d="M340 80h84v36h-84z" fill="#9a9fab"/><path d="M424 392h28v12h-28zM598 392h28v12h-28z" fill="#9a9fab"/>
<g id="load"><path d="M-28 112h56v14h-56z" fill="#9a9fab"/><path id="cable" stroke="#9a9fab" stroke-width="3"/><g id="cargo"><path d="M-46 -12h92v12h-92z" fill="#9a9fab"/><g transform="translate(-60 0)">${box(0,0,R,'Release',D)}</g></g></g>`;

const pos = { x: 700, y: 175 };
const draw = () => {
  $('load').setAttribute('transform', `translate(${pos.x} 0)`);
  $('cargo').setAttribute('transform', `translate(0 ${pos.y})`);
  $('cable').setAttribute('d', `M-20 126V${pos.y - 12}M20 126V${pos.y - 12}`);
};
draw();
const still = matchMedia('(prefers-reduced-motion:reduce)');
const wait = ms => new Promise(r => setTimeout(r, ms));
const move = (x, y, ms) => {
  if (still.matches || document.hidden) { Object.assign(pos, { x, y }); draw(); return wait(400); }
  return new Promise(done => {
    const from = { ...pos }, t0 = performance.now();
    const tick = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k * k * (3 - 2 * k);
      pos.x = from.x + (x - from.x) * e; pos.y = from.y + (y - from.y) * e; draw();
      k < 1 ? requestAnimationFrame(tick) : done();
    };
    requestAnimationFrame(tick);
  });
};
/* ---- The big name: letters swell near the pointer, and react to each release ---- */
const letters = [...$('big').children], shape = letters.map(() => [62, 100]);
let goal = letters.map(() => [100, 800]), going = false;
const ease = () => {
  going = false;
  letters.forEach((l, i) => {
    shape[i] = shape[i].map((v, n) => still.matches ? goal[i][n] : v + (goal[i][n] - v) * .12);
    if (shape[i].some((v, n) => Math.abs(v - goal[i][n]) > .5)) going = true;
    l.style.fontVariationSettings = `"wdth" ${shape[i][0].toFixed(1)},"wght" ${shape[i][1].toFixed(0)}`;
  });
  if (going) requestAnimationFrame(ease);
};
const aim = g => { goal = g; if (!going) { going = true; requestAnimationFrame(ease); } };
const rest = () => aim(letters.map(() => [100, 800]));
const wave1 = async () => { for (let i = 0; i < 4; i++) { aim(letters.map((_, n) => n === i ? [125, 900] : [90, 600])); await wait(170); } rest(); };
$('home').onpointermove = e => {
  if (e.pointerType !== 'mouse' || still.matches) return;
  const w = innerWidth;
  aim(letters.map((_, i) => { const t = Math.exp(-(((e.clientX / w - (i + .5) / 4) / .2) ** 2)); return [72 + 53 * t, 250 + 650 * t]; }));
};
$('home').onpointerleave = rest;
rest();
const steps = [...$('steps').children];
const mark = (i, c) => { steps[i].className = c; };
const say = (p, t = p) => { $('status').innerHTML = both(p, t); };
const QUAY = 525, SHIP = 860, UP = 142;
$('ship').onclick = async () => {
  const bad = $('bad').checked;
  $('ship').disabled = $('bad').disabled = true;
  steps.forEach((_, i) => mark(i, ''));
  if (pos.x !== QUAY) { say('Bringing the crane back to the quay.'); await move(pos.x, UP, 400); await move(QUAY, UP, 700); }
  const run = async (i, text, action) => { mark(i, 'on'); say(...text); await action(); mark(i, 'ok'); };
  await run(0, ['Packing the new version into its box.', 'Building the image.'], () => move(QUAY, 350, 800));
  await run(1, ['Trying it out to see if everything works.', 'Running the tests.'], () => move(QUAY, UP, 900));
  await run(2, ['Inspecting it for security holes.', 'Scanning for vulnerabilities.'], () => move(SHIP, UP, 1300));
  await run(3, ['Loading it on board, so people can use it.', 'Deploying to the cluster.'], () => move(SHIP, 250, 800));
  mark(4, 'on'); say('Asking the new version: are you OK?', 'Polling the health endpoint.'); await wait(900);
  if (bad) {
    mark(4, 'bad'); aim(letters.map(() => [70, 120])); say('It is broken. Taking it straight back off.', 'Health check failed. Rolling back.');
    await move(SHIP, UP, 700); await move(QUAY, UP, 1000); await move(QUAY, 350, 700);
    rest(); mark(3, ''); say('Undone. Everyone is still using the old version, and hardly anyone noticed.', 'Rolled back. The previous version is still serving and the bad build is off the ship.');
  } else { mark(4, 'ok'); wave1(); say('All good. People are using the new version now.', 'Healthy. The release is live.'); }
  $('ship').disabled = $('bad').disabled = false;
};

/* Containers you can open */
const open = g => {
  if ($('ship').disabled) return;
  document.querySelectorAll('.tool.on').forEach(e => e.classList.remove('on'));
  g.classList.add('on');
  const [p, t] = tools[g.dataset.tool];
  const tip = $('tip'), hero = $('home').getBoundingClientRect(), r = g.getBoundingClientRect();
  tip.innerHTML = `<b>${g.dataset.tool}</b> ${both(p, t)}`;
  tip.hidden = false;
  tip.style.left = clamp(r.left + r.width / 2 - hero.left - tip.offsetWidth / 2, 12, hero.width - tip.offsetWidth - 12) + 'px';
  tip.style.top = r.top - hero.top - tip.offsetHeight - 10 + 'px';
};
$('chips').innerHTML = Object.keys(tools).map(t => `<button type="button" aria-pressed="false">${t}</button>`).join('');
$('chips').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  [...$('chips').children].forEach(x => x.setAttribute('aria-pressed', x === b));
  $('chipsay').innerHTML = both(...tools[b.textContent]);
};
const shut = () => { $('tip').hidden = true; document.querySelectorAll('.tool.on').forEach(e => e.classList.remove('on')); };
document.addEventListener('click', e => { if (!e.target.closest('.tool,#tip,.switch')) shut(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
const fit = () => $('port').setAttribute('preserveAspectRatio', `xMidYMax ${innerWidth > 900 ? 'meet' : 'slice'}`);
fit(); addEventListener('resize', () => { shut(); fit(); });
$('port').onclick = e => { const g = e.target.closest('.tool'); if (g) open(g); };
$('port').onkeydown = e => { const g = e.target.closest('.tool'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(g); } };

/* Menu on small screens */
const menu = on => { document.querySelector('.top').classList.toggle('open', on); $('menu').setAttribute('aria-expanded', on); };
$('menu').onclick = () => menu($('menu').getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!e.target.closest('#menu') && (!e.target.closest('.top') || e.target.closest('nav a'))) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

/* ---- Plain English or technical, keeping the reader's place ---- */
const setMode = m => {
  const keep = [...document.querySelectorAll('.card,main h2,main h3,main h1,#steps')].find(e => e.offsetParent && e.getBoundingClientRect().bottom > 110);
  const was = keep?.getBoundingClientRect().top;
  document.documentElement.dataset.mode = m;
  try { localStorage.mode = m; } catch {}
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m));
  if (keep) scrollBy({ top: keep.getBoundingClientRect().top - was, behavior: 'instant' });
};
document.querySelectorAll('[data-set]').forEach(b => { b.onclick = () => setMode(b.dataset.set); });

/* ---- The voyage: six stops, with code from my repos ---- */
const stops = [
  ['First, it gets packed', 'Build: ship the JAR, not the JDK',
   'This is one new version of an app. It goes into a sealed box with everything it needs, so it runs the same on any computer. Scroll to sail with it.',
   'The first stage has Maven and the source. The second copies only the JAR onto a slim Java runtime. Scroll to follow the release.',
   'FROM maven:3.8.3-openjdk-17 AS builder\nCOPY . .\nRUN mvn clean install -DskipTests=true\n\nFROM eclipse-temurin:17-jre-alpine\nCOPY --from=builder /app/target/*.jar \\\n     /app/expensesapp.jar', 'Docker-MultiStage-Expense-Tracker'],
  ['Then we try to break it', 'Test against a real database',
   'The computer uses the app by itself, trying things and comparing each answer with the right one. If anything is wrong, the ship stops here and no customer ever sees it.',
   'Unit tests run with coverage beside a Postgres 15 service container. Nothing builds until they pass.',
   'services:\n  postgres:\n    image: postgres:15-alpine\n    options: --health-cmd pg_isready\nrun: python -m pytest tests/ -v --cov=.', 'cloudmart-devops'],
  ['Next, customs', 'Scan the code and the infrastructure',
   'Like a bag at the airport, the box gets an X-ray. We look for known weak spots that a thief could use to get in.',
   'Trivy covers the source, Terraform and Kubernetes manifests, and Bandit covers the Python. The scans report for now. Making them block a release is the next step.',
   '- uses: aquasecurity/trivy-action@master\n  with:\n    scan-type: config\n    scan-ref: terraform/\n    severity: CRITICAL,HIGH', 'cloudmart-devops'],
  ['It arrives, and nobody notices', 'Deploy with no pods down',
   'The new version is swapped in while people carry on using the old one. No "closed for maintenance" sign. Good work here is invisible.',
   'A rolling update adds one new pod at a time and never removes a working one first. Traffic moves only when the readiness probe passes.',
   'strategy:\n  type: RollingUpdate\n  rollingUpdate:\n    maxSurge: 1\n    maxUnavailable: 0', 'cloudmart-devops'],
  ['Someone keeps watch all night', 'Monitor: alert on what users feel',
   'A lighthouse for software. It keeps asking the app "are you OK?", and if there is no answer for a minute, it raises the alarm.',
   'Prometheus alerts when the backend is unreachable for a minute, or when more than 5% of requests fail for five.',
   '- alert: BackendDown\n  expr: up{job="cloudmart-backend"} == 0\n  for: 1m\n  labels:\n    severity: critical', 'cloudmart-devops'],
  ['And if a storm hits, we turn back', 'Roll back without being asked',
   'Sometimes a new version goes wrong anyway. So the old one is always kept ready, and we switch back to it. The skill is not in never failing. It is in making failure small.',
   'With --atomic, Helm undoes the upgrade by itself if the release is not ready within five minutes.',
   'helm upgrade --install cloudmart \\\n  k8s/helm/cloudmart \\\n  --atomic \\\n  --timeout 5m \\\n  --wait', 'cloudmart-devops']
];
$('stops').innerHTML = stops.map(([p, t, pb, tb, c, r], i) => `<article><div class="card"><h2>${both(p, t)}</h2><p>${both(pb, tb)}</p><div class="t">${code(c)}<a href="${gh}${r}">See it in the repo</a></div>${i ? '' : '<a href="#cases">Skip to the mysteries</a>'}</div></article>`).join('');

const GAP = 900;
const at = (i, art) => `<g transform="translate(${i * GAP} 0)">${art}</g>`;
const quay = '<path d="M-185 560h370v80h-370z" fill="#23262d"/><path d="M-185 560h370v9h-370z" fill="#6b717d"/>';
const win = (x, y, c, r, f) => [...Array(c * r)].map((_, i) => `<path d="M${x + (i % c) * 24} ${y + (i / c | 0) * 28}h13v16h-13z" fill="${f}"/>`).join('');
const person = (x, c) => `<g transform="translate(${x} 0)"><circle cy="523" r="7" fill="#8a5a4a"/><path d="M-8 560v-20q8 -14 16 0v20z" fill="${c}"/></g>`;
const back = [
  quay + `<path d="M70 350h30v110h-30z" fill="${D}"/><path d="M70 362h30v10h-30z" fill="${N}"/><path d="M-145 560V430l70-42v42l70-42v42l70-42v42h80v130z" fill="${S}"/><path d="M65 430h80v130H65z" opacity=".22"/>${win(-125, 450, 7, 1, '#ffd9b0')}<path d="M-120 495h84v65h-84z" fill="${D}"/><circle cx="85" cy="325" r="13" fill="#fff" opacity=".75"/><circle cx="104" cy="298" r="20" fill="#fff" opacity=".6"/><circle cx="132" cy="264" r="27" fill="#fff" opacity=".4"/>`,
  quay + `<path d="M-28 420h56v140h-56z" fill="${D}"/><circle cy="372" r="92" fill="${D}"/><circle cy="372" r="80" fill="${C}"/><path d="M-62 372a62 62 0 0 1 31-53.700" fill="none" stroke="${N}" stroke-width="15"/><path d="M-31 318.300a62 62 0 0 1 62 0" fill="none" stroke="#ff7a1a" stroke-width="15"/><path d="M31 318.300a62 62 0 0 1 31 53.700" fill="none" stroke="${S}" stroke-width="15"/><path d="M-6 376L46 336L6 384z" fill="${D}"/><circle cy="378" r="10" fill="${D}"/><text y="422" fill="${D}">Pass</text>`,
  `<path d="M-160 330h30v300h-30zM130 330h30v300h-30z" fill="${D}"/><path d="M-172 300h344v48h-344z" fill="${N}"/><path d="M-172 338h344v10h-344z" fill="#1f2229"/><text y="332" fill="#fff">Customs</text>`,
  quay + `<path d="M-160 400h76v160h-76z" fill="${B}"/><path d="M-76 340h72v220h-72z" fill="${S}"/><path d="M6 380h66v180H6z" fill="${N}"/><path d="M80 430h84v130H80z" fill="${D}"/>${win(-149, 415, 3, 4, '#ffd9b0')}${win(-64, 356, 2, 6, '#ffd9b0')}${win(18, 396, 2, 5, '#ffd9b0')}${win(91, 446, 3, 3, '#ffd9b0')}`,
  `<path d="M-150 640Q-120 545 -40 535Q60 520 150 640z" fill="#15181e"/><path d="M-34 540L-20 320h40L34 540z" fill="${C}"/><path d="M4 320h16L34 540H8z" fill="#b5b4ad"/><path d="M-29 465l3-46h52l3 46z" fill="${N}"/><path d="M-24 380l2-34h44l2 34z" fill="${N}"/><path d="M-32 308h64v14h-64z" fill="${D}"/><path d="M-18 270h36v38h-36z" fill="#ffd9b0"/><path d="M-26 270L0 242L26 270z" fill="${N}"/><g class="beam"><path d="M-18 288L-1500 48V403z" fill="#ffd9b0" opacity=".2"/><path d="M18 288L1500 60V478z" fill="#ffd9b0" opacity=".2"/></g>`,
  `<path d="M-150 640L-120 520L-85 560L-50 480L-5 580L30 640z" fill="#15181e"/><path d="M-50 480L-5 580L30 640H-20z" fill="#2b2f38"/><g transform="translate(0 78)"><path d="M-10 250L-42 330H-14L-34 400L34 310H4L24 250z" fill="#ff7a1a"/><path d="M-160 262a42 42 0 0 1 28-78a62 62 0 0 1 112-24a55 55 0 0 1 98 24a40 40 0 0 1 34 78z" fill="#7b818d"/><path d="M-160 262a42 42 0 0 1-20-20h310a40 40 0 0 1-18 20z" fill="#4b515d"/></g>`
];
const wave = y => `M-3000 ${y}${'q30 -9 60 0t60 0'.repeat(80)}V760H-3000z`;
$('sail').innerHTML = `<path id="sky2" d="M-900 0h2800v700H-900z"/><g id="stars" fill="#fff">${[...Array(46)].map((_, i) => `<circle cx="${(i * 197) % 1700 - 350}" cy="${150 + (i * 83) % 270}" r="${1 + i % 3 * .6}"/>`).join('')}</g><circle id="sun2" r="62" fill="#ecebe6"/>
<g id="far" opacity=".35"><path d="M-900 560${'q130 -105 260 0t260 0'.repeat(9)}V700H-900z" fill="#0a0b0e"/></g>
<path d="M-900 585h2800v120H-900z" fill="#222732"/><g id="world">${back.map((b, i) => at(i, b)).join('')}${at(3, person(-150, C) + person(-118, '#ff7a1a') + person(140, S) + person(112, B))}</g>
<g id="boat"><g class="bob" style="transform-origin:0 600px"><g id="hull"><path d="M-128 552h252l-26 72h-206z" fill="${D}"/><path d="M-116 598h222l-9 26h-205z" fill="${N}"/><path d="M-114 492h38v60h-38z" fill="${C}"/><path d="M-120 484h50v9h-50z" fill="${D}"/><path d="M-106 502h24v11h-24z" fill="${S}"/><path d="M-103 462h15v22h-15z" fill="${N}"/></g><g transform="translate(-60 502)">${box(0, 0, R, 'Release', D)}</g></g></g>
<g id="front">${at(2, '<path d="M-130 348h260l16 270h-292z" fill="#ff7a1a" opacity=".3"/><path d="M-3 348h6v270h-6z" fill="#fff" opacity=".7"/>')}</g>
<path id="sea2" d="${wave(612)}" fill="#171a21"/><path id="sea3" d="${wave(648)}" fill="#0e1014"/>`;
const skies = [[66, 71, 82], [84, 90, 103], [120, 88, 66], [176, 84, 26], [14, 15, 20], [70, 75, 87]];
let last = -1;
const sail = () => {
  const top = $('voyage').getBoundingClientRect(), one = $('stops').firstElementChild.offsetHeight, wide = innerWidth > 900;
  if (top.bottom < 0 || top.top > innerHeight) return;
  const raw = clamp(-top.top / one, 0, 5), i = Math.floor(raw), k = clamp((raw - i - .5) / .5, 0, 1);
  const p = still.matches ? Math.round(raw) : i + k * k * (3 - 2 * k), key = p + (wide ? 10 : 0);
  if (key === last) return; last = key;
  const mid = wide ? 730 : 500, j = Math.min(4, Math.floor(p)), f = p - j, x = mid - p * GAP;
  $('sky2').setAttribute('fill', `rgb(${skies[j].map((c, n) => Math.round(c + (skies[j + 1][n] - c) * f)).join()})`);
  $('stars').setAttribute('opacity', clamp((p - 3.4) * 2, 0, 1) * clamp((5.1 - p) * 1.4, 0.15, 1));
  document.querySelector('.beam').setAttribute('opacity', clamp(1.3 - Math.abs(p - 4) * 2, 0, 1));
  $('sun2').setAttribute('transform', `translate(${mid + 40 - p * 30} ${285 + p * 95})`);
  $('world').setAttribute('transform', `translate(${x} 0)`);
  $('front').setAttribute('transform', `translate(${x} 0)`);
  $('far').setAttribute('transform', `translate(${-p * 130} 0)`);
  $('sea2').setAttribute('transform', `translate(${-p * 700 % 120} 0)`);
  $('sea3').setAttribute('transform', `translate(${-p * 1100 % 120} 0)`);
  $('boat').setAttribute('transform', `translate(${mid} 0)`);
  $('hull').setAttribute('transform', `scale(${clamp((4.65 - p) * 6, -1, 1) || .01} 1)`);
};
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sail(); }); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);

/* ---- Mysteries: from the problems logged in my notes app README ---- */
const cases = [
  { tab: ['The shop nobody can enter', 'Site unreachable'],
    say: ['"I put my app online, but nobody can open it. For everyone it just loads forever."', 'The stack is deployed on EC2. From outside, requests to port 80 time out.'],
    clues: [
      [['Is the app switched on?', 'Check the containers'], ['Yes. Every part of it is running happily.', '$ docker compose ps\nnginx_cont    Up\ndjango_cont   Up\ndb_cont       Up']],
      [['Does it work from inside the building?', 'Request it from the instance'], ['Yes. Sitting at the computer itself, the app opens perfectly.', '$ curl -I http://localhost\nHTTP/1.1 200 OK']],
      [['Look at the front door', 'Check the security group'], ['Only the staff entrance is unlocked. The door for visitors is still locked.', 'Inbound rules\nSSH   TCP   22']]],
    fixes: [
      [['Turn it off and on again', 'Restart the stack'], ['It was already running, so nothing changes. Visitors are still stuck outside.', 'The containers were healthy. The packets never reach them.']],
      [['Unlock every door in the building', 'Allow all inbound traffic'], ['Visitors get in. So does everyone else, including through the vault. Try something smaller.', 'It works, and exposes MySQL on 3306 to the internet. Open only what you need.']],
      [['Unlock just the visitors\' door', 'Add an inbound rule for HTTP on port 80'], ['That\'s it. I had left the public door locked. One small change and everyone could come in, with the other doors still shut.', 'Right. Only port 22 was open in the security group. Adding HTTP on 80 fixed it.'], 1]] },
  { tab: ['The update that won\'t fit', 'Builds keep failing'],
    say: ['"I update the app often. Today every update fails, and I haven\'t changed anything important."', 'After many rebuilds on the same instance, docker build now fails every time.'],
    clues: [
      [['Read the error message', 'Read the build output'], ['It says there is no space left.', 'E: ... /var/cache/apt/archives/\nno space left on device']],
      [['Check how full the cupboard is', 'Check the disk'], ['Completely full. It\'s a small cupboard, and the app itself takes up little of it.', '$ df -h /\nSize   Use%\n8.0G   100%']],
      [['See what is filling it', 'See what Docker is keeping'], ['Leftovers. Each update quietly kept a copy of the old one, and nobody ever threw them out.', '$ docker system df\nImages        mostly reclaimable\nBuild Cache   mostly reclaimable']]],
    fixes: [
      [['Buy a bigger cupboard', 'Grow the volume'], ['It works for a while. Then the leftovers fill that one too, and you pay more each month.', 'Buys time. The cache keeps growing, so it fills up again.']],
      [['Throw out the old leftovers', 'Prune unused images and build cache'], ['That\'s it. I cleared out the old copies and the update went straight through. The real cause wasn\'t the update. It was the mess behind it.', 'Right. docker system prune -a and docker builder prune cleared it, checked with df -h. Named volumes are left alone, so the data is safe.'], 1],
      [['Delete everyone\'s notes', 'Delete the database volume'], ['There\'s space now! And every user has lost everything. Please step away from the computer.', 'Frees a little space and destroys the only data that matters.']]] },
  { tab: ['The vanishing notes', 'Data gone after a rebuild'],
    say: ['"I wrote ten notes yesterday. After last night\'s update, they\'re all gone."', 'After docker compose down and a rebuild, the MySQL tables are empty.'],
    clues: [
      [['Was someone breaking in?', 'Check for other causes'], ['No. Nobody touched the notes. They vanish after each update, every time.', 'No deletes in the app.\nIt happens on every down and up.']],
      [['Where are the notes kept?', 'Read the compose file'], ['On a whiteboard inside the app\'s box. When the box is replaced, the whiteboard goes with it.', 'db:\n  image: mysql\n  ports: ["3306:3306"]\n  # no volumes section']],
      [['Do they survive a short nap?', 'Restart without recreating'], ['Yes. If the app only pauses, the notes stay. They go only when its box is swapped for a new one.', '$ docker compose restart db\nThe rows are still there.']]],
    fixes: [
      [['Keep the notes in a notebook outside the box', 'Mount a named volume at /var/lib/mysql'], ['That\'s it. Now the box can be swapped as often as you like, and the notebook stays on the shelf.', 'Right. mysql-data:/var/lib/mysql outlives the container, so rebuilds keep the data.'], 1],
      [['Never update the app again', 'Stop recreating containers'], ['The notes are safe, but the app never improves, and one crash still wipes them.', 'Containers are meant to be replaced. The data should not depend on them.']],
      [['Take a photo of the whiteboard each night', 'Add a nightly dump'], ['A good habit, and worth having too. But you still lose everything written since the last photo.', 'Do this as well. On its own, each rebuild still loses the rows since the last dump.']]] }
];
const pics = [
  ok => `<path d="M0 0h400v260H0z" fill="#3a3f4a"/><path d="M0 215h400v45H0z" fill="#1a130f"/><path d="M110 40h180v175H110z" fill="${C}"/><path d="M96 28h208v24H96z" fill="${N}"/><path d="M165 95h70v120h-70z" fill="${D}"/>${ok ? '<path d="M165 95h70v120h-70z" fill="#ffd9b0"/><path d="M165 95l-34 14v120l34-14z" fill="#1f2229"/>' : `<path d="M165 95h70v120h-70z" fill="#1f2229"/><path d="M187 150v-9a13 13 0 0 1 26 0v9" fill="none" stroke="${D}" stroke-width="6"/><path d="M180 150h40v30h-40z" fill="#ff7a1a"/>`}${(ok ? [200, 262, 312] : [48, 84, 320, 356]).map((x, i) => `<g transform="translate(${x} -330)">${`<circle cy="523" r="9" fill="#8a5a4a"/><path d="M-10 565v-24q10 -16 20 0v24z" fill="${[S, N, C, D][i]}"/>`}</g>`).join('')}`,
  ok => `<path d="M0 0h400v260H0z" fill="#4b515d"/><path d="M0 225h400v35H0z" fill="${D}"/><path d="M60 25h280v205H60z" fill="#1f2229"/><path d="M72 37h256v52H72zM72 100h256v52H72zM72 163h256v56H72z" fill="#0a0b0e"/>${[...Array(21)].map((_, i) => { const x = 74 + (i % 7) * 36.4, y = 49 + (i / 7 | 0) * 63; return ok && i !== 15 && i !== 16 ? '' : `<path d="M${x} ${y}h34v40h-34z" fill="${i === 15 || i === 16 ? '#ff7a1a' : '#6b717d'}"/><path d="M${x + 14} ${y}h6v40h-6z" opacity=".18"/>`; }).join('')}${ok ? '' : '<path d="M20 185h42v42H20zM340 180h46v46h-46z" fill="#6b717d"/>'}`,
  ok => `<path d="M0 0h400v260H0z" fill="#3a3f4a"/><path d="M0 215h400v45H0z" fill="#1f2229"/><path d="M45 35h190v130H45z" fill="${D}"/><path d="M53 43h174v114H53z" fill="#fff"/>${ok ? '' : '<path d="M75 75q40 -14 90 4M75 105q60 10 110 -6" stroke="#3a3f4a" stroke-width="7" fill="none"/><path d="M130 118l56-18 10 30-56 18z" fill="#0a0b0e"/>'}<path d="M270 ${ok ? 95 : 175}h90v${ok ? 120 : 40}h-90z" fill="${ok ? N : '#7b818d'}"/>${ok ? '<path d="M282 107h72v100h-72z" fill="#fff"/><path d="M290 125h54M290 143h48M290 161h54M290 179h34" stroke="#4b515d" stroke-width="5"/>' : ''}`
];
const solved = new Set(); let now = 0; let seen = [new Set(), new Set(), new Set()];
const tabs = () => { $('tabs').innerHTML = cases.map((c, i) => `<button type="button" data-case="${i}" aria-pressed="${i === now}">${both(...c.tab)}${solved.has(i) ? ' <span>(solved)</span>' : ''}</button>`).join(''); };
const answer = ([p, t]) => `<p class="p">${p}</p><div class="t">${code(t)}</div>`;
const show = () => {
  const c = cases[now], done = solved.has(now);
  tabs();
  $('case').innerHTML = `<div><svg id="pic" viewBox="0 0 400 260" aria-hidden="true">${pics[now](done)}</svg></div><div><h3>${both(...c.tab)}</h3><p>${both(...c.say)}</p>
    <h4>${both('Look for clues', 'Run a check')}</h4><div class="opts">${c.clues.map(([q, a], i) => `<div><button type="button" style="width:100%" data-clue="${i}" class="${seen[now].has(i) ? 'seen' : ''}" aria-expanded="${seen[now].has(i)}">${both(...q)}</button><div class="found" ${seen[now].has(i) ? '' : 'hidden'}>${answer(a)}</div></div>`).join('')}</div>
    <h4>${both('What would you do?', 'Choose the fix')}</h4><div class="opts">${c.fixes.map(([q, , ok], i) => `<button type="button" data-fix="${i}" class="${done && ok ? 'right' : ''}">${both(...q)}</button>`).join('')}</div><div id="verdict" role="status"></div></div>`;
};
$('tabs').onclick = e => { const b = e.target.closest('[data-case]'); if (b) { now = +b.dataset.case; show(); $('tabs').children[now].focus(); } };
$('case').onclick = e => {
  const clue = e.target.closest('[data-clue]'), fix = e.target.closest('[data-fix]');
  if (clue) {
    const i = +clue.dataset.clue, on = !seen[now].has(i);
    seen[now][on ? 'add' : 'delete'](i);
    clue.classList.toggle('seen', on); clue.setAttribute('aria-expanded', on); clue.nextElementSibling.hidden = !on;
  }
  if (fix) {
    const [, reply, ok] = cases[now].fixes[+fix.dataset.fix];
    if (ok) { solved.add(now); tabs(); $('pic').innerHTML = pics[now](true); }
    fix.classList.add(ok ? 'right' : 'wrong');
    const next = cases.findIndex((_, i) => !solved.has(i));
    $('verdict').innerHTML = `<p>${both(...reply)}</p>${!ok ? '' : next < 0 ? `<p style="margin-top:10px"><b>${both('You solved all three. That is a fair picture of my job.', 'All three solved. The other two problems are in the repo.')}</b></p><a class="btn" href="${gh}Docker-Project---Django-Notes-App">${both('See the real project', 'Read the full write-up')}</a>` : `<button class="btn" type="button" data-next="${next}">Next mystery</button>`}`;
  }
  const go = e.target.closest('[data-next]');
  if (go) { now = +go.dataset.next; show(); $('cases').scrollIntoView(); $('tabs').children[now].focus({ preventScroll: true }); }
};
show(); setMode(document.documentElement.dataset.mode); sail();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
