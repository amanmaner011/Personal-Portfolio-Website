/* The words on the page. both(plain, technical) sets the two versions */
const A = (() => {
  const both = (p, t) => `<span class="p">${p}</span><span class="t">${t}</span>`;
  const gh = 'https://github.com/amanmaner011/';
  const data = {
    both, gh,
    linkedin: 'https://www.linkedin.com/in/aman-maner', github: 'https://github.com/amanmaner011',
    about: both('When an app on your phone updates overnight and still works in the morning, someone like me made sure of it. I test each new version, send it out, and bring the old one back fast if anything goes wrong.', 'I\'m a QA and DevOps engineer. I run Jenkins and GitHub Actions pipelines, deploy to AWS, check Docker builds and pod health before each release, and keep a rollback path ready.'),
    job: { title: 'Associate QA-DevOps Engineer', at: 'Cogitate Technology Solutions, Navi Mumbai', when: 'July 2025 to present', award: ['Performance Award', 'July 2026'] },
    work: [
      ['Sending out updates', 'Pipelines', 'I look after the automatic line that builds, tests and sends out new versions.', 'Maintain Jenkins and GitHub Actions pipelines for build, test and deploy, with rollback.'],
      ['Keeping apps healthy', 'Cloud', 'I put the apps on computers rented from Amazon and look after them there.', 'Deploy and support apps on AWS: EC2, S3, IAM, VPC, RDS and CloudWatch.'],
      ['Finding problems early', 'Troubleshooting', 'I check each version before it goes out. When something fails, I read the logs until I find the cause.', 'Check releases before they ship, and trace failures through Linux logs to the root cause.']
    ].map(([kp, kt, p, t]) => ({ k: both(kp, kt), d: both(p, t) })),
    featured: [
      ['CloudMart', 'cloudmart-devops', 'A practice online shop, built to learn what happens behind a real one. The whole set-up is written down as code, so it can be rebuilt from scratch.', 'A React, Flask and PostgreSQL shop, set up to run on EKS. Terraform covers separate dev and prod environments. GitHub Actions tests, scans with Trivy and Bandit, then deploys with Helm.', 'Terraform, EKS, Helm, GitHub Actions, Trivy, Prometheus, Grafana'],
      ['Notes app', 'Docker-Project---Django-Notes-App', 'I took a simple notes app, packed each part into its own box and put it online. Five things went wrong on the way, and I wrote each one down.', 'An existing Django app that I containerised and deployed on EC2 with Compose. The README logs each problem, including a build cache that filled the 8 GB root volume.', 'Docker Compose, EC2, Nginx, Gunicorn, Django, MySQL'],
      ['Expense tracker', 'Docker-MultiStage-Expense-Tracker', 'An app for tracking what you spend. I packed it so only what it needs to run gets shipped, like sending the cake without the kitchen.', 'A Spring Boot app with a multi-stage build. The final image carries only the Java runtime and the app, which waits for MySQL to pass its health check.', 'Docker multi-stage, Compose, Spring Boot, MySQL']
    ].map(([n, r, p, t, tools]) => ({ n, url: gh + r, d: both(p, t), tools })),
    others: [
      ['Incident management platform', 'Collects alarms and puts the urgent ones first.', 'FastAPI, React, TimescaleDB, MongoDB and Redis, with backpressure on alerts.'],
      ['CI/CD pipeline with Jenkins', 'Builds and sends out each new version by itself.', 'Webhook-triggered runs with scripted deploy and rollback.'],
      ['CVE management API', 'A searchable list of known security holes.', 'A Flask REST API for vulnerability records.', 'CVE_Management_API'],
      ['NoteDeck', 'Sorts everyday spending notes. In progress.', 'A FastAPI expense-note parser, with tests. In progress.', 'NoteDeck'],
      ['Human detection', 'Spots and counts people in live video.', 'Detection and tracking with YOLOv8 and OpenCV.', 'Robust-Human-Detection-Tracking-Counting'],
      ['Camouflage detection', 'Picks out people in video footage.', 'YOLOv8 segmentation and tracking.', 'Camouflage-Detection']
    ].map(([n, p, t, r]) => ({ n, url: r && gh + r, d: both(p, t) })),
    hire: both('If you need someone to look after your software, send me an email.', 'Email me about DevOps, cloud or SRE roles.') + ' I\'m in Pune and Navi Mumbai.'
  };
  data.code = p => p.url ? `<a class="code" href="${p.url}" target="_blank" rel="noopener" aria-label="${p.n} code on GitHub">View the code</a>` : '';
  /* The email is put together here so there is one place to change it */
  data.mail = 'amanmaner011@gmail.com';
  const root = document.documentElement;
  data.mode = m => { root.dataset.mode = m; try { localStorage.mode = m; } catch {} document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m)); };
  let was = 'plain'; try { was = localStorage.mode === 'tech' ? 'tech' : 'plain'; } catch {}
  root.dataset.mode = was;
  data.still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  data.start = () => {
    document.querySelectorAll('[data-switch]').forEach(e => { e.className += ' sw'; e.setAttribute('role', 'group'); e.setAttribute('aria-label', 'How should this site talk to you?'); e.innerHTML = '<button type="button" data-set="plain">Plain</button><button type="button" data-set="tech">Technical</button>'; });
    document.addEventListener('click', e => { const b = e.target.closest('[data-set]'); if (b) data.mode(b.dataset.set); });
    data.mode(root.dataset.mode);
  };
  return data;
})();

/* The page: the port, project files, problems, skills, courses and footer */
{
const $ = id => document.getElementById(id), both = A.both, gh = A.gh, still = A.still;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const code = c => `<pre tabindex="0"><code>${esc(c)}</code></pre>`;
const wait = ms => new Promise(r => setTimeout(r, ms));
const R = '#d93f27', S = '#14596a', B = '#2a6f97', C = '#fff4dc', D = '#10272c';

$('about').innerHTML = A.about; $('jt').textContent = A.job.title; $('jw').innerHTML = `${A.job.at}<br>${A.job.when}`; $('ja').innerHTML = `<b>${A.job.award[0]}</b><span>${A.job.award[1]}</span>`;
$('jl').innerHTML = A.work.map(w => `<li><h3>${w.k}</h3><p>${w.d}</p></li>`).join('');

/* ---- Time of day ---- */
const sky = t => { document.body.dataset.sky = t; try { localStorage.sky = t; } catch {} document.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); };
document.querySelectorAll('[data-t]').forEach(b => { b.onclick = () => sky(b.dataset.t); });
let sk0 = 'night'; try { if (['morning', 'sunset'].includes(localStorage.sky)) sk0 = localStorage.sky; } catch {} sky(sk0);

/* ---- The port ---- */
const W = 120, H = 50;
const box = (x, y, c, t = '', ink = '#fff') => `<g transform="translate(${x} ${y})"><path d="M0 0h${W}v${H}H0z" fill="${c}"/><path d="${[...Array(11)].map((_, i) => `M${10 + i * 10} 5v40`).join('')}" stroke="#000" stroke-opacity=".12" stroke-width="3"/><path d="M0 0h${W}v4H0z" fill="#fff" opacity=".3"/><path d="M0 42h${W}v8H0z" opacity=".18"/><text x="60" y="33" fill="${ink}">${t}</text></g>`;
const tools = {
  Linux: ['The system most servers run on. I read its logs to find out why something failed.', 'Where I read logs, check processes and disks, and trace failures to the root cause.'],
  Docker: ['Packs an app into a sealed box with everything it needs, so it runs the same anywhere.', 'Multi-stage builds, Compose stacks with health checks, and release checks at work.'],
  AWS: ['Computers you rent from Amazon by the hour, so you need not buy your own.', 'EC2, S3, IAM, VPC, RDS and CloudWatch at work. EKS and ECR in CloudMart.'],
  Python: ['A programming language. I use it to write small programs that do repetitive jobs.', 'Automation scripts at work, plus Flask, FastAPI and Django projects.'],
  Git: ['An undo history for a whole team. Every change is saved with a name and a reason.', 'Every pipeline I run starts from a push or a pull request.'],
  Terraform: ['A written recipe for a whole set of computers. Run it, and they are built for you.', 'Modules for VPC, EKS, RDS and ECR, shared by dev and prod in CloudMart.'],
  Helm: ['An instruction sheet for setting up lots of boxes at once, in the right order.', 'The CloudMart chart covers deployments, autoscaling, ingress and network policy.'],
  Jenkins: ['Builds and tests every new version by itself.', 'Build, test and deploy pipelines started by GitHub webhooks, with scripted rollback.'],
  Grafana: ['Puts an app\'s measurements on one screen, like a car dashboard.', 'Dashboards on top of Prometheus metrics in CloudMart.'],
  Ansible: ['Sets up many computers the same way, so nobody has to do it by hand.', 'Playbooks that set up EC2 hosts and deploy the app in CloudMart.'],
  MySQL: ['A filing cabinet where an app keeps its information.', 'Backs the notes app and the expense tracker, on named volumes with health checks.'],
  Nginx: ['The receptionist. It greets each visitor and sends them to the right place.', 'Reverse proxy in front of Gunicorn in the notes app.'],
  Redis: ['A notepad kept within reach, for things the app needs again in a moment.', 'Part of the data layer in my incident management platform.']
};
const tool = (x, y, c, t, ink) => `<g class="tool" data-tool="${t}" role="button" tabindex="0" aria-label="${t}: what does it do?">${box(x, y, c, t, ink)}<path class="ring" d="M${x + 3} ${y + 3}h${W - 6}v${H - 6}h${6 - W}z"/></g>`;
const stack = [[810,300,B,'Linux'],[930,300,S,'Docker'],[1050,300,R,'AWS'],[1170,300,C,'Python',D],[810,250,C,'Git',D],[1050,250,S,'Terraform'],[1170,250,B,'Helm'],[1050,200,C,'Jenkins',D],[1170,200,R,'Grafana']];
const rnd = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const stars = [...Array(70)].map((_, i) => `<circle cx="${(rnd(i + 1) * 2800 - 650).toFixed()}" cy="${(rnd(i + 90) * 640 - 420).toFixed()}" r="${1 + i % 3 * .6}"/>`).join('');
$('port').innerHTML = `<defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop class="w1"/><stop offset="1" stop-color="#0d3f49"/></linearGradient></defs>
<g class="nt" fill="#fff" pointer-events="none">${stars}</g><circle cx="800" cy="190" r="125" class="s1"/>
<path d="M-1200 420V330Q-900 250 -600 300T0 340Q120 250 250 290T480 270Q620 230 760 300T1050 270Q1200 220 1400 300T2000 280T2700 320V420z" class="h1"/>
<path d="M-1200 420V360Q-800 310 -400 350T330 345T700 335T1080 340T1400 330T2000 345T2700 340V420z" class="h2"/>
<path d="M-1200 385h3900v130h-3900z" fill="url(#sg)"/><path d="M660 399h110M1420 402h90M1360 418h60" stroke="#9fd0cd" stroke-width="3" opacity=".6"/>
${stack.map(b => tool(...b)).join('')}<g id="old">${box(930, 250, '#8f2313', 'Version 1')}</g>
<g transform="translate(130 0)"><path d="M1180 170h90v180h-90z" fill="${C}"/><path d="M1240 170h30v180h-30z" fill="#d9c49a"/><path d="M1168 158h114v14h-114z" fill="${D}"/><path class="lamp" d="M1190 188h70v16h-70zM1190 222h70v10h-70zM1190 250h70v10h-70z"/><path d="M1210 110h34v48h-34z" fill="${R}"/><path d="M1210 122h34v10h-34z" fill="${C}"/>
<path d="M642 350H1330L1296 452H684z" fill="${D}"/><path d="M642 350H1330L1326 362H646z" fill="#fff" opacity=".22"/><path d="M669 420H1307L1296 452H684z" fill="${R}"/></g>
<g id="over" style="display:none"><g id="float"><g transform="translate(-60 -25)">${box(0, 0, R, 'Broken')}</g></g></g><g id="drops" fill="#d6f0ee"></g>
<path d="M600 440${'q50 -12 100 0t100 0'.repeat(11)}V515H600z" fill="#125663"/><path d="M820 470h130M1090 480h190" stroke="#9fd0cd" stroke-width="3" opacity=".5"/>
<path d="M-1200 400h1840v115h-1840z" fill="#7d6a55"/><path d="M-1200 400h1840v12h-1840z" fill="#d8c19a"/><path d="M600 412h40v103h-40z" opacity=".25"/>
${tool(60,350,S,'Ansible')}${tool(180,350,R,'MySQL')}${tool(120,300,C,'Nginx',D)}${tool(300,350,B,'Redis')}<g id="next" style="display:none">${box(465, 350, R, '')}</g>
<g pointer-events="none"><path d="M438 400V104M612 400V104" stroke="#8f2313" stroke-width="20"/><path d="M434 400V104M608 400V104" stroke="${R}" stroke-width="11"/><path d="M438 300h174M438 300L612 130" stroke="${R}" stroke-width="7"/>
<path d="M525 100V72L330 100M525 72L1070 100" fill="none" stroke="${D}" stroke-width="4"/><path d="M516 100V66h18v34z" fill="${R}"/>
<path d="M320 96h770v20H320z" fill="${R}"/><path d="M320 110h770v6H320z" fill="#8f2313"/><path d="M340 80h84v36h-84z" fill="${D}"/><path d="M424 392h28v12h-28zM598 392h28v12h-28z" fill="${D}"/>
<g class="nt" fill="#ffd66b"><circle cx="470" cy="122" r="5"/><circle cx="650" cy="122" r="5"/><circle cx="840" cy="122" r="5"/><circle cx="1080" cy="122" r="5"/></g>
<g id="load"><path d="M-28 112h56v14h-56z" fill="${D}"/><path id="cable" stroke="${D}" stroke-width="3"/><g id="cargo"><path d="M-46 -12h92v12h-92z" fill="${D}"/><g id="held" transform="translate(-60 0)">${box(0, 0, R, 'Version 2')}</g></g></g></g>`;

const pos = { x: 706, y: 175 }, pane = $('sea');
const follow = () => { if (pane.scrollWidth > pane.clientWidth) pane.scrollLeft = (pos.x - 30) * pane.scrollWidth / 1450 - pane.clientWidth / 2; };
const draw = () => {
  $('load').setAttribute('transform', `translate(${pos.x} 0)`); $('cargo').setAttribute('transform', `translate(0 ${pos.y})`);
  $('cable').setAttribute('d', `M-20 126V${pos.y - 12}M20 126V${pos.y - 12}`);
};
draw(); follow();
const tween = (ms, fn) => {
  if (still || document.hidden) { fn(1); return wait(300); }
  return new Promise(done => { const t0 = performance.now(); const tick = t => { const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k); k < 1 ? requestAnimationFrame(tick) : done(); }; requestAnimationFrame(tick); });
};
const move = (x, y, ms) => { const f = { ...pos }; return tween(ms, k => { const e = k * k * (3 - 2 * k); pos.x = f.x + (x - f.x) * e; pos.y = f.y + (y - f.y) * e; draw(); follow(); }); };
const steps = [...$('steps').children], mark = (i, c) => { steps[i].className = c; };
const say = (p, t = p) => { $('status').innerHTML = both(p, t); };
const see = (id, on) => { $(id).style.display = on ? '' : 'none'; }, name = (id, n) => { $(id).querySelector('text').textContent = 'Version ' + n; };
const QUAY = 525, GAP = 706, SHIP = 990, UP = 142; let live = 1, next = 2;
const inUse = () => { $('live').innerHTML = both(`In use now: version ${live}`, `Serving: version ${live}`); }; inUse();
const fall = async () => {
  const y0 = pos.y + 25; see('held', false); see('over', true); $('float').style.animation = 'none';
  await tween(620, k => $('over').setAttribute('transform', `translate(${GAP} ${y0 + (448 - y0) * k * k}) rotate(${14 * k})`));
  const splash = tween(850, k => { $('drops').innerHTML = k === 1 ? '' : [...Array(14)].map((_, i) => { const v = (i - 6.5) * 15; return `<circle cx="${GAP + v * k * 1.5}" cy="${440 - (150 - Math.abs(v) * .8) * 4 * k * (1 - k) * (.6 + i % 3 * .2)}" r="${7 * (1 - k) + 2}"/>`; }).join(''); });
  await tween(260, k => $('over').setAttribute('transform', `translate(${GAP} ${448 + 34 * k}) rotate(${14 + 6 * k})`));
  await tween(620, k => $('over').setAttribute('transform', `translate(${GAP} ${482 - 60 * k * (2 - k)}) rotate(${20 - 9 * k})`));
  await splash; $('float').style.animation = '';
};
$('ship').onclick = async () => {
  const bad = $('bad').checked; $('ship').disabled = $('bad').disabled = true; shut();
  steps.forEach((_, i) => mark(i, '')); see('over', false);
  const empty = $('held').style.display === 'none';
  name('next', next); name('held', next); if (empty) see('next', true);
  const run = async (i, text, action) => { mark(i, 'on'); say(...text); await action(); mark(i, 'ok'); };
  if (pos.x !== QUAY) { say('Bringing the crane back to the quay.'); await move(pos.x, UP, 350); await move(QUAY, UP, 750); }
  await run(0, ['Packing the new version into its box.', 'Building the image.'], () => move(QUAY, 350, 800));
  see('next', false); see('held', true);
  await run(1, ['Trying it out to see if everything works.', 'Running the tests.'], () => move(QUAY, UP, 850));
  await run(2, ['Inspecting it for security holes.', 'Scanning for vulnerabilities.'], () => move(GAP, UP, 900));
  if (bad) {
    mark(3, 'on'); say('Checking that it works before loading it.', 'Starting the new version and polling its health endpoint.'); await wait(900);
    mark(3, ''); mark(4, 'bad'); say('No answer. It\'s broken, so it never gets on the ship.', 'Health check failed. Dropping the bad build.');
    await fall();
    say(`Everyone is still using version ${live}, and nobody noticed.`, `Rolled back. Version ${live} never stopped serving.`);
  } else {
    await run(3, ['Loading it on board, so people can use it.', 'Deploying to the cluster.'], async () => { await move(SHIP, UP, 1000); await move(SHIP, 250, 750); });
    mark(4, 'on'); say('Asking the new version: are you OK?', 'Polling the health endpoint.'); await wait(900);
    name('old', next); see('held', false); live = next; inUse(); mark(4, 'ok'); say('All good. People are using the new version now.', 'Healthy. The release is live.');
    await move(SHIP, UP, 500);
  }
  next++; $('ship').disabled = $('bad').disabled = false;
};

/* Containers: point, tap or tab to see what each tool does */
let pinned = null;
const open = g => {
  document.querySelectorAll('.tool.on').forEach(e => e.classList.remove('on')); g.classList.add('on');
  const tip = $('tip'), h = $('top').getBoundingClientRect(), r = g.querySelector('.ring').getBoundingClientRect();
  tip.innerHTML = `<b>${g.dataset.tool}</b>${both(...tools[g.dataset.tool])}`; tip.hidden = false;
  tip.style.left = Math.max(12, Math.min(h.width - tip.offsetWidth - 12, r.left + r.width / 2 - h.left - tip.offsetWidth / 2)) + 'px';
  tip.style.top = Math.max(6, r.top - h.top - tip.offsetHeight - 12) + 'px';
};
const shut = () => { pinned = null; $('tip').hidden = true; document.querySelectorAll('.tool.on').forEach(e => e.classList.remove('on')); };
const P = $('port'), of = e => e.target.closest?.('.tool');
P.addEventListener('pointerover', e => { const g = of(e); if (g && e.pointerType === 'mouse' && !pinned) open(g); });
P.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && of(e) && !pinned) shut(); });
P.addEventListener('click', e => { const g = of(e); if (!g) return; if (pinned === g) return shut(); pinned = g; open(g); });
P.addEventListener('keydown', e => { const g = of(e); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pinned = g; open(g); } });
P.addEventListener('focusin', e => { const g = of(e); if (g && g.matches(':focus-visible')) { pinned = g; open(g); } });
P.addEventListener('focusout', () => { if (!P.contains(document.activeElement) || document.activeElement === P) shut(); });
document.addEventListener('click', e => { if (!e.target.closest('.tool,[data-set]')) shut(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
addEventListener('resize', () => { shut(); follow(); });
pane.addEventListener('scroll', () => { if (!$('tip').hidden && !$('ship').disabled) { const g = document.querySelector('.tool.on'); g ? open(g) : shut(); } });

/* ---- Projects: a code editor. Every file is a short extract from the repo it links to ---- */
const all = [...A.featured, ...A.others], pr = n => all.find(p => p.n.startsWith(n));
const file = (f, lang, note, c, path) => ({ f, lang, note, c, path });
const P3 = {
  CloudMart: { dir: 'cloudmart', br: 'master', flow: [['Build it', 'GitHub Actions'], ['Inspect it', 'Trivy and Bandit'], ['Store it', 'ECR'], ['Set it up', 'Helm'], ['Run it', 'EKS'], ['Watch it', 'Prometheus']], files: [
    file('main.tf', 'Terraform', ['The recipe for the private network everything runs in. Run it, and Amazon builds it.', 'The dev environment reuses the same VPC module as prod.'], 'module "vpc" {\n  source = "../../modules/vpc"\n\n  environment          = var.environment\n  vpc_cidr             = "10.0.0.0/16"\n  public_subnet_cidrs  = ["10.0.1.0/24", "10.0.2.0/24"]\n  private_subnet_cidrs = ["10.0.10.0/24", "10.0.11.0/24"]\n  availability_zones   = ["us-east-1a", "us-east-1b"]\n  enable_nat_gateway   = true\n}', 'terraform/environments/dev/main.tf'),
    file('ci-cd.yml', 'YAML', ['Checks the code for known weak spots, then sends it out. If the new version is not ready in five minutes, it puts the old one back by itself.', 'Trivy reports on the source for now. With --atomic, Helm undoes the upgrade if it isn\'t ready in five minutes.'], '- name: Run Trivy on source code\n  uses: aquasecurity/trivy-action@master\n  with:\n    scan-type: fs\n    severity: CRITICAL,HIGH\n\n# later, in the deploy job\n- run: |\n    helm upgrade --install cloudmart k8s/helm/cloudmart \\\n      --atomic \\\n      --timeout 5m \\\n      --wait', '.github/workflows/ci-cd.yml'),
    file('alerts.yml', 'YAML', ['Keeps asking the shop "are you OK?". No answer for a minute, and it raises the alarm.', 'Prometheus fires when the backend has been unreachable for a minute.'], '- alert: BackendDown\n  expr: up{job="cloudmart-backend"} == 0\n  for: 1m\n  labels:\n    severity: critical\n  annotations:\n    summary: "CloudMart Backend is down"', 'monitoring/prometheus/rules/alerts.yml')] },
  'Notes app': { dir: 'notes-app', br: 'main', flow: [['You', 'Browser'], ['Receptionist', 'Nginx'], ['Messenger', 'Gunicorn'], ['The app', 'Django'], ['Filing cabinet', 'MySQL']], files: [
    file('docker-compose.yml', 'YAML', ['The list of parts the app needs. The "volumes" lines keep everyone\'s notes safe when the app is replaced.', 'The named volume outlives the container, and the health check shows when MySQL is ready.'], 'db:\n  container_name: "db_cont"\n  image: mysql\n  volumes:\n    - mysql-data:/var/lib/mysql\n  networks:\n    - notes-app\n  restart: always\n  healthcheck:\n    interval: 10s\n    timeout: 5s\n    retries: 5', 'docker-compose.yml'),
    file('nginx.conf', 'Nginx', ['The receptionist\'s instructions: greet each visitor, then pass them on to the app.', 'Nginx listens on 80 and proxies to Gunicorn in the Django container.'], 'server {\n    listen 80;\n\n    location / {\n        proxy_pass http://django_cont:8000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}', 'nginx/default.conf')] },
  'Expense tracker': { dir: 'expense-tracker', br: 'main', flow: [['Bake it', 'Maven build'], ['Box it', 'JRE image'], ['Start in order', 'Compose'], ['The app', 'Spring Boot'], ['Filing cabinet', 'MySQL']], files: [
    file('Dockerfile', 'Docker', ['Bakes the app in one box, then moves only the finished app to a small clean one.', 'Stage one has Maven and the source. Stage two gets only the JAR, on a slim Java runtime.'], '# Stage 1 - Build the JAR\nFROM maven:3.8.3-openjdk-17 AS builder\nWORKDIR /app\nCOPY . .\nRUN mvn clean install -DskipTests=true\n\n# Stage 2 - Run it\nFROM eclipse-temurin:17-jre-alpine\nWORKDIR /app\nCOPY --from=builder /app/target/*.jar /app/expensesapp.jar\nCMD ["java", "-jar", "expensesapp.jar"]', 'Dockerfile'),
    file('docker-compose.yml', 'YAML', ['Makes the app wait until its database is ready.', 'The app starts only once MySQL reports healthy.'], 'java_app:\n  build:\n    context: .\n  depends_on:\n    mysql_db:\n      condition: service_healthy\n  ports:\n    - "8080:8080"\n  restart: always', 'docker-compose.yml')] },
  'CI/CD pipeline': { dir: 'jenkins-pipeline', files: [] },
  Incident: { dir: 'incident-platform', files: [] },
  CVE: { dir: 'cve-api', br: 'main', files: [file('routes.py', 'Python', ['Ask for one known security hole by its number, and get its details back. If it isn\'t on the list, it says so.', 'Looks up one record by its CVE id, or returns a 404.'], '@app.route(\'/cve/<cve_id>\', methods=[\'GET\'])\ndef get_cve(cve_id):\n    cve = CVE.query.get(cve_id)\n    if cve is None:\n        return jsonify({\'error\': \'CVE not found\'}), 404\n    return jsonify({\n        \'cve_id\': cve.cve_id,\n        \'severity\': cve.severity,\n        \'cvss\': cve.cvss\n    })', 'app/routes.py')] },
  NoteDeck: { dir: 'notedeck', files: [] }, Human: { dir: 'human-detection', files: [] }, Camouflage: { dir: 'camouflage-detection', files: [] }
};
const made = { 'CI/CD pipeline': 'Jenkins, GitHub webhooks, Bash, Python', Incident: 'FastAPI, React, TimescaleDB, MongoDB, Redis', CVE: 'Flask, SQLite', NoteDeck: 'FastAPI', Human: 'YOLOv8, OpenCV', Camouflage: 'YOLOv8' };
const order = ['CloudMart', 'Notes app', 'Expense tracker', 'CI/CD pipeline', 'Incident', 'CVE', 'NoteDeck', 'Human', 'Camouflage'];
const ar = '<svg class="ar" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 0l6 5-6 5z" fill="#a9b6d3"/></svg>', fo = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 4a1.500 1.500 0 0 1 1.500-1.500H7l2 2h8.500A1.500 1.500 0 0 1 19 6v10a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 1 16z" fill="#f4b63f"/></svg>', fi = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2h8l4 4v12H4z" fill="none" stroke="#a9b6d3" stroke-width="1.500"/></svg>';
const readme = { f: 'README.md', lang: 'Markdown' }, files = k => [readme, ...P3[k].files];
$('tree').innerHTML = `<ul>${order.map(k => `<li><button type="button" class="pj" data-k="${k}" aria-expanded="false">${ar}${fo}${P3[k].dir}</button><ul>${files(k).map((f, j) => `<li><button type="button" data-k="${k}" data-f="${j}">${fi}${f.f}</button></li>`).join('')}</ul></li>`).join('')}</ul>`;
const paint = s => esc(s).replace(/(^\s*#.*$)|("[^"]*"|'[^']*')|(?<!\/)\b(FROM|WORKDIR|COPY|RUN|CMD|AS|module|def|return|if|is|None|server|location|listen|proxy_pass|proxy_set_header|helm|true)\b|^(\s*-?\s*[\w-]+:)(?=\s|$)/gm, (m, c, s2, w, k) => `<span class="${c ? 'c' : s2 ? 's' : w ? 'w' : 'k'}">${m}</span>`);
let cur = 'CloudMart', at = 0, playing = 0;
const view = () => {
  playing++;
  const p = pr(cur), q = P3[cur], f = files(cur)[at];
  $('tb').innerHTML = files(cur).map((x, i) => `<button type="button" role="tab" id="tb${i}" aria-controls="doc" aria-selected="${i === at}" tabindex="${i === at ? 0 : -1}">${x.f}</button>`).join('');
  $('cb').textContent = [q.dir, f.f].join(' / '); $('doc').setAttribute('aria-labelledby', 'tb' + at);
  $('doc').innerHTML = at ? `<p>${both(...f.note)}</p><pre tabindex="0"><code>${paint(f.c).split('\n').map(l => `<span class="l">${l}</span>`).join('')}</code></pre><a class="code" href="${p.url}/blob/${q.br}/${f.path}" target="_blank" rel="noopener">See the whole file on GitHub</a>`
    : `<h3>${p.n}</h3><p>${p.d}</p><ul class="mk" aria-label="Made with">${(p.tools || made[cur]).split(', ').map(t => `<li>${t}</li>`).join('')}</ul>${q.flow ? `<div class="flow"><button type="button" class="play">${both('Show me how it works', 'Run it through')}</button><ol>${q.flow.map(s => `<li>${both(...s)}</li>`).join('')}</ol></div>` : ''}${p.url ? A.code(p) : '<a class="code" href="#contact">The code isn\'t public. Ask me about it</a>'}`;
  $('st').textContent = at ? `${f.lang}, shortened from the full file` : 'Overview of the project';
  document.querySelectorAll('#tree .cur').forEach(b => b.classList.remove('cur'));
  document.querySelectorAll('#tree .pj').forEach(b => { const on = b.dataset.k === cur; if (on) { b.setAttribute('aria-expanded', true); if (innerWidth <= 900) b.classList.add('cur'); b.nextElementSibling.children[at].firstChild.classList.add('cur'); } });
};
const fold = on => { $('ide').classList.toggle('shut', on); $('fl').textContent = on ? 'Show folders' : 'Hide folders'; $('fl').setAttribute('aria-expanded', !on); };
$('fl').onclick = () => { const open = $('ide').classList.contains('shut'); fold(!open); if (open) { $('tree').querySelector('.pj.cur').focus({ preventScroll: true }); $('ide').scrollIntoView(); } };
$('tree').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const { k, f } = b.dataset, small = innerWidth <= 900;
  if (f === undefined && !small && k === cur) { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); return; }
  cur = k; at = +(f || 0); view();
  if (small) { fold(true); $('ide').scrollIntoView(); $('doc').focus({ preventScroll: true }); }
};
const tab = i => { at = i; view(); $('tb').children[i].focus({ preventScroll: true }); $('tb').children[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
$('tb').onclick = e => { const b = e.target.closest('button'); if (b) tab([...$('tb').children].indexOf(b)); };
$('tb').onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key], n = files(cur).length; if (s) { e.preventDefault(); tab((at + s + n) % n); } };
$('doc').onclick = async e => { if (!e.target.closest('.play')) return; const me = ++playing, li = [...$('doc').querySelectorAll('.flow li')]; li.forEach(x => x.classList.remove('on')); for (const x of li) { await wait(still ? 60 : 420); if (me !== playing) return; x.classList.add('on'); } };
view();

/* ---- Could you do my job? Three problems from my notes app README ---- */
const cases = [
  { tab: ['The shop nobody can enter', 'Site unreachable'],
    say: ['"I put my app online, but nobody can open it. For everyone it just loads forever."', 'The stack is deployed on EC2. From outside, requests to port 80 time out.'],
    clues: [
      [['Is the app switched on?', 'Check the containers'], ['Yes. Every part of it is running.', '$ docker compose ps\nnginx_cont    Up\ndjango_cont   Up\ndb_cont       Up']],
      [['Does it work from inside the building?', 'Request it from the instance'], ['Yes. Sitting at the computer itself, the app opens.', '$ curl -I http://localhost\nHTTP/1.1 200 OK']],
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
      [['See what is filling it', 'See what Docker is keeping'], ['Leftovers. Each update kept a copy of the old one, and nobody threw them out.', '$ docker system df\nImages        mostly reclaimable\nBuild Cache   mostly reclaimable']]],
    fixes: [
      [['Buy a bigger cupboard', 'Grow the volume'], ['It works for a while. Then the leftovers fill that one too, and you pay more each month.', 'Buys time. The cache keeps growing, so it fills up again.']],
      [['Throw out the old leftovers', 'Prune unused images and build cache'], ['That\'s it. I cleared out the old copies and the update went straight through.', 'Right. docker system prune -a and docker builder prune cleared it, checked with df -h. Named volumes are left alone, so the data is safe.'], 1],
      [['Delete everyone\'s notes', 'Delete the database volume'], ['There\'s space now, but every user has lost all their notes.', 'Frees a little space and destroys the only data that matters.']]] },
  { tab: ['The vanishing notes', 'Data gone after a rebuild'],
    say: ['"I wrote ten notes yesterday. After last night\'s update, they\'re all gone."', 'After docker compose down and a rebuild, the MySQL tables are empty.'],
    clues: [
      [['Was someone breaking in?', 'Check for other causes'], ['No. Nobody touched the notes. They vanish after each update, every time.', 'No deletes in the app.\nIt happens on every down and up.']],
      [['Where are the notes kept?', 'Read the compose file'], ['On a whiteboard inside the app\'s box. When the box is replaced, the whiteboard goes with it.', 'db:\n  image: mysql\n  ports: ["3306:3306"]\n  # no volumes section']],
      [['Do they survive a short nap?', 'Restart without recreating'], ['Yes. If the app only pauses, the notes stay. They go only when its box is swapped for a new one.', '$ docker compose restart db\nThe rows are still there.']]],
    fixes: [
      [['Keep the notes in a notebook outside the box', 'Mount a named volume at /var/lib/mysql'], ['That\'s it. Now the box can be swapped as often as you like, and the notebook stays on the shelf.', 'Right. mysql-data:/var/lib/mysql outlives the container, so rebuilds keep the data.'], 1],
      [['Never update the app again', 'Stop recreating containers'], ['The notes stay only until that box has to be replaced, and the app never improves.', 'Containers are meant to be replaced. The data should not depend on them.']],
      [['Take a photo of the whiteboard each night', 'Add a nightly dump'], ['A good habit, and worth having too. But you still lose everything written since the last photo.', 'Do this as well. On its own, each rebuild still loses the rows since the last dump.']]] }
];
const pics = [
  ok => `<path d="M0 0h400v260H0z" fill="#f4b63f"/><path d="M0 215h400v45H0z" fill="#cf8344"/><path d="M110 40h180v175H110z" fill="${C}"/><path d="M96 28h208v24H96z" fill="${R}"/><path d="M165 95h70v120h-70z" fill="${D}"/>${ok ? '<path d="M165 95h70v120h-70z" fill="#ffe9ad"/><path d="M165 95l-34 14v120l34-14z" fill="#8f2313"/>' : `<path d="M165 95h70v120h-70z" fill="#8f2313"/><path d="M187 150v-9a13 13 0 0 1 26 0v9" fill="none" stroke="${D}" stroke-width="6"/><path d="M180 150h40v30h-40z" fill="#f4b63f"/>`}${(ok ? [200, 262, 312] : [48, 84, 320, 356]).map((x, i) => `<g transform="translate(${x} -330)">${`<circle cy="523" r="9" fill="#8a5a3c"/><path d="M-10 565v-24q10 -16 20 0v24z" fill="${[S, R, B, D][i]}"/>`}</g>`).join('')}`,
  ok => `<path d="M0 0h400v260H0z" fill="#2a6f97"/><path d="M0 225h400v35H0z" fill="${D}"/><path d="M60 25h280v205H60z" fill="#7d4a2c"/><path d="M72 37h256v52H72zM72 100h256v52H72zM72 163h256v56H72z" fill="#4a2a18"/>${[...Array(21)].map((_, i) => { const x = 74 + (i % 7) * 36.4, y = 49 + (i / 7 | 0) * 63; return ok && i !== 15 && i !== 16 ? '' : `<path d="M${x} ${y}h34v40h-34z" fill="${i === 15 || i === 16 ? R : '#d8c19a'}"/><path d="M${x + 14} ${y}h6v40h-6z" opacity=".18"/>`; }).join('')}${ok ? '' : '<path d="M20 185h42v42H20zM340 180h46v46h-46z" fill="#d8c19a"/>'}`,
  ok => `<path d="M0 0h400v260H0z" fill="#d97b52"/><path d="M0 215h400v45H0z" fill="#7d4a2c"/><path d="M45 35h190v130H45z" fill="${D}"/><path d="M53 43h174v114H53z" fill="#fff"/>${ok ? '' : '<path d="M75 75q40 -14 90 4M75 105q60 10 110 -6" stroke="#d5dcdc" stroke-width="7" fill="none"/><path d="M130 118l56-18 10 30-56 18z" fill="#10272c"/>'}<path d="M270 ${ok ? 95 : 175}h90v${ok ? 120 : 40}h-90z" fill="${ok ? R : '#a35d3c'}"/>${ok ? '<path d="M282 107h72v100h-72z" fill="#fff"/><path d="M290 125h54M290 143h48M290 161h54M290 179h34" stroke="#2a6f97" stroke-width="5"/>' : ''}`
];
const solved = new Set(); let now = 0; let seen = [new Set(), new Set(), new Set()];
const tabs = () => { $('tabs').innerHTML = cases.map((c, i) => `<button type="button" data-case="${i}" aria-pressed="${i === now}">${both(...c.tab)}${solved.has(i) ? ' <span>(solved)</span>' : ''}</button>`).join(''); };
const score = () => { const n = seen[now].size; $('score').innerHTML = `${solved.has(now) ? 'Solved. ' : ''}${both(`${n} of 3 clues found`, `${n} of 3 checks run`)}<br>${solved.size} of 3 problems solved`; };
const answer = ([p, t]) => `<p class="p">${p}</p><div class="t">${code(t)}</div>`;
const show = () => {
  const c = cases[now], done = solved.has(now);
  tabs();
  $('case').innerHTML = `<div><svg id="pic" viewBox="0 0 400 260" aria-hidden="true">${pics[now](done)}</svg><p class="score" id="score"></p></div><div><h3>${both(...c.tab)}</h3><p>${both(...c.say)}</p>
    <h4>${both('Look for clues', 'Run a check')}</h4><div class="opts">${c.clues.map(([q, a], i) => `<div><button type="button" style="width:100%" data-clue="${i}" class="${seen[now].has(i) ? 'seen' : ''}" aria-expanded="${seen[now].has(i)}">${both(...q)}</button><div class="found" ${seen[now].has(i) ? '' : 'hidden'}>${answer(a)}</div></div>`).join('')}</div>
    <h4>${both('What would you do?', 'Choose the fix')}</h4><div class="opts">${c.fixes.map(([q, , ok], i) => `<button type="button" data-fix="${i}" class="${done && ok ? 'right' : ''}">${both(...q)}</button>`).join('')}</div><div id="verdict" role="status"></div></div>`; score();
};
$('tabs').onclick = e => { const b = e.target.closest('[data-case]'); if (b) { now = +b.dataset.case; show(); $('tabs').children[now].focus(); } };
$('case').onclick = e => {
  const clue = e.target.closest('[data-clue]'), fix = e.target.closest('[data-fix]');
  if (clue) {
    const i = +clue.dataset.clue, on = !seen[now].has(i);
    seen[now][on ? 'add' : 'delete'](i);
    clue.classList.toggle('seen', on); clue.setAttribute('aria-expanded', on); clue.nextElementSibling.hidden = !on; score();
  }
  if (fix) {
    const [, reply, ok] = cases[now].fixes[+fix.dataset.fix];
    if (!ok && !still) $('pic').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'translateX(0)' }], { duration: 260 });
    if (ok) { solved.add(now); tabs(); $('pic').innerHTML = pics[now](true); score(); }
    fix.classList.add(ok ? 'right' : 'wrong');
    const next = cases.findIndex((_, i) => !solved.has(i));
    $('verdict').innerHTML = `<p>${both(...reply)}</p>${!ok ? '' : next < 0 ? `<p style="margin-top:10px"><b>${both('You solved all three. I had to fix the same problems in the real app.', 'All three solved. The other two problems are in the repo.')}</b></p><a class="btn" href="${gh}Docker-Project---Django-Notes-App" target="_blank" rel="noopener">${both('See the real project', 'Read the full write-up')}</a>` : `<button class="btn" type="button" data-next="${next}">Next problem</button>`}`;
  }
  const go = e.target.closest('[data-next]');
  if (go) { now = +go.dataset.next; show(); $('fix').scrollIntoView(); $('tabs').children[now].focus({ preventScroll: true }); }
};
show();

/* ---- Skills, drawn like a cloud diagram. The first four are the path an update takes ---- */
const skills = [
  ['Sending out updates', 'CI/CD', { Jenkins: 'Builds and tests every new version by itself', 'GitHub Actions': 'Does the same job as Jenkins, right next to the code', Git: 'An undo history for the whole team' }, 'M4 9a7 7 0 0 1 12-3l2 2M18 3v5h-5M18 13a7 7 0 0 1-12 3l-2-2M4 19v-5h5'],
  ['Packing apps', 'Containers', { Docker: 'Packs an app into a box that runs the same anywhere', Kubernetes: 'Looks after many of those boxes at once', Helm: 'Sets up lots of boxes at once, in the right order', Nginx: 'Greets each visitor to the notes app and passes them on to it' }, 'M11 2l8 4v10l-8 4-8-4V6zM3 6l8 4 8-4M11 10v10'],
  ['Keeping things safe', 'Security', { Trivy: 'Checks boxes and set-up files for known weak spots', Bandit: 'Checks Python code for risky habits' }, 'M11 2l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V5zM7 11l3 3 5-6'],
  ['Renting computers', 'Cloud', { AWS: 'Computers you rent from Amazon by the hour', EC2: 'One rented computer. The notes app went online on one', S3: 'Storage for files of any size', IAM: 'Decides who can get in to what', VPC: 'A private network, closed to outsiders', RDS: 'A database that Amazon looks after', EKS: 'Kubernetes, run for you by Amazon. CloudMart is set up for it' }, 'M6 17a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.500 4.500 0 0 1 0 9z'],
  ['Writing set-ups down', 'Infrastructure as code', { Terraform: 'A written recipe that builds the computers for you', Ansible: 'Sets up many computers the same way' }, 'M5 2h8l4 4v14H5zM8 10h6M8 14h6'],
  ['Running servers', 'Linux and scripting', { Linux: 'The system most servers run on', Bash: 'For giving a server its instructions', Python: 'For small programs that do repetitive jobs' }, 'M2 4h18v14H2zM6 8l3 3-3 3M11 14h5'],
  ['Storing information', 'Databases', { PostgreSQL: 'Keeps CloudMart\'s products and orders', MySQL: 'Keeps the notes and expenses in two of my projects', MongoDB: 'Stores looser records, like documents in a folder', Redis: 'A notepad for things an app needs again in a moment' }, 'M4 5c0-4 14-4 14 0v12c0 4-14 4-14 0zM4 5c0 4 14 4 14 0M4 11c0 4 14 4 14 0'],
  ['Keeping watch', 'Monitoring', { CloudWatch: 'Raises an alarm when something looks wrong', Prometheus: 'Collects measurements, and raises an alarm if CloudMart stops answering for a minute', Grafana: 'Turns those measurements into a dashboard' }, 'M2 12h4l3-8 4 14 3-6h4']
];
$('sk').innerHTML = skills.map(([p, t, list, icon]) => `<li><h3><svg viewBox="0 0 22 22" aria-hidden="true"><path d="${icon}"/></svg>${both(p, t)}</h3><div class="chips">${Object.keys(list).map(n => `<button type="button" aria-pressed="false">${n}</button>`).join('')}</div><p class="say" role="status"></p></li>`).join('');
$('sk').onclick = e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true', li = b.closest('li'), n = b.textContent; $('sk').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b && on)); $('sk').querySelectorAll('.say').forEach(x => { x.textContent = ''; }); if (on) li.querySelector('.say').innerHTML = `<b>${n}</b> ${skills[[...$('sk').children].indexOf(li)][2][n]}.`; };

/* ---- Courses ---- */
const courses = [['Security', [['CNSP, Certified Network Security Practitioner', 'The SecOps Group'], ['Google Cybersecurity Professional', 'Coursera'], ['Automate Cybersecurity Tasks with Python', 'Coursera']]], ['DevOps and cloud', [['DevOps Zero to Hero', 'KodeKloud'], ['AWS Cloud Practitioner', '', 1], ['AWS AI Practitioner', '', 1]]], ['Linux and networks', [['CompTIA Linux+ course', 'ITPro / ACI Learning'], ['CompTIA Network+ course', 'LinkedIn Learning']]]];
const going = courses.flatMap(c => c[1]).filter(c => c[2]).length, total = courses.flatMap(c => c[1]).length;
const tick = '<svg viewBox="0 0 24 24" role="img" aria-label="Completed"><circle cx="12" cy="12" r="12" fill="#1c7a4a"/><path d="M6.500 12.500l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.600"/></svg>', busy = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="#ecd9a8" stroke-width="4"/><path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="#a86400" stroke-width="4"/></svg>';
$('cs').innerHTML = `<p class="sum">${tick.replace('role="img" aria-label="Completed"', 'aria-hidden="true"')}<span>${total - going} completed</span>${busy}<span>${going} in progress</span></p>${courses.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([n, by, now]) => `<li>${now ? busy : tick}<div><b>${n}</b>${now ? '<em>In progress</em>' : `<span>${by}</span>`}</div></li>`).join('')}</ul></div>`).join('')}`;

/* ---- Footer harbour ---- */
$('hire').innerHTML = A.hire; $('ml').href = 'mailto:' + A.mail; $('ml').textContent = A.mail; $('li').href = A.linkedin; $('gh').href = A.github;
$('cp').onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(A.mail); } catch { ok = false; const r = document.createRange(); r.selectNodeContents($('ml')); getSelection().removeAllRanges(); getSelection().addRange(r); } $('cp').textContent = ok ? 'Copied' : 'Selected, press Ctrl+C'; setTimeout(() => { $('cp').textContent = 'Copy email'; }, 2400); };
const cs = [R, '#f4b63f', B, C, S]; let ships = 0;
const addShip = (secs, gone, b) => {
  const n = ships++, c = (i, x, y) => `<path d="M${x} ${y}h62v30h-62z" fill="${cs[(i * 3 + n * 2 + (i / 4 | 0)) % 5]}"/><path d="M${x} ${y + 25}h62v5h-62z" opacity=".2"/>`;
  $('sh').insertAdjacentHTML('beforeend', `<div class="ship" style="--d:${secs}s;--e:${-gone * secs}s;--b:${b}%;--at:${8 + n * 30 % 70}%"><svg viewBox="0 0 400 150"><path d="M4 92h392l-24 56H30z" fill="${D}"/><path d="M4 92h392l-3 8H7z" fill="#fff" opacity=".25"/><path d="M23 132h356l-7 16H30z" fill="${R}"/>${[0, 1, 2, 3].map(i => c(i, 32 + i * 64, 62)).join('')}${[4, 5, 6].map(i => c(i, 32 + (i - 4 + n % 2) * 64, 31)).join('')}${n % 2 ? c(7, 96, 0) : c(7, 64, 0)}<path d="M308 20h52v72h-52z" fill="${C}"/><path d="M302 12h64v9h-64z" fill="${D}"/><path class="lamp" d="M315 31h38v9h-38zM315 50h38v7h-38z"/></svg></div>`);
  $('ct').textContent = `${ships} ships passing`; if (ships >= 7) { $('ad').disabled = true; $('ad').textContent = 'The harbour is full'; }
};
addShip(64, .22, 13); addShip(47, .7, 8);
$('ad').onclick = () => addShip(26 + ships * 5 % 17, still ? .5 : .04, 7 + ships * 5 % 9);
new IntersectionObserver(([e]) => $('hb').classList.toggle('off', !e.isIntersecting)).observe($('hb'));
/* ---- Email draft ---- */
$('note').onsubmit = e => {
  e.preventDefault(); const n = $('nn').value.trim(), m = $('nm').value.trim(); if (!m) { $('nm').value = ''; $('nm').reportValidity(); return; }
  const a = document.createElement('a'); a.target = '_blank'; a.rel = 'noopener';
  a.href = `mailto:${A.mail}?subject=${encodeURIComponent(n ? `Message from ${n}` : 'Message from your portfolio')}&body=${encodeURIComponent(m + (n ? `\n\n${n}` : ''))}`;
  a.click(); $('ns').textContent = `Draft created. If nothing opened, write to ${A.mail}.`;
};

/* ---- Ask about me: answers come from the list below and the lists above. Nothing is sent anywhere ---- */
const site = (t, id) => [t, () => { shutAsk(); document.getElementById(id).scrollIntoView(); }], mailMe = ['Email me', 'mailto:' + A.mail];
const code1 = k => [`Open ${pr(k).n}`, () => { shutAsk(); if (k !== cur || innerWidth <= 900) $('tree').querySelector(`.pj[data-k="${k}"]`).click(); $('ide').scrollIntoView(); }];
const talk = [
  [/salary|ctc|\bpay\b|notice period|phone|mobile|whatsapp|\bcall\b|resume|\bcv\b|visa|relocat|remote/, 'That isn\'t on this site. Send me an email and I\'ll answer you there.', [mailMe]],
  [/certif|course|training|\bcnsp\b|comptia/, `I've completed ${total - going} courses, covering security, DevOps, Linux and networks. ${courses.flatMap(c => c[1]).filter(c => c[2]).map(c => c[0]).join(' and ')} are in progress.`, [site('See all courses', 'courses')]],
  [/educat|degree|college|universit|study|studied|graduat|cgpa|grade|b\.?tech/, 'I have a B.Tech in Computer Science and Engineering (Artificial Intelligence) from Nutan College of Engineering and Research, Pune. I graduated in June 2025 with a CGPA of 7.5.', [site('See my education', 'study')]],
  [/award|achiev/, 'I received a Performance Award at Cogitate in July 2026.', [site('See my work', 'work')]],
  [/linkedin|github(?! action)|profile/, 'You can find me on both. Each link opens in a new tab.', [['LinkedIn', A.linkedin], ['GitHub', A.github]]],
  [/hire|hiring|availab|open to|looking|switch|next role|full.?time|freelanc|opportunit|interview|\bjoin\b/, 'I\'m switching full time to DevOps, cloud, SRE and DevSecOps. If you have a role in mind, email me.', [mailMe, site('See my work', 'work')]],
  [/contact|e-?mail|reach|message|talk to/, `The best way is email: ${A.mail}`, [mailMe, ['LinkedIn', A.linkedin]]],
  [/where|locat|\bcity\b|based|live/, 'I\'m in Pune and Navi Mumbai.', []],
  [/broke|broken|incident|problem|fail|outage|troubleshoot|debug|challeng/, 'Five things went wrong while I put the notes app online. A locked port, a full disk and vanishing data were three of them, and you can try fixing those here.', [site('Try the three problems', 'fix'), code1('Notes app')]],
  [/project|portfolio|\bbuilt\b|\bbuild\b|\bmade\b/, `There are ${all.length} projects here. CloudMart is the largest: a practice online shop with its whole set-up written as code.`, ['CloudMart', 'Notes app', 'Expense tracker'].map(code1)],
  [/skill|tool|tech|stack|\bknow\b/, `The Skills section has ${skills.reduce((n, s) => n + Object.keys(s[2]).length, 0)} tools in ${skills.length} groups. Ask me about any one of them.`, [site('See my skills', 'skills')]],
  [/work|\bjob\b|experience|compan|cogitate|role|years|\bdo you do\b|responsib/, 'I\'ve been an Associate QA-DevOps Engineer at Cogitate Technology Solutions, Navi Mumbai, since July 2025. I look after the pipelines that build, test and send out new versions, and I support the apps on AWS.', [site('See my work', 'work')]],
  [/what is devops|devops mean|\bdevops\b/, 'DevOps is the work of getting new software out quickly and safely, then keeping it running. The crane at the top of this page shows the idea.', [site('Work the crane', 'top')]],
  [/\bsre\b|reliab/, 'SRE stands for site reliability engineering: keeping software running, and finding out why when it stops.', [site('Try three real problems', 'fix')]],
  [/who|about|yourself|aman|introduc/, 'I\'m Aman Maner, a DevOps engineer in Pune and Navi Mumbai. I get new software out safely, and back again if it breaks.', [site('See my work', 'work'), code1('CloudMart')]],
  [/^(hi|hello|hey|namaste|good (morning|evening|afternoon))\b/, 'Hello. Ask me about my work, projects, skills or education.', []],
  [/thank/, 'You\'re welcome.', []]
];
const alias = { Kubernetes: 'kubernetes|k8s', PostgreSQL: 'postgres\\w*', MongoDB: 'mongo\\w*', 'GitHub Actions': 'github actions?', AWS: 'aws|amazon' };
const known = Object.assign({}, ...skills.map(s => s[2]), { Kubernetes: 'Runs an app\'s containers across several computers and restarts any that stop' }), rx = n => new RegExp(`\\b(${alias[n] || n.toLowerCase()})\\b`);
const names = { CloudMart: /cloud ?mart/, 'Notes app': /notes? app|django/, 'Expense tracker': /expense|spring/, 'CI/CD pipeline': /jenkins pipeline/, Incident: /incident (management|platform)/, CVE: /\bcves?\b/, NoteDeck: /note ?deck/, Human: /human|people count/, Camouflage: /camouflage/ };
const usedIn = n => Object.keys(P3).filter(k => (n === 'Kubernetes' ? /\beks\b/ : rx(n)).test((pr(k).tools || made[k]).toLowerCase()));
const words = h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll(document.documentElement.dataset.mode === 'tech' ? '.p' : '.t').forEach(x => x.remove()); return d.textContent; };
const reply = raw => {
  const s = raw.toLowerCase().trim(), hit = talk.find(t => t[0].test(s)), first = hit && talk.indexOf(hit) < 2 ? hit : 0;
  if (first) return first.slice(1);
  const k = Object.keys(names).find(x => names[x].test(s)); if (k) return [`${pr(k).n}: ${words(pr(k).d)}`, [code1(k)]];
  const t = Object.keys(known).filter(n => rx(n).test(s)).slice(0, 3);
  if (t.length) { const at = [...new Set(t.flatMap(usedIn))].slice(0, 3); return [t.map(n => `${n}: ${tools[n] ? tools[n][document.documentElement.dataset.mode === 'tech' ? 1 : 0] : known[n] + '.'}`).join(' ') + (at.length ? ` You can see it in ${at.length > 1 ? 'these projects' : 'this project'}.` : ''), at.length ? at.map(code1) : [site('See my skills', 'skills')]]; }
  const g = [/ci\/?cd|pipeline/, /container/, /secur|devsecops/, /cloud/, /infrastructure|\biac\b/, /script|server/, /database|\bsql\b/, /monitor|observab/].findIndex(r => r.test(s));
  if (g > -1 && (!hit || /skill|experience|devops mean|built/.test(hit[0].source))) return [`${skills[g][1]}: ${Object.keys(skills[g][2]).join(', ')}. Ask me about any of them.`, [site('See my skills', 'skills')]];
  return hit ? hit.slice(1) : ['I don\'t have an answer to that here. Try asking about my work, projects, skills or education, or send me an email.', [mailMe]];
};
const line = (t, c) => { const p = document.createElement('p'); p.className = c; p.textContent = t; $('al').append(p); return p; };
const go = list => { if (!list.length) return; const d = document.createElement('div'); d.className = 'go'; list.forEach(([t, to]) => { const b = document.createElement(typeof to === 'string' ? 'a' : 'button'); b.textContent = t; if (typeof to === 'string') { b.href = to; b.target = '_blank'; b.rel = 'noopener'; } else { b.type = 'button'; b.onclick = to; } d.append(b); }); $('al').append(d); };
const askMe = t => { const q = line(t, 'q'), [a, l] = reply(t); line(a, 'a'); go(l); $('al').scrollTop = q.offsetTop - $('al').offsetTop - 12; };
const openAsk = () => { $('ask').hidden = false; $('askb').setAttribute('aria-expanded', true); if (!$('al').children.length) { line('What would you like to know? Pick a question or type your own.', 'a'); go(['What do you do at work?', 'Have you used Kubernetes?', 'What broke, and how did you fix it?', 'Are you looking for a new role?'].map(t => [t, () => { askMe(t); $('aq').focus({ preventScroll: true }); }])); } $('aq').focus({ preventScroll: true }); };
const shutAsk = () => { $('ask').hidden = true; $('askb').setAttribute('aria-expanded', false); $('askb').focus({ preventScroll: true }); };
$('askb').onclick = openAsk; $('askx').onclick = shutAsk;
$('ask').onkeydown = e => { if (e.key === 'Escape') shutAsk(); };
$('af').onsubmit = e => { e.preventDefault(); const t = $('aq').value.trim(); if (t) askMe(t); $('aq').value = ''; $('aq').focus({ preventScroll: true }); };
A.start(); follow();

/* ---- Menu that stays in reach once the first screen has gone ---- */
const dock = $('dock'), secs = [...dock.querySelectorAll('nav a')].map(a => [a, document.querySelector(a.hash)]);
const where = () => { const on = document.querySelector('.first').getBoundingClientRect().bottom < 60; dock.classList.toggle('on', on); dock.inert = !on; $('askb').classList.toggle('on', on); dock.classList.toggle('end', $('contact').getBoundingClientRect().top < innerHeight); let now = null; secs.forEach(([a, s]) => { if (s.getBoundingClientRect().top < innerHeight * .4) now = a; }); if (scrollY + innerHeight > document.documentElement.scrollHeight - 80) now = secs.at(-1)[0]; secs.forEach(([a]) => a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
addEventListener('scroll', where, { passive: true }); where();

/* ---- No star sits behind words: hide the ones that would ---- */
const clearSky = () => {
  const boxes = [...document.querySelectorAll('header .name,header nav a,header .sw,h1,.who,.times button')].flatMap(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; });
  document.querySelectorAll('#port .nt circle').forEach(c => { const s = c.getBoundingClientRect(); c.style.display = ''; const q = s.width ? s : c.getBoundingClientRect(); c.style.display = boxes.some(b => q.right > b.left - 8 && q.left < b.right + 8 && q.bottom > b.top - 4 && q.top < b.bottom + 4) ? 'none' : ''; });
};
clearSky(); document.fonts.ready.then(clearSky); addEventListener('resize', clearSky); document.addEventListener('click', e => { if (e.target.closest('[data-set]')) clearSky(); });
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
