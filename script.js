
// ── NAV ACTIVE STATE ──
function setActive(el) {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
}

// ── SCROLL SPY ──
const sections = document.querySelectorAll('.section, header');
const navItems = document.querySelectorAll('.nav-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navItems.forEach(n => {
        n.classList.toggle('active', n.getAttribute('href') === '#' + id);
      });
    }
  });
}, { threshold: 0.2, rootMargin: '-80px 0px -40% 0px' });

sections.forEach(s => observer.observe(s));

// ── SECTION REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.05 });

document.querySelectorAll('.section').forEach(s => revealObserver.observe(s));

// ── COPY PROMPT ──
function copyPrompt(el) {
  const text = el.querySelector('.pt-text') ? el.querySelector('.pt-text').innerText : el.innerText.replace('click to copy','').trim();
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });
}

// ── CHECKLIST DATA ──
const checklistData = [
  { module: "Module 1 — Meet Claude", items: [
    "I understand what Claude is and how it differs from a search engine",
    "I can start, guide, and correct a conversation in Claude",
    "I know Claude's 3 main limitations to watch for",
    "I've had my first productive 15-minute work conversation with Claude"
  ]},
  { module: "Module 2 — Prompt Engineering", items: [
    "I know the 4-part prompt formula: Role + Context + Task + Format",
    "I've written at least 3 prompts using the full formula",
    "I can improve any Claude response with one follow-up message",
    "I've started my personal prompt library with 5+ saved prompts"
  ]},
  { module: "Module 3 — Research & Intel", items: [
    "I've used Claude to produce a platform intelligence brief",
    "I can ask Claude for competitive analysis and ad angle breakdowns",
    "I understand key differences between native and social ad platforms",
    "I've produced at least one research output I could share with a colleague"
  ]},
  { module: "Module 4 — Creative Strategy", items: [
    "I know 6 creative angles and can prompt Claude to write each one",
    "I've generated ad copy for at least 2 platforms using Claude",
    "I've created a full A/B test plan with Claude's help",
    "I can adapt copy tone and format for Taboola, Facebook, and TikTok"
  ]},
  { module: "Module 5 — Performance Analysis", items: [
    "I can paste performance data into Claude and get a structured analysis",
    "I know how to diagnose CTR drops and creative fatigue with Claude",
    "I've written a mock weekly performance report using Claude",
    "I can identify winning creative patterns from Claude's analysis"
  ]},
  { module: "Module 6 — Media Planning", items: [
    "I've drafted a media plan using Claude from a client brief",
    "I know how to ask Claude to structure campaign architecture",
    "I can generate a dashboard KPI list with visualization suggestions",
    "I've written a weekly report narrative using Claude from raw data"
  ]},
  { module: "Module 7 — Automation & Tools", items: [
    "I've identified 3 automation opportunities in my workflow",
    "I can ask Claude to write Google Sheets formulas and explain them",
    "I know at least 5 tools Claude recommended for my role",
    "I've built or planned one automation with Claude's guidance"
  ]},
  { module: "Module 8 — Junior Buyer Ready", items: [
    "I've built a reusable campaign brief template with Claude",
    "I've created my personal prompt library with 10+ templates",
    "I've produced a portfolio-quality campaign brief using Claude",
    "I feel confident using Claude daily in my role as an assistant marketer"
  ]},
];

let checkState = JSON.parse(localStorage.getItem('claudeChecks') || '{}');

function buildChecklist() {
  const container = document.getElementById('checklistContainer');
  let idCounter = 0;

  checklistData.forEach((section, si) => {
    const div = document.createElement('div');
    div.className = 'checklist-section';

    const hdr = document.createElement('div');
    hdr.className = 'checklist-header';
    hdr.innerHTML = `<span style="font-size:18px">☐</span><h4>${section.module}</h4>`;
    div.appendChild(hdr);

    const body = document.createElement('div');
    body.className = 'check-items';

    section.items.forEach((item, ii) => {
      const key = `${si}-${ii}`;
      const row = document.createElement('div');
      row.className = 'check-item' + (checkState[key] ? ' done' : '');
      row.innerHTML = `<input type="checkbox" id="c${idCounter}" ${checkState[key] ? 'checked' : ''}><label for="c${idCounter}">${item}</label>`;
      row.querySelector('input').addEventListener('change', function() {
        checkState[key] = this.checked;
        row.classList.toggle('done', this.checked);
        localStorage.setItem('claudeChecks', JSON.stringify(checkState));
        updateProgress();
      });
      body.appendChild(row);
      idCounter++;
    });

    div.appendChild(body);
    container.appendChild(div);
  });
}

function updateProgress() {
  const total = checklistData.reduce((a, s) => a + s.items.length, 0);
  const done = Object.values(checkState).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${done} / ${total} items`;
}

buildChecklist();
updateProgress();
