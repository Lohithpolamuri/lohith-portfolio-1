const pop = document.getElementById('pop');
const body = document.getElementById('pop-body');

const projects = {
  n100: {
    title: 'N100 Financial Intelligence Platform',
    meta: 'Bluestock Fintech, June 2026',
    text: 'A full-stack financial intelligence platform covering all Nifty 100 companies, built on real-world financial data.',
    points: [
      'KPI calculation engine for ROE, ROCE and 10+ financial metrics, used to generate automated company health scores.',
      'Stock screening, peer comparison and sector analysis modules for data-driven investment decisions.',
      'Automated PDF report for each company, which cut manual reporting effort.',
      'Interactive Streamlit dashboard with Plotly charts for exploring the data.'
    ],
    tools: 'Python, SQLite, Pandas, Streamlit, Plotly'
  },
  chatbot: {
    title: 'College Information Chatbot',
    meta: 'RTRP project, February 2026',
    text: 'A dynamic chatbot written in Python that shows college-related information to students.',
    points: [
      'Real-time data handling for smoother user interaction.',
      'Features that organise and present institutional data efficiently.'
    ],
    tools: 'Python'
  }
};

const certs = {
  python: { title: 'Python Essentials 1 and 2', meta: 'October 2025', text: 'Issued by Cisco Networking Academy and the Python Institute.' },
  oracle: { title: 'Oracle Certified Foundations Associate', meta: 'October 2025', text: 'Data Platform 2025, issued by Oracle Corporation.' }
};

const none = 'Listed on my resume. No project is attached to it yet.';
const skills = {
  'Python': ['College Information Chatbot', 'N100 Financial Intelligence Platform', 'Data analysis with Pandas at Bluestock Fintech'],
  'MySQL': ['Basic SQL queries during the Novitech R&D internship'],
  'Java': [none], 'C': ['Basics only. ' + none],
  'HTML': ['This portfolio'], 'CSS': ['This portfolio'],
  'Pandas': ['N100 Financial Intelligence Platform', 'Financial dataset analysis at Bluestock Fintech'],
  'Streamlit': ['Interactive dashboard in the N100 platform'],
  'Plotly': ['Visualisations in the N100 dashboard'],
  'SQLite': ['Data storage in the N100 platform'],
  'Power BI': ['Simple dashboards at Novitech R&D'],
  'Excel': ['Datasets at Novitech R&D', 'Financial analysis at Bluestock Fintech'],
  'VS Code': ['Everyday editor for my code'],
  'Google Colab': ['Running and testing Python notebooks']
};

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const list = a => '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';

function render(key) {
  const [type, id] = key.includes(':') ? key.split(/:(.*)/s) : ['project', key];
  if (type === 'skill') {
    return `<h3 id="pop-title">${esc(id)}</h3><p>Where I have used it</p>${list(skills[id])}`;
  }
  const d = type === 'cert' ? certs[id] : projects[id];
  return `<h3 id="pop-title">${esc(d.title)}</h3><p class="meta">${esc(d.meta)}</p><p>${esc(d.text)}</p>` +
    (d.points ? list(d.points) : '') + (d.tools ? `<p class="tools">${esc(d.tools)}</p>` : '');
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-pop]');
  if (t) { body.innerHTML = render(t.dataset.pop); pop.showModal(); return; }
  if (e.target === pop || e.target.closest('#x')) pop.close();   // backdrop or close button
});

const toast = document.getElementById('toast');
document.getElementById('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('lohithpolamuri630@gmail.com'); toast.textContent = 'Email copied'; }
  catch (err) { toast.textContent = 'Could not copy. Select the email and copy it.'; }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
});