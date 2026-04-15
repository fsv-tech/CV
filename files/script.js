// =============================================
// DATA
// =============================================
let experiences = [
  {
    id: 1,
    title: "Marketing Coordinator – Consultant",
    company: "QFBA Northumbria University",
    dates: "May 2025 – Aug 2025",
    bullets: [
      "Played a key role in planning and executing major events, including the 2025 Counselors Event and Lam El Shamel, aligning each initiative with strategic marketing goals and audience engagement.",
      "Led logistics and coordination for high-profile events such as the Career Village Fair and the 2025 Graduation Ceremony, managing vendors, venues, and on-site operations.",
      "Developed all website content for the university's main site, ensuring alignment with branding, SEO best practices, and user experience standards.",
      "Collaborated with the marketing team to implement integrated promotional campaigns, leveraging social media, email marketing, and web updates to drive awareness and attendance."
    ]
  },
  {
    id: 2,
    title: "Business Development Executive – Consultant",
    company: "Mannai Engineering Group",
    dates: "Dec 2024 – Feb 2025",
    bullets: [
      "Led and managed multiple projects from start to final delivery.",
      "Developed project proposals and feasibility studies and ensured client acquisition.",
      "Built and maintained strong client relationships.",
      "Conducted market research and competitor analysis."
    ]
  },
  {
    id: 3,
    title: "Sales & Marketing Executive",
    company: "PCDA Group",
    dates: "Mar 2022 – Jan 2024",
    bullets: [
      "Spearheaded sales & marketing strategies across key accounts.",
      "Developed and sustained long-lasting relations with customers.",
      "Prepared and delivered presentations and proposals to potential clients.",
      "Identified and engaged potential business clients through cold calling, networking, and referrals."
    ]
  },
  {
    id: 4,
    title: "IT Helpdesk – Intern",
    company: "DHL",
    dates: "Mar 2021 – Nov 2021",
    bullets: [
      "Assembled company computers & uploaded employee login credentials.",
      "Assigned to telephonic purchases & service control with Ooredoo.",
      "Provided IT support through ticketing system.",
      "Aligned internal customer service with solutions."
    ]
  }
];

let eventsList = [
  { id: 1, name: "QF My Career My Future", dates: "July 2025" },
  { id: 2, name: "NU Career Village Fair", dates: "June 2025" },
  { id: 3, name: "NU Counselors Event", dates: "May 2025" },
  { id: 4, name: "NU Lam El Shamel", dates: "May 2025" },
  { id: 5, name: "Misfits Youtuber Boxing Event", dates: "Nov 2024" },
  { id: 6, name: "AFC Asian Cup 2024 Fan Bus", dates: "Jan 2024 – Feb 2024" },
  { id: 7, name: "FIFA World Cup 2022 Opening & Closing Ceremonies", dates: "Nov 2021 – Dec 2022" }
];

let educations = [
  { id: 1, degree: "Bachelor of Business Administration, Digital Marketing", school: "University of Doha for Science & Technology", year: "2023" },
  { id: 2, degree: "Higher Diploma of IT/IS Hardware Networking", school: "College of the North Atlantic in Qatar", year: "2019" }
];

let certifications = [
  { id: 1, name: "Digital Marketing Associate Certificate", org: "Digital Marketing Institute", year: "2024" },
  { id: 2, name: "The Fundamentals of Digital Marketing", org: "Google LLC", year: "2020" }
];

let photoData = null;
let currentTheme = "#1a3a5c";
let currentLayout = "two-col";
let zoomLevel = 1.0;
let nextId = 100;

// Typography state
let currentFontDisplay = 'DM Serif Display';
let currentFontBody = 'DM Sans';
let currentNameSize = 32;
let currentBodySize = 9;

// Section style state
let currentBulletStyle = 'connected';
let currentBulletLine = true;
let currentSkillsLayout = 'pills';
let currentLangsLayout = 'bullets';
let currentEventsLayout = 'row';

// =============================================
// UTILITIES
// =============================================
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bulletsFromText(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  return val.split('\n').map(l => l.trim()).filter(l => l);
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `${r},${g},${b}`;
}

function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.background = isError ? '#dc2626' : '#1a2b3c';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// =============================================
// NAVIGATION
// =============================================
function switchTab(section, btn) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const panel = document.getElementById('panel-' + section);
  if (panel) panel.classList.add('active');

  // On mobile, open the editor panel
  if (window.innerWidth <= 960) {
    document.getElementById('editorPanel').classList.add('open');
  }
}

function toggleMobileEditor() {
  const panel = document.getElementById('editorPanel');
  panel.classList.toggle('open');
}

// =============================================
// EDITOR BUILDERS
// =============================================
function buildExpEditor() {
  const el = document.getElementById('expEditor');
  el.innerHTML = '';
  experiences.forEach((exp, i) => {
    const bulletsText = Array.isArray(exp.bullets) ? exp.bullets.join('\n') : exp.bullets;
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.id = exp.id;
    card.innerHTML = `
      <div class="item-card-head" onclick="toggleCard(this.parentElement)">
        <div>
          <div class="item-card-title">${esc(exp.title) || '<em style="opacity:.5">Untitled Position</em>'}</div>
          <div class="item-card-subtitle">${esc(exp.company)}${exp.dates ? ' · '+esc(exp.dates) : ''}</div>
        </div>
        <div class="item-card-actions">
          <button class="item-toggle-btn" tabindex="-1">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button class="item-delete-btn" onclick="removeItem('exp',${i});event.stopPropagation()" title="Delete">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </div>
      <div class="item-card-body">
        <div class="form-group"><label>Job Title</label>
          <input value="${esc(exp.title)}" oninput="experiences[${i}].title=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Company</label>
          <input value="${esc(exp.company)}" oninput="experiences[${i}].company=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Dates</label>
          <input value="${esc(exp.dates)}" oninput="experiences[${i}].dates=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Bullet Points <span class="label-hint">one per line</span></label>
          <textarea rows="4" oninput="experiences[${i}].bullets=bulletsFromText(this.value); renderCV()">${esc(bulletsText)}</textarea>
        </div>
      </div>`;
    el.appendChild(card);
  });
}

function buildEventsEditor() {
  const el = document.getElementById('eventsEditor');
  el.innerHTML = '';
  eventsList.forEach((ev, i) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-card-head" onclick="toggleCard(this.parentElement)">
        <div>
          <div class="item-card-title">${esc(ev.name) || '<em style="opacity:.5">Untitled Event</em>'}</div>
          <div class="item-card-subtitle">${esc(ev.dates)}</div>
        </div>
        <div class="item-card-actions">
          <button class="item-toggle-btn" tabindex="-1">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button class="item-delete-btn" onclick="removeItem('event',${i});event.stopPropagation()" title="Delete">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </div>
      <div class="item-card-body">
        <div class="form-group"><label>Event Name</label>
          <input value="${esc(ev.name)}" oninput="eventsList[${i}].name=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Date</label>
          <input value="${esc(ev.dates)}" oninput="eventsList[${i}].dates=this.value; refreshCardHead(this); renderCV()">
        </div>
      </div>`;
    el.appendChild(card);
  });
}

function buildEduEditor() {
  const el = document.getElementById('eduEditor');
  el.innerHTML = '';
  educations.forEach((edu, i) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-card-head" onclick="toggleCard(this.parentElement)">
        <div>
          <div class="item-card-title">${esc(edu.degree) || '<em style="opacity:.5">Untitled Degree</em>'}</div>
          <div class="item-card-subtitle">${esc(edu.school)}${edu.year ? ' · '+esc(edu.year) : ''}</div>
        </div>
        <div class="item-card-actions">
          <button class="item-toggle-btn" tabindex="-1">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button class="item-delete-btn" onclick="removeItem('edu',${i});event.stopPropagation()" title="Delete">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </div>
      <div class="item-card-body">
        <div class="form-group"><label>Degree / Qualification</label>
          <input value="${esc(edu.degree)}" oninput="educations[${i}].degree=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Institution</label>
          <input value="${esc(edu.school)}" oninput="educations[${i}].school=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Year</label>
          <input value="${esc(edu.year)}" oninput="educations[${i}].year=this.value; renderCV()">
        </div>
      </div>`;
    el.appendChild(card);
  });
}

function buildCertEditor() {
  const el = document.getElementById('certEditor');
  el.innerHTML = '';
  certifications.forEach((cert, i) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-card-head" onclick="toggleCard(this.parentElement)">
        <div>
          <div class="item-card-title">${esc(cert.name) || '<em style="opacity:.5">Untitled Cert</em>'}</div>
          <div class="item-card-subtitle">${esc(cert.org)}${cert.year ? ' · '+esc(cert.year) : ''}</div>
        </div>
        <div class="item-card-actions">
          <button class="item-toggle-btn" tabindex="-1">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button class="item-delete-btn" onclick="removeItem('cert',${i});event.stopPropagation()" title="Delete">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </div>
      <div class="item-card-body">
        <div class="form-group"><label>Certificate Name</label>
          <input value="${esc(cert.name)}" oninput="certifications[${i}].name=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Issuing Organisation</label>
          <input value="${esc(cert.org)}" oninput="certifications[${i}].org=this.value; refreshCardHead(this); renderCV()">
        </div>
        <div class="form-group"><label>Year</label>
          <input value="${esc(cert.year)}" oninput="certifications[${i}].year=this.value; renderCV()">
        </div>
      </div>`;
    el.appendChild(card);
  });
}

function buildAllEditors() {
  buildExpEditor();
  buildEventsEditor();
  buildEduEditor();
  buildCertEditor();
}

function toggleCard(card) {
  card.classList.toggle('expanded');
}

function refreshCardHead(input) {
  const card = input.closest('.item-card');
  if (!card) return;
  const titleEl = card.querySelector('.item-card-title');
  const subtitleEl = card.querySelector('.item-card-subtitle');
  const inputs = card.querySelectorAll('.item-card-body input');
  if (titleEl && inputs[0]) titleEl.textContent = inputs[0].value || '';
  if (subtitleEl && inputs[1] && inputs[2]) {
    subtitleEl.textContent = (inputs[1].value || '') + (inputs[2].value ? ' · ' + inputs[2].value : '');
  }
}

// =============================================
// ITEM MANAGEMENT
// =============================================
function removeItem(type, i) {
  if (type === 'exp') experiences.splice(i, 1);
  else if (type === 'event') eventsList.splice(i, 1);
  else if (type === 'edu') educations.splice(i, 1);
  else if (type === 'cert') certifications.splice(i, 1);
  buildAllEditors();
  renderCV();
}

function addExp() {
  const card = { id: nextId++, title: '', company: '', dates: '', bullets: [] };
  experiences.push(card);
  buildExpEditor();
  renderCV();
  // auto-expand last
  const cards = document.querySelectorAll('#expEditor .item-card');
  if (cards.length) {
    const last = cards[cards.length - 1];
    last.classList.add('expanded');
    last.querySelector('input').focus();
  }
}

function addEvent() {
  eventsList.push({ id: nextId++, name: '', dates: '' });
  buildEventsEditor();
  renderCV();
  const cards = document.querySelectorAll('#eventsEditor .item-card');
  if (cards.length) {
    const last = cards[cards.length - 1];
    last.classList.add('expanded');
    last.querySelector('input').focus();
  }
}

function addEdu() {
  educations.push({ id: nextId++, degree: '', school: '', year: '' });
  buildEduEditor();
  renderCV();
  const cards = document.querySelectorAll('#eduEditor .item-card');
  if (cards.length) {
    const last = cards[cards.length - 1];
    last.classList.add('expanded');
    last.querySelector('input').focus();
  }
}

function addCert() {
  certifications.push({ id: nextId++, name: '', org: '', year: '' });
  buildCertEditor();
  renderCV();
  const cards = document.querySelectorAll('#certEditor .item-card');
  if (cards.length) {
    const last = cards[cards.length - 1];
    last.classList.add('expanded');
    last.querySelector('input').focus();
  }
}

// =============================================
// SKILLS PREVIEW
// =============================================
function updateSkillsPreview() {
  const raw = document.getElementById('skills').value;
  const chips = raw.split(',').map(s => s.trim()).filter(s => s);
  const preview = document.getElementById('skillsPreview');
  preview.innerHTML = chips.map(s => `<span class="skill-chip">${esc(s)}</span>`).join('');
}

// =============================================
// THEME & LAYOUT
// =============================================
function setTheme(color, el) {
  currentTheme = color;
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  if (el && el.classList.contains('color-swatch')) el.classList.add('active');
  document.getElementById('themeColor').value = color;
  document.documentElement.style.setProperty('--accent', color);
  document.documentElement.style.setProperty('--accent-rgb', hexToRgb(color));
  document.documentElement.style.setProperty('--accent-light', hexToRgba(color, 0.08));
  document.documentElement.style.setProperty('--accent-mid', hexToRgba(color, 0.2));
  renderCV();
}

function setLayout(layout, btn) {
  currentLayout = layout;
  document.querySelectorAll('.layout-opt').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderCV();
}

// =============================================
// ZOOM
// =============================================
const CV_W = 794;  // A4 width at 96dpi
const CV_H = 1123; // A4 height at 96dpi

function fitToPane() {
  const scroll = document.querySelector('.preview-scroll');
  if (!scroll) return;
  const padH = 56; // top+bottom padding in preview-scroll
  const padW = 48; // left+right padding in preview-scroll
  const availW = scroll.clientWidth  - padW;
  const availH = scroll.clientHeight - padH;
  const scaleW = availW / CV_W;
  const scaleH = availH / CV_H;
  zoomLevel = Math.min(scaleW, scaleH, 1.0); // never upscale beyond 100%
  applyZoom();
}

function adjustZoom(delta) {
  zoomLevel = Math.max(0.3, Math.min(1.5, zoomLevel + delta));
  applyZoom();
}

function resetZoom() {
  fitToPane();
}

function applyZoom() {
  const wrapper = document.getElementById('cvWrapper');
  if (!wrapper) return;
  wrapper.style.transform = `scale(${zoomLevel})`;
  // Shrink wrapper container so scroll area matches scaled size
  wrapper.style.width  = CV_W + 'px';
  wrapper.style.height = (CV_H * zoomLevel) + 'px';
  document.getElementById('zoomLabel').textContent = Math.round(zoomLevel * 100) + '%';
}

// Auto-fit on load and on resize
window.addEventListener('resize', () => fitToPane());

// =============================================
// CV RENDER
// =============================================
function renderCV() {
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const nationality = document.getElementById('nationality').value;
  const location = document.getElementById('location').value;
  const summary = document.getElementById('summary').value;
  const skillsRaw = document.getElementById('skills').value;
  const langsRaw = document.getElementById('languages').value;
  const theme = currentTheme;
  const themeLight = hexToRgba(theme, 0.08);
  const themeRgb = hexToRgb(theme);

  // Events section title
  const eventsSectionTitle = document.getElementById('eventsSectionTitle').value || 'Organised Events';

  // Section style state (read from controls)
  currentBulletStyle = document.getElementById('bulletStyle').value;
  currentBulletLine = document.getElementById('bulletLine').checked;
  currentSkillsLayout = document.getElementById('skillsLayout').value;
  currentLangsLayout = document.getElementById('langsLayout').value;
  currentEventsLayout = document.getElementById('eventsLayout').value;

  // Photo
  const photoHTML = photoData
    ? `<img src="${photoData}" alt="Profile photo">`
    : `<svg width="34" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`;

  // Experience
  const bulletClasses = ['cv-bullets', `style-${currentBulletStyle}`, !currentBulletLine ? 'no-line' : ''].filter(Boolean).join(' ');
  const expHTML = experiences.map(exp => {
    const bullets = Array.isArray(exp.bullets) ? exp.bullets : bulletsFromText(exp.bullets);
    return `<div class="cv-exp">
      <div class="cv-exp-dates">${esc(exp.dates)}</div>
      <div class="cv-exp-title">${esc(exp.title)}</div>
      <div class="cv-exp-company">${esc(exp.company)}</div>
      ${bullets.length ? `<ul class="${bulletClasses}">${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
    </div>`;
  }).join('');

  // Events - dynamic layout
  let eventsHTML = '';
  if (currentEventsLayout === 'bullets') {
    eventsHTML = `<ul class="cv-event-bullets">${eventsList.map(ev => `<li>${esc(ev.name)}${ev.dates ? ` <span style="font-weight:400;opacity:.6;font-size:8px">(${esc(ev.dates)})</span>` : ''}</li>`).join('')}</ul>`;
  } else if (currentEventsLayout === 'pills') {
    eventsHTML = `<div class="cv-event-pills">${eventsList.map(ev => `<span class="cv-skill-tag">${esc(ev.name)}</span>`).join('')}</div>`;
  } else {
    eventsHTML = eventsList.map(ev => `
    <div class="cv-event-row">
      <span class="cv-event-name">${esc(ev.name)}</span>
      <span class="cv-event-date">${esc(ev.dates)}</span>
    </div>`).join('');
  }

  // Education
  const eduHTML = educations.map(edu => `
    <div class="cv-edu">
      <div class="cv-edu-year">${esc(edu.year)}</div>
      <div class="cv-edu-degree">${esc(edu.degree)}</div>
      <div class="cv-edu-school">${esc(edu.school)}</div>
    </div>`).join('');

  // Certs
  const certHTML = certifications.map(cert => `
    <div class="cv-cert">
      <div class="cv-cert-year">${esc(cert.year)}</div>
      <div class="cv-cert-name">${esc(cert.name)}</div>
      <div class="cv-cert-org">${esc(cert.org)}</div>
    </div>`).join('');

  // Skills - dynamic layout
  const skillList = skillsRaw.split(',').map(s => s.trim()).filter(s => s);
  let skillsHTML = '';
  if (currentSkillsLayout === 'pills') {
    skillsHTML = `<div class="cv-skill-grid">${skillList.map(s => `<span class="cv-skill-tag">${esc(s)}</span>`).join('')}</div>`;
  } else if (currentSkillsLayout === 'comma') {
    skillsHTML = `<div class="cv-skill-comma">${skillList.map(esc).join(', ')}</div>`;
  } else {
    const cols = currentSkillsLayout === 'bullets-2' ? 'cols-2' : currentSkillsLayout === 'bullets-3' ? 'cols-3' : '';
    skillsHTML = `<ul class="cv-skill-grid-bullets ${cols}">${skillList.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
  }

  // Languages - dynamic layout
  const langList = langsRaw.split(',').map(l => l.trim()).filter(l => l);
  let langsHTML = '';
  if (currentLangsLayout === 'pills') {
    langsHTML = `<div class="cv-lang-pills">${langList.map(l => `<span class="cv-skill-tag">${esc(l)}</span>`).join('')}</div>`;
  } else if (currentLangsLayout === 'comma') {
    langsHTML = `<div class="cv-lang-comma">${langList.map(esc).join(', ')}</div>`;
  } else {
    langsHTML = `<ul class="cv-lang-list">${langList.map(l => `<li class="cv-lang-item">${esc(l)}</li>`).join('')}</ul>`;
  }

  const bodyClass = currentLayout === 'one-col' ? 'cv-body one-col' : 'cv-body';

  const rightColHTML = `
    <div class="cv-sec">
      <div class="cv-sec-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
      <span class="cv-sec-title">${esc(eventsSectionTitle)}</span>
    </div>
    ${eventsHTML}

    <div class="cv-sec">
      <div class="cv-sec-icon"><svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
      <span class="cv-sec-title">Education</span>
    </div>
    ${eduHTML}

    ${certHTML ? `
    <div class="cv-sec">
      <div class="cv-sec-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg></div>
      <span class="cv-sec-title">Certifications</span>
    </div>
    ${certHTML}` : ''}

    <div class="cv-sec">
      <div class="cv-sec-icon"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
      <span class="cv-sec-title">Expertise & Languages</span>
    </div>
    ${skillsHTML}
    <div style="margin-top:10px">${langsHTML}</div>`;

  document.getElementById('cvRoot').innerHTML = `
    <style>
      #cvRoot {
        --accent: ${theme};
        --accent-light: ${themeLight};
        --accent-rgb: ${themeRgb};
        --cv-font-display: '${currentFontDisplay}', Georgia, serif;
        --cv-font-body: '${currentFontBody}', system-ui, sans-serif;
        --cv-name-size: ${currentNameSize}px;
        --cv-body-size: ${currentBodySize}px;
      }
    </style>

    <div class="cv-header">
      <div class="cv-name">${esc(name)}</div>
      <div class="cv-contact-row">
        <div class="cv-contact-item">
          <div class="cv-contact-icon"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg></div>
          ${esc(email)}
        </div>
        <div class="cv-contact-item">
          <div class="cv-contact-icon"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.39 19a19.45 19.45 0 0 1-5-5 19.79 19.79 0 0 1-2.89-8.37A2 2 0 0 1 5.46 3.59h3a2 2 0 0 1 2 1.72c.128 1.005.36 1.994.7 2.81a2 2 0 0 1-.45 2.11L9.91 11a16 16 0 0 0 5 5l.81-.81a2 2 0 0 1 2.11-.45c.817.34 1.806.572 2.81.7A2 2 0 0 1 22 17.3z"/></svg></div>
          ${esc(phone)}
        </div>
        ${nationality ? `<div class="cv-contact-item">
          <div class="cv-contact-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
          ${esc(nationality)}
        </div>` : ''}
        ${location ? `<div class="cv-contact-item">
          <div class="cv-contact-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
          ${esc(location)}
        </div>` : ''}
      </div>
    </div>

    <div class="cv-overview-wrap">
      <div class="cv-overview-card">
        <div class="cv-photo-col">
          <div class="cv-photo-frame">${photoHTML}</div>
        </div>
        <div class="cv-overview-text">
          <div class="cv-overview-label">Profile Overview</div>
          <div class="cv-overview-body">${esc(summary)}</div>
        </div>
      </div>
    </div>

    <div class="${bodyClass}">
      <div class="cv-col-left">
        <div class="cv-sec">
          <div class="cv-sec-icon"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div>
          <span class="cv-sec-title">Professional Experience</span>
        </div>
        ${expHTML}
        ${currentLayout === 'one-col' ? rightColHTML : ''}
      </div>
      ${currentLayout !== 'one-col' ? `<div class="cv-col-right">${rightColHTML}</div>` : ''}
    </div>
  `;
}

// =============================================
// EXPORT: SELF-CONTAINED HTML
// =============================================
function buildExportHTML() {
  const cvRootHTML = document.getElementById('cvRoot').innerHTML;
  const name = document.getElementById('fullName').value;
  const theme = currentTheme;
  const themeLight = hexToRgba(theme, 0.08);
  const themeRgb = hexToRgb(theme);

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(currentFontDisplay)}:wght@400;700&family=${encodeURIComponent(currentFontBody)}:wght@300;400;500;600;700&display=swap');
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    :root { --accent:${theme}; --accent-light:${themeLight}; --accent-rgb:${themeRgb}; }
    body { font-family:'${currentFontBody}',system-ui,sans-serif; background:#f0f2f5; display:flex; justify-content:center; padding:30px 20px 60px; color:#1a2b3c; }
    .cv-wrap { width:794px; height:1123px; overflow:hidden; background:white; box-shadow:0 8px 40px rgba(0,0,0,0.15); }
    #cvRoot { font-family:'${currentFontBody}',system-ui,sans-serif; color:#1a2b3c; width:100%; }

    @page { size: A4 portrait; margin: 0; }
    @media print {
      *, *::before, *::after { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      html, body { margin:0 !important; padding:0 !important; background:white !important; width:210mm !important; height:297mm !important; overflow:hidden !important; display:block !important; }
      .cv-wrap { box-shadow:none !important; margin:0 !important; width:794px !important; height:1123px !important; overflow:hidden !important; }
    }

    .cv-header { text-align:center; padding:30px 44px 16px; }
    .cv-name { font-family:'${currentFontDisplay}',Georgia,serif; font-size:${currentNameSize}px; font-weight:400; color:${theme}; letter-spacing:-0.01em; line-height:1.15; margin-bottom:12px; }
    .cv-contact-row { display:flex; justify-content:center; flex-wrap:wrap; gap:6px 20px; }
    .cv-contact-item { display:flex; align-items:center; gap:5px; font-size:9.5px; font-weight:500; color:#4b6280; }
    .cv-contact-icon { width:16px; height:16px; background:${theme}; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }
    .cv-contact-icon svg { width:9px; height:9px; stroke:white; stroke-width:2; fill:none; }

    .cv-overview-wrap { padding:14px 28px 0; }
    .cv-overview-card { background:${theme}; border-radius:12px; padding:16px 22px 16px 16px; display:flex; align-items:flex-start; gap:18px; }
    .cv-photo-col { flex-shrink:0; margin-top:-26px; }
    .cv-photo-frame { width:88px; height:110px; border-radius:8px; overflow:hidden; border:3px solid white; box-shadow:0 6px 20px rgba(0,0,0,0.25); background:rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; }
    .cv-photo-frame img { width:100%; height:100%; object-fit:cover; }
    .cv-overview-text { flex:1; padding-top:2px; }
    .cv-overview-label { font-size:8px; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:rgba(255,255,255,0.5); margin-bottom:6px; }
    .cv-overview-body { font-size:10px; line-height:1.7; color:rgba(255,255,255,0.9); }

    .cv-body { display:grid; grid-template-columns:1.2fr 0.8fr; padding:20px 0 32px; }
    .cv-body.one-col { grid-template-columns:1fr; }
    .cv-col-left { padding:0 18px 0 26px; border-right:1px solid #eaeff6; }
    .cv-col-right { padding:0 26px 0 18px; }
    .cv-body.one-col .cv-col-left { padding:0 26px; border-right:none; }
    .cv-body.one-col .cv-col-right { padding:0 26px; }

    .cv-sec { margin-bottom:14px; padding-bottom:6px; border-bottom:1.5px solid ${theme}; margin-top:20px; display:flex; align-items:center; gap:7px; }
    .cv-sec:first-child { margin-top:0; }
    .cv-sec-icon { width:18px; height:18px; background:${theme}; border-radius:4px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }
    .cv-sec-icon svg { width:11px; height:11px; stroke:white; stroke-width:2; fill:none; }
    .cv-sec-title { font-size:9.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em; color:${theme}; }

    .cv-exp { margin-bottom:16px; padding-bottom:14px; border-bottom:1px solid #f0f4f9; }
    .cv-exp:last-child { border-bottom:none; margin-bottom:0; }
    .cv-exp-dates { font-size:8px; font-weight:700; color:${theme}; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:2px; }
    .cv-exp-title { font-size:11px; font-weight:700; color:#0f1e2e; line-height:1.3; margin-bottom:1px; }
    .cv-exp-company { font-size:9px; color:#7090b0; font-style:italic; margin-bottom:7px; }
    .cv-bullets { list-style:none; padding:0; position:relative; }
    .cv-bullets::before { content:''; position:absolute; left:5px; top:6px; bottom:6px; width:1px; background:${theme}; opacity:0.2; }
    .cv-bullets li { font-size:9px; line-height:1.6; color:#2d4a62; margin-bottom:5px; padding-left:20px; position:relative; }
    .cv-bullets li::before { content:''; position:absolute; left:2px; top:5px; width:7px; height:7px; border-radius:50%; border:1.5px solid ${theme}; background:white; }

    .cv-event-row { display:flex; justify-content:space-between; align-items:baseline; padding:5px 0 5px 14px; border-bottom:1px solid #eef3fa; position:relative; }
    .cv-event-row:last-child { border-bottom:none; }
    .cv-event-row::before { content:''; position:absolute; left:2px; top:10px; width:6px; height:6px; border-radius:50%; background:${theme}; opacity:0.45; }
    .cv-event-name { font-size:9px; font-weight:600; color:#1a2b3c; flex:1; padding-right:8px; }
    .cv-event-date { font-size:8px; font-weight:700; color:${theme}; white-space:nowrap; }

    .cv-edu { margin-bottom:12px; padding-left:14px; position:relative; }
    .cv-edu::before { content:''; position:absolute; left:2px; top:4px; width:7px; height:7px; border-radius:50%; border:1.5px solid ${theme}; background:white; }
    .cv-edu-year { font-size:8px; font-weight:800; color:${theme}; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:2px; }
    .cv-edu-degree { font-size:9.5px; font-weight:700; color:#0f1e2e; line-height:1.35; margin-bottom:2px; }
    .cv-edu-school { font-size:8.5px; color:#7090b0; font-style:italic; }

    .cv-cert { margin-bottom:12px; padding-left:14px; position:relative; }
    .cv-cert::before { content:''; position:absolute; left:2px; top:5px; width:7px; height:7px; border-radius:2px; background:${theme}; opacity:0.55; }
    .cv-cert-year { font-size:8px; font-weight:800; color:${theme}; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:2px; }
    .cv-cert-name { font-size:9.5px; font-weight:700; color:#0f1e2e; line-height:1.35; margin-bottom:2px; }
    .cv-cert-org { font-size:8.5px; color:#7090b0; font-style:italic; }

    .cv-skill-grid { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
    .cv-skill-tag { font-size:8.5px; font-weight:700; padding:3px 9px; border-radius:20px; white-space:nowrap; background:${themeLight}; color:${theme}; border:1px solid ${hexToRgba(theme,0.15)}; }

    .cv-lang-list { list-style:none; }
    .cv-lang-item { font-size:9.5px; font-weight:500; color:#2d4a62; padding:4px 0 4px 14px; position:relative; border-bottom:1px solid #f0f4f9; }
    .cv-lang-item:last-child { border-bottom:none; }
    .cv-lang-item::before { content:''; position:absolute; left:2px; top:10px; width:6px; height:6px; border-radius:50%; background:${theme}; }

    .cv-skill-grid-bullets { list-style:none; padding:0; margin-top:4px; }
    .cv-skill-grid-bullets.cols-2 { columns:2; column-gap:8px; }
    .cv-skill-grid-bullets.cols-3 { columns:3; column-gap:6px; }
    .cv-skill-grid-bullets li { font-size:${currentBodySize}px; color:#2d4a62; padding:2px 0 2px 12px; position:relative; break-inside:avoid; }
    .cv-skill-grid-bullets li::before { content:''; position:absolute; left:2px; top:6px; width:5px; height:5px; border-radius:50%; background:${theme}; opacity:0.6; }
    .cv-skill-comma { font-size:${currentBodySize}px; color:#2d4a62; line-height:1.7; margin-top:4px; }
    .cv-lang-pills { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
    .cv-lang-comma { font-size:9px; color:#2d4a62; line-height:1.7; margin-top:4px; }

    .cv-bullets.style-disc li::before { background:${theme}; border-color:${theme}; }
    .cv-bullets.style-square li::before { border-radius:2px; background:${theme}; border-color:${theme}; }
    .cv-bullets.style-dash li::before { width:8px; height:2px; border-radius:1px; background:${theme}; border:none; top:7px; left:1px; }
    .cv-bullets.style-none li::before { display:none; }
    .cv-bullets.style-none li { padding-left:0; }
    .cv-bullets.no-line::before { display:none; }

    .cv-event-bullets { list-style:none; padding:0; }
    .cv-event-bullets li { font-size:9px; color:#1a2b3c; padding:3px 0 3px 14px; position:relative; font-weight:500; border-bottom:1px solid #eef3fa; }
    .cv-event-bullets li:last-child { border-bottom:none; }
    .cv-event-bullets li::before { content:''; position:absolute; left:2px; top:9px; width:6px; height:6px; border-radius:50%; background:${theme}; opacity:0.45; }
    .cv-event-pills { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${esc(name)} – CV</title>
  <style>${css}</style>
</head>
<body>
  <div class="cv-wrap">
    <div id="cvRoot">${cvRootHTML}</div>
  </div>
</body>
</html>`;
}

// =============================================
// PDF EXPORT
// =============================================
async function downloadPDF() {
  const btn = document.getElementById('pdfBtn');
  btn.disabled = true;
  btn.style.opacity = '0.6';
  showToast('Opening print dialog…');

  try {
    const name = document.getElementById('fullName').value;
    const exportHTML = buildExportHTML();

    // Inject print-specific styles into the export HTML
    const printCSS = `
      <style>
        @page {
          size: A4 portrait;
          margin: 0;
        }
        @media print {
          *, *::before, *::after { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            width: 210mm !important;
            height: 297mm !important;
            overflow: hidden !important;
            display: block !important;
          }
          .cv-wrap {
            box-shadow: none !important;
            margin: 0 !important;
            width: 794px !important;
            height: 1123px !important;
            overflow: hidden !important;
          }
          #cvRoot { width: 100% !important; }
        }
      </style>
    `;

    // Insert print CSS before closing </head>
    const printHTML = exportHTML.replace('</head>', printCSS + '</head>') +
      `<script>
        // Auto-trigger print once fonts are loaded
        document.fonts.ready.then(function() {
          setTimeout(function() {
            window.print();
            setTimeout(function() { window.close(); }, 500);
          }, 300);
        });
      <\/script>`;

    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (!printWin) {
      showToast('✗ Pop-up blocked – allow pop-ups and try again', true);
      return;
    }
    printWin.document.write(printHTML);
    printWin.document.close();

    showToast('✓ Print dialog opened – save as PDF');

  } catch(err) {
    console.error('PDF error:', err);
    showToast('✗ Export failed – try again', true);
  } finally {
    btn.disabled = false;
    btn.style.opacity = '';
  }
}

// =============================================
// HTML EXPORT
// =============================================
function downloadHTML() {
  const name = document.getElementById('fullName').value;
  const html = buildExportHTML();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${name.replace(/\s+/g,'_')}_CV.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
  showToast('✓ HTML saved');
}

// =============================================
// PHOTO UPLOAD
// =============================================
document.getElementById('photoUpload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    photoData = ev.target.result;
    const thumb = document.getElementById('photoThumb');
    thumb.innerHTML = `<img src="${photoData}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
    renderCV();
  };
  reader.readAsDataURL(file);
});

// =============================================
// TYPOGRAPHY
// =============================================
const GOOGLE_FONTS_DISPLAY = [
  'DM Serif Display','Playfair Display','Lora','Merriweather',
  'Cormorant Garamond','DM Sans','Inter','Montserrat','Raleway','Poppins'
];
const GOOGLE_FONTS_BODY = [
  'DM Sans','Inter','Montserrat','Raleway','Poppins',
  'Source Sans 3','Nunito','Lato','Open Sans'
];

function loadGoogleFont(family) {
  const id = 'gf-' + family.replace(/\s+/g,'-');
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  const encoded = encodeURIComponent(family);
  link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@300;400;500;600;700&display=swap`;
  document.head.appendChild(link);
}

function applyFonts() {
  currentFontDisplay = document.getElementById('fontDisplay').value;
  currentFontBody    = document.getElementById('fontBody').value;
  loadGoogleFont(currentFontDisplay);
  loadGoogleFont(currentFontBody);
  // Update font preview box
  const box = document.getElementById('fontPreviewBox');
  if (box) {
    box.querySelector('.fp-name').style.fontFamily = `'${currentFontDisplay}', Georgia, serif`;
    box.querySelector('.fp-body').style.fontFamily = `'${currentFontBody}', system-ui, sans-serif`;
  }
  renderCV();
}

function applyFontSizes() {
  currentNameSize = parseInt(document.getElementById('nameSize').value, 10);
  currentBodySize = parseInt(document.getElementById('bodySize').value, 10);
  renderCV();
}

// =============================================
// DESIGN SUB-TABS
// =============================================
function switchDesignTab(tab, btn) {
  document.querySelectorAll('.design-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.design-sub').forEach(s => s.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const sub = document.getElementById('design-' + tab);
  if (sub) sub.classList.add('active');
}

// =============================================
// LIVE BINDINGS
// =============================================
['fullName','email','phone','nationality','location','summary','languages'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => renderCV());
});

document.getElementById('skills').addEventListener('input', () => {
  updateSkillsPreview();
  renderCV();
});

document.getElementById('themeColor').addEventListener('input', function() {
  // Find if any swatch matches
  const matchingSwatch = document.querySelector(`.color-swatch[data-color="${this.value}"]`);
  setTheme(this.value, matchingSwatch || null);
});

// =============================================
// KEYBOARD SHORTCUTS
// =============================================
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === '=') { e.preventDefault(); adjustZoom(0.1); }
  if ((e.ctrlKey || e.metaKey) && e.key === '-') { e.preventDefault(); adjustZoom(-0.1); }
  if ((e.ctrlKey || e.metaKey) && e.key === '0') { e.preventDefault(); resetZoom(); }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') { e.preventDefault(); downloadPDF(); }
});

// =============================================
// INIT
// =============================================
buildAllEditors();
renderCV();
updateSkillsPreview();
// Auto-fit CV to preview pane once layout is painted
requestAnimationFrame(() => requestAnimationFrame(() => fitToPane()));
