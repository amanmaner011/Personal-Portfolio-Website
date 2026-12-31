{
const $ = id => document.getElementById(id);
const gh = 'https://github.com/amanmaner011/';

/* ---- Content: edit these lists to update the site ---- */
const featured = [
  { name: 'CloudMart', repo: 'cloudmart-devops',
    what: 'An online shop built to practise the whole DevOps path: a React frontend, a Flask API and PostgreSQL, set up to run on AWS EKS.',
    detail: 'Terraform modules cover the VPC, EKS, RDS and ECR for separate dev and prod environments. GitHub Actions lints, tests, builds and scans with Trivy and Bandit, then deploys with Helm. Prometheus and Grafana handle metrics and alerts.',
    path: ['GitHub Actions', 'Trivy and Bandit', 'ECR', 'Helm', 'EKS', 'Prometheus'] },
  { name: 'Django notes app on EC2', repo: 'Docker-Project---Django-Notes-App',
    what: 'An existing notes app that I containerised and deployed on an EC2 instance with Docker Compose.',
    detail: 'Builds kept failing with "no space left on device". I traced it to old image layers and build cache filling the 8 GB root volume, and fixed it with Docker pruning. The README records the setup, a diagram and each problem I solved.',
    path: ['Browser', 'Nginx', 'Gunicorn', 'Django', 'MySQL'] },
  { name: 'Expense tracker on EC2', repo: 'Docker-MultiStage-Expense-Tracker',
    what: 'A Spring Boot and MySQL app, packaged with a multi-stage Docker build and run with Docker Compose.',
    detail: 'The final image carries only the Java runtime and the app, not the compiler or source. The app waits for MySQL to pass its health check before starting, a gap I had noted in the notes app project.',
    path: ['Maven build', 'JRE image', 'Compose', 'Spring Boot', 'MySQL'] }
];
const others = [
  ['Incident management platform', 'A full-stack take-home project with FastAPI, React, PostgreSQL/TimescaleDB, MongoDB and Redis. An asyncio queue applies backpressure when alerts arrive too fast.'],
  ['CI/CD pipeline with Jenkins', 'A GitHub webhook starts each run, and deployment and rollback are scripted in Bash and Python. Manual deployment effort fell by about 30%.'],
  ['CVE management API', 'A Flask REST API to add, look up, update and delete known security vulnerabilities.', 'CVE_Management_API'],
  ['NoteDeck', 'In progress. A FastAPI backend that reads plain-text expense notes and sorts each line into a category, with tests.', 'NoteDeck'],
  ['Human detection and tracking', 'Finds, follows and counts people in live video, using YOLOv8 and OpenCV.', 'Robust-Human-Detection-Tracking-Counting'],
  ['Camouflage detection', 'Uses YOLOv8 segmentation to pick out and track people in video footage.', 'Camouflage-Detection']
];
const skills = {
  'Cloud': 'AWS: EC2, S3, IAM, VPC, RDS, CloudWatch',
  'Containers': 'Docker, Kubernetes (EKS), Helm, Nginx',
  'CI/CD': 'Jenkins, GitHub Actions, Git, GitHub',
  'Infrastructure as code': 'Terraform, Ansible',
  'Monitoring': 'CloudWatch, Prometheus, Grafana',
  'Linux and scripting': 'Bash, Python, log review, troubleshooting',
  'Databases': 'PostgreSQL, MySQL, MongoDB, Redis'
};
const link = (repo, name) => repo ? `<a href="${gh}${repo}" aria-label="${name} code on GitHub">View the code</a>` : '';
$('featured').innerHTML = featured.map(p => `<article class="project"><div><h3>${p.name}</h3>${link(p.repo, p.name)}</div><div><p>${p.what}</p><p>${p.detail}</p></div><ul class="path" aria-label="How it fits together">${p.path.map(s => `<li>${s}</li>`).join('')}</ul></article>`).join('');
$('others').innerHTML = others.map(([n, d, r]) => `<li><h4>${n}</h4><p>${d}</p>${link(r, n)}</li>`).join('');
$('skillset').innerHTML = Object.entries(skills).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

/* ---- The port ---- */
const W = 120, H = 50;
const box = (x, y, c, t = '', ink = '#fff') => `<g transform="translate(${x} ${y})"><path d="M0 0h${W}v${H}H0z" fill="${c}"/><path d="${[...Array(11)].map((_, i) => `M${10 + i * 10} 5v40`).join('')}" stroke="#000" stroke-opacity=".12" stroke-width="3"/><path d="M0 0h${W}v4H0z" fill="#fff" opacity=".3"/><path d="M0 42h${W}v8H0z" opacity=".18"/><text x="60" y="33" fill="${ink}">${t}</text></g>`;
const R = '#d93f27', S = '#14596a', B = '#2a6f97', C = '#fff4dc', D = '#10272c';
const stack = [[680,300,B,'Linux'],[800,300,S,'Docker'],[920,300,R,'AWS'],[1040,300,C,'Python',D],
  [680,250,C,'Git',D],[920,250,S,'Terraform'],[1040,250,B,'Helm'],[920,200,C,'Jenkins',D],[1040,200,R,'Grafana']];
$('port').innerHTML = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4b63f"/><stop offset="1" stop-color="#fbd98a"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c7f8a"/><stop offset="1" stop-color="#0d3f49"/></linearGradient></defs>
<path d="M0 0h1400v500H0z" fill="url(#sky)"/><circle cx="800" cy="185" r="125" fill="#fff0c2"/>
<path d="M0 340Q120 250 250 290T480 270Q620 230 760 300T1050 270Q1200 220 1400 300V420H0z" fill="#eda44a"/>
<path d="M0 370Q160 310 330 345T700 335T1080 340T1400 330V420H0z" fill="#cf8344"/>
<path d="M0 385h1400v115H0z" fill="url(#sea)"/>
<path d="M660 397h120M1290 402h90M1230 418h60" stroke="#9fd0cd" stroke-width="3" opacity=".6"/>
${stack.map(b => box(...b)).join('')}
<path d="M1180 170h90v180h-90z" fill="${C}"/><path d="M1240 170h30v180h-30z" fill="#d9c49a"/><path d="M1168 158h114v14h-114z" fill="${D}"/><path d="M1190 188h70v16h-70zM1190 222h70v10h-70zM1190 250h70v10h-70z" fill="${S}"/><path d="M1210 110h34v48h-34z" fill="${R}"/><path d="M1210 122h34v10h-34z" fill="${C}"/>
<path d="M642 350H1330L1296 452H684z" fill="${D}"/><path d="M642 350H1330L1326 362H646z" fill="#fff" opacity=".22"/><path d="M669 420H1307L1296 452H684z" fill="${R}"/>
<path d="M600 440q50 -12 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V500H600z" fill="#125663"/><path d="M690 470h130M960 480h190" stroke="#9fd0cd" stroke-width="3" opacity=".5"/>
<path d="M0 400h640v100H0z" fill="#7d6a55"/><path d="M0 400h640v12H0z" fill="#d8c19a"/><path d="M600 412h40v88h-40z" opacity=".25"/>
${box(60,350,S,'Ansible')}${box(180,350,R,'MySQL')}${box(120,300,C,'Nginx',D)}${box(300,350,B,'Redis')}
<path d="M438 400V104M612 400V104" stroke="#8f2313" stroke-width="20"/><path d="M434 400V104M608 400V104" stroke="${R}" stroke-width="11"/><path d="M438 300h174M438 300L612 130" stroke="${R}" stroke-width="7"/>
<path d="M525 100V70L330 100M525 70L940 100" fill="none" stroke="${D}" stroke-width="4"/><path d="M516 100V66h18v34z" fill="${R}"/>
<path d="M320 96h640v20H320z" fill="${R}"/><path d="M320 110h640v6H320z" fill="#8f2313"/><path d="M340 80h84v36h-84z" fill="${D}"/><path d="M424 392h28v12h-28zM598 392h28v12h-28z" fill="${D}"/>
<g id="load"><path d="M-28 112h56v14h-56z" fill="${D}"/><path id="cable" stroke="${D}" stroke-width="3"/><g id="cargo"><path d="M-46 -12h92v12h-92z" fill="${D}"/><g transform="translate(-60 0)">${box(0,0,R,'Release')}</g></g></g>`;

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
const steps = [...$('steps').children];
const mark = (i, c) => { steps[i].className = c; };
const say = t => { $('status').textContent = t; };
const QUAY = 525, SHIP = 860, UP = 142;
$('ship').onclick = async () => {
  const bad = $('bad').checked;
  $('ship').disabled = $('bad').disabled = true;
  steps.forEach((_, i) => mark(i, ''));
  if (pos.x !== QUAY) { say('Bringing the crane back to the quay.'); await move(pos.x, UP, 400); await move(QUAY, UP, 700); }
  const run = async (i, text, action) => { mark(i, 'on'); say(text); await action(); mark(i, 'ok'); };
  await run(0, 'Building the image.', () => move(QUAY, 350, 800));
  await run(1, 'Running the tests.', () => move(QUAY, UP, 900));
  await run(2, 'Scanning for vulnerabilities.', () => move(SHIP, UP, 1300));
  await run(3, 'Deploying to the cluster.', () => move(SHIP, 250, 800));
  mark(4, 'on'); say('Checking that the new version is healthy.'); await wait(900);
  if (bad) {
    mark(4, 'bad'); say('Health check failed. Rolling back.');
    await move(SHIP, UP, 700); await move(QUAY, UP, 1000); await move(QUAY, 350, 700);
    mark(3, ''); say('Rolled back. The old version is still running and the bad build is off the ship.');
  } else { mark(4, 'ok'); say('Healthy. The release is live.'); }
  $('ship').disabled = $('bad').disabled = false;
};
}
