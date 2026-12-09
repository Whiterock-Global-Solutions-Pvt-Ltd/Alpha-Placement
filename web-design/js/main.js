// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
}));

// Destination tabs
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');
function showTab(id) {
  tabs.forEach(t => {
    const on = t.dataset.tab === id;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on);
  });
  panels.forEach(p => {
    const on = p.id === id;
    p.classList.toggle('active', on);
    p.hidden = !on;
  });
}
tabs.forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));

// Links to #germany / #ireland / #netherlands open the right tab and scroll to the section
document.querySelectorAll('a[href="#germany"], a[href="#ireland"], a[href="#netherlands"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    showTab(a.getAttribute('href').slice(1));
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
  });
});

// Contact form (front-end only: connect to a backend or form service later)
const form = document.querySelector('.contact-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.querySelector('.form-note').textContent = 'Thank you! We will contact you shortly.';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();

/* =====================================================================
   JOB LISTINGS
   Edit this list to add, change or remove jobs. These are EXAMPLES:
   replace them with verified vacancies before publishing.
   ===================================================================== */
const JOBS = [
  {
    title: 'Registered Nurse',
    country: 'Germany', location: 'Bavaria, Germany', sector: 'Healthcare',
    route: 'Skilled Worker Visa', contract: 'Permanent',
    salary: '€42,000 – €58,000 per year',
    desc: 'Hospitals and care providers in Bavaria are recruiting qualified nurses. Your nursing qualification must be recognised in Germany before you can work as a registered nurse.',
    points: ['Nursing degree or diploma and recognition (Anerkennung)', 'German B1–B2 language level']
  },
  {
    title: 'Mechanical Engineer',
    country: 'Germany', location: 'North Rhine-Westphalia, Germany', sector: 'Engineering',
    route: 'EU Blue Card', contract: 'Permanent',
    salary: '€55,000 – €79,000 per year',
    desc: 'Industrial and manufacturing employers need engineers for design, maintenance and production roles. A recognised degree and a qualifying salary are required for the Blue Card.',
    points: ['Recognised engineering degree', 'English B2 or German B1+ depending on the employer']
  },
  {
    title: 'Electrician',
    country: 'Germany', location: 'Baden-Württemberg, Germany', sector: 'Skilled Trades',
    route: 'Skilled Worker Visa', contract: 'Permanent',
    salary: '€38,000 – €52,000 per year',
    desc: 'Construction and industrial firms are looking for qualified electricians. Your vocational training must be comparable to German training (recognition via IHK/HWK).',
    points: ['2+ year vocational qualification', 'German B1 language level']
  },
  {
    title: 'Software Developer',
    country: 'Ireland', location: 'Dublin, Ireland', sector: 'IT & Software',
    route: 'Critical Skills Permit', contract: 'Permanent',
    salary: 'From €40,904 per year',
    desc: 'Software development is on Ireland\'s Critical Skills list. A relevant degree and a job offer at or above the permit salary threshold are required.',
    points: ['Relevant degree and 2+ years\' experience', 'Path to Stamp 4 after 21 months']
  },
  {
    title: 'Chef de Partie',
    country: 'Ireland', location: 'Cork, Ireland', sector: 'Hospitality',
    route: 'General Employment Permit', contract: 'Permanent',
    salary: 'From €36,605 per year',
    desc: 'Hotels and restaurants in the south-west recruit experienced chefs. Chef de partie roles need at least 2 years\' relevant experience and are subject to quotas.',
    points: ['2+ years\' experience as a chef', 'Quota availability checked on application day']
  },
  {
    title: 'Truck Driver (CE)',
    country: 'Netherlands', location: 'Zeeland, Netherlands', sector: 'Logistics',
    route: 'Single Permit (GVVA)', contract: 'Fixed term',
    salary: 'Per Dutch collective agreement',
    desc: 'Logistics companies in Zeeland need professional drivers. Licence category, Code 95 and safety requirements are checked before any offer.',
    points: ['Valid CE licence and Code 95', 'Basic English; Dutch is an advantage']
  },
  {
    title: 'Industrial Maintenance Technician',
    country: 'Netherlands', location: 'Eindhoven, Netherlands', sector: 'Engineering',
    route: 'Highly Skilled Migrant', contract: 'Permanent',
    salary: 'Market rate (IND threshold applies)',
    desc: 'High-tech manufacturers in Zuidoost-Brabant are hiring technicians for automation and maintenance. The employer must be an IND-recognised sponsor.',
    points: ['Technical degree or diploma with experience', 'English B2']
  }
];

const jobList = document.getElementById('job-list');
const jobCount = document.getElementById('job-count');
const jobSort = document.getElementById('job-sort');
const saved = new Set(JSON.parse(localStorage.getItem('ap-saved-jobs') || '[]'));
const FILTERS = ['country', 'sector', 'route'];
const PAGE_SIZE = 4;   // jobs shown before "Show all"
let showAll = false;

// Build filter checkboxes from the data
FILTERS.forEach(key => {
  const box = document.querySelector(`.filter-opts[data-filter="${key}"]`);
  const values = [...new Set(JOBS.map(j => j[key]))].sort();
  box.innerHTML = values.map(v => `
    <label><input type="checkbox" value="${v}"> ${v}
      <span class="cnt">${JOBS.filter(j => j[key] === v).length}</span></label>`).join('');
});

function selected(key) {
  return [...document.querySelectorAll(`.filter-opts[data-filter="${key}"] input:checked`)].map(i => i.value);
}

function renderJobs() {
  let list = JOBS.filter(job => FILTERS.every(key => {
    const sel = selected(key);
    return sel.length === 0 || sel.includes(job[key]);
  }));
  if (jobSort.value === 'country') list = [...list].sort((a, b) => a.country.localeCompare(b.country));
  if (jobSort.value === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));

  jobCount.textContent = list.length;
  if (!list.length) {
    jobList.innerHTML = '<div class="no-jobs">No opportunities match these filters. Try removing one, or <a href="#contact">ask us directly</a>.</div>';
    return;
  }
  const total = list.length;
  if (!showAll) list = list.slice(0, PAGE_SIZE);
  jobList.innerHTML = list.map(job => {
    const id = job.title + '|' + job.location;
    const isSaved = saved.has(id);
    return `
    <article class="job-card">
      <span class="job-badge">Example</span>
      <h3>${job.title}</h3>
      <div class="job-meta">
        <span><svg class="ic"><use href="#i-pin"/></svg>${job.location}</span>
        <span><svg class="ic"><use href="#i-clock"/></svg>${job.contract}</span>
        <span><svg class="ic"><use href="#i-money"/></svg>${job.salary}</span>
        <span><svg class="ic"><use href="#i-visa"/></svg>${job.route}</span>
      </div>
      <p>${job.desc}</p>
      <ul>${job.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <div class="job-actions">
        <button type="button" class="pill-btn pill-dark ${isSaved ? 'saved' : ''}" data-save="${id}" aria-pressed="${isSaved}">
          <svg class="ic"><use href="#i-heart"/></svg>${isSaved ? 'Saved' : 'Save Job'}</button>
        <button type="button" class="pill-btn pill-blue" data-enquire="${job.title} (${job.location})">
          Enquire Now <svg class="ic"><use href="#i-arrow"/></svg></button>
      </div>
    </article>`;
  }).join('') + (total > list.length
    ? `<button type="button" class="pill-btn show-more" data-more>Show all ${total} opportunities</button>` : '');
}

document.querySelectorAll('.filter-opts').forEach(b => b.addEventListener('change', renderJobs));

jobSort.addEventListener('change', renderJobs);
document.getElementById('filter-reset').addEventListener('click', () => {
  document.querySelectorAll('.filter-opts input').forEach(i => (i.checked = false));
  jobSort.value = 'relevance';
  renderJobs();
});

jobList.addEventListener('click', e => {
  const save = e.target.closest('[data-save]');
  const enquire = e.target.closest('[data-enquire]');
  if (e.target.closest('[data-more]')) { showAll = true; renderJobs(); return; }
  if (save) {
    const id = save.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    localStorage.setItem('ap-saved-jobs', JSON.stringify([...saved]));
    renderJobs();
  }
  if (enquire) {
    form.querySelector('[name="interest"]').value = 'Skilled worker visa';
    form.querySelector('[name="message"]').value = `I am interested in: ${enquire.dataset.enquire}`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  }
});
renderJobs();

/* ===== Insights carousel ===== */
const track = document.getElementById('car-track');
const dotsBox = document.getElementById('car-dots');
const prevBtn = document.querySelector('.car-prev');
const nextBtn = document.querySelector('.car-next');

function perView() {
  const card = track.querySelector('.insight');
  return Math.max(1, Math.round(track.clientWidth / (card.offsetWidth + 20)));
}
function pageCount() { return Math.max(1, track.children.length - perView() + 1); }
function currentIndex() {
  const step = track.querySelector('.insight').offsetWidth + parseFloat(getComputedStyle(track).columnGap);
  return Math.round(track.scrollLeft / step);
}
function goTo(i) {
  const card = track.children[Math.max(0, Math.min(i, pageCount() - 1))];
  track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
}
function buildDots() {
  dotsBox.innerHTML = '';
  for (let i = 0; i < pageCount(); i++) {
    const d = document.createElement('button');
    d.setAttribute('aria-label', `Go to slide ${i + 1}`);
    d.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(d);
  }
  updateCarousel();
}
function updateCarousel() {
  const i = currentIndex();
  [...dotsBox.children].forEach((d, n) => d.classList.toggle('active', n === i));
  prevBtn.disabled = i <= 0;
  nextBtn.disabled = i >= pageCount() - 1;
}
prevBtn.addEventListener('click', () => goTo(currentIndex() - 1));
nextBtn.addEventListener('click', () => goTo(currentIndex() + 1));
track.addEventListener('scroll', () => requestAnimationFrame(updateCarousel));
window.addEventListener('resize', buildDots);
buildDots();
