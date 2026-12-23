/* ============================================================
   All Projects Page Logic (projects.js)
   ============================================================ */

let allProjectsData = [];
let currentCategory = 'all';

// Helper function to escape HTML
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Fallback GitHub repos
const fallbackGitHubRepos = [
  {
    name: 'linkedin_ai.skill',
    description: 'أتمتة صناعة المحتوى لنشر المنشورات والتفاعل على LinkedIn باستخدام AI.',
    html_url: 'https://github.com/alsaleh20/linkedin_ai.skill',
    language: 'JavaScript',
    stargazers_count: 5
  },
  {
    name: 'n8n_master.skill',
    description: 'مجموعة مهارات متقدمة لأتمتة سير العمل الربط الذكي مع n8n.',
    html_url: 'https://github.com/alsaleh20/n8n_master.skill',
    language: 'Python',
    stargazers_count: 4
  },
  {
    name: 'PayFlow',
    description: 'نظام إدارة وتسهيل التدفق المالي والعمليات في بيئة العمل.',
    html_url: 'https://github.com/alsaleh20/PayFlow',
    language: 'HTML',
    stargazers_count: 3
  }
];

// Fallback n8n Workflows
const fallbackN8nWorkflows = [
  {
    name: 'وكيل إدارة المهام الذكي (Google Sheets + GPT-4o)',
    description: 'وكيل ذكاء اصطناعي تفاعلي (AI Agent) يدير قائمة المهام داخل Google Sheets بالكامل من خلال فهم الأوامر.',
    fileUrl: 'workflows/google_sheets_task_agent.json',
    active: true,
    updatedAt: new Date().toISOString()
  },
  {
    name: 'مساعد البريد عبر تليجرام (Telegram Gmail Assistant)',
    description: 'مساعد ذكي يتيح صياغة، ومراجعة، وحفظ الإيميلات كمسودات، وإرسالها مباشرة من تليجرام.',
    fileUrl: 'workflows/telegram_gmail_assistant.json',
    active: true,
    updatedAt: new Date().toISOString()
  }
];

// Developed Websites
const staticWebsites = [
  {
    id: 'web-1',
    category: 'websites',
    badgeClass: 'badge-website',
    badgeText: 'Website',
    name: 'Pure Touch Plus',
    description_ar: 'موقع شركة Pure Touch Plus المتخصصة في خدمات التنظيف والتعقيم الاحترافية الشاملة.',
    description_en: 'Official website for Pure Touch Plus, specializing in professional cleaning & disinfection.',
    description_zh: 'Pure Touch Plus 官方網站，提供專業的清潔與消毒服務。',
    url: 'https://puretouchplus.com/',
    metaLang: 'Website',
    metaIcon: '🌐 Live'
  },
  {
    id: 'web-2',
    category: 'websites',
    badgeClass: 'badge-website',
    badgeText: 'Website',
    name: 'السلط تايم (Salt Time)', name_intl: 'Salt Time',
    description_ar: 'موقع إخباري مخصص لنشر أخبار مدينة السلط والمملكة الأردنية الهاشمية.',
    description_en: 'News portal dedicated to reporting news from As-Salt city and Hashemite Kingdom of Jordan.',
    description_zh: '報導約旦 As-Salt 市與約旦哈希米王國新聞的新聞網站。',
    url: 'https://ashrafaldbas.com/',
    metaLang: 'Website',
    metaIcon: '🌐 Live'
  }
];


// Random Creations
const staticCreations = [
  {
    id: 'create-2',
    category: 'creations',
    badgeClass: 'badge-creation',
    badgeText: 'Creation',
    name: 'Golden Meal App',
    description_ar: 'تطبيق وجبات طعام وتصميم واجهة تفاعلية.',
    description_en: 'Food ordering app frontend and interactive layout.',
    description_zh: '餐點訂購應用程式前端與互動版面。',
    url: 'pro_frontends/goldenmeal/index.html',
    metaLang: 'HTML/CSS/JS',
    metaIcon: '🌐 Preview'
  },
  {
    id: 'create-3',
    category: 'creations',
    badgeClass: 'badge-creation',
    badgeText: 'Creation',
    name: 'ZO1 - الأكاديمية (ZO1 Academy)', name_intl: 'ZO1 Academy',
    description_ar: 'تصميم واجهة المنصة التعليمية والأكاديمية.',
    description_en: 'Educational and academic platform interface.',
    description_zh: '教育與學術平台介面。',
    url: 'pro_frontends/ZO1/index.html',
    metaLang: 'HTML/CSS/JS',
    metaIcon: '🌐 Preview'
  },
  {
    id: 'create-4',
    category: 'creations',
    badgeClass: 'badge-creation',
    badgeText: 'Creation',
    name: 'IDE Code Editor UI',
    description_ar: 'واجهة بيئة تطوير برمجية كود ومحرر نصوص.',
    description_en: 'Cloud IDE code editor & terminal layout.',
    description_zh: '雲端 IDE 程式編輯器與終端機版面。',
    url: 'pro_frontends/ide cood/frontend/index.html',
    metaLang: 'HTML/CSS/JS',
    metaIcon: '🌐 Preview'
  }
];

// Initialize Data Fetching
async function loadAllProjectsData() {
  const username = 'alsaleh20';
  let fetchedGithub = [];
  let fetchedN8n = [];

  // Fetch GitHub
  try {
    const cachedData = localStorage.getItem('alsaleh20_repos_cache');
    if (cachedData) {
      fetchedGithub = JSON.parse(cachedData);
    }
  } catch (e) {}

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
    if (res.ok) {
      const repos = await res.json();
      if (Array.isArray(repos) && repos.length > 0) {
        fetchedGithub = repos;
        localStorage.setItem('alsaleh20_repos_cache', JSON.stringify(repos));
      }
    }
  } catch (err) {
    try {
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)}`;
      const pRes = await fetch(proxyUrl);
      if (pRes.ok) {
        const repos = await pRes.json();
        if (Array.isArray(repos) && repos.length > 0) {
          fetchedGithub = repos;
          localStorage.setItem('alsaleh20_repos_cache', JSON.stringify(repos));
        }
      }
    } catch (proxyErr) {}
  }

  if (!fetchedGithub || fetchedGithub.length === 0) {
    fetchedGithub = fallbackGitHubRepos;
  }

  // Fetch n8n
  try {
    const res = await fetch('https://nonapplicatory-hitchier-tu.ngrok-free.dev/webhook/get-latest-automations');
    if (res.ok) {
      const flows = await res.json();
      if (Array.isArray(flows) && flows.length > 0) {
        fetchedN8n = flows;
      }
    }
  } catch (e) {}

  if (!fetchedN8n || fetchedN8n.length === 0) {
    fetchedN8n = fallbackN8nWorkflows;
  }

  // Map GitHub Repos to unified format
  const hiddenRepos = ['alsaleh20.github.io'];
  const formattedGithub = fetchedGithub
    .filter(repo => !repo.fork && !hiddenRepos.includes((repo.name || '').toLowerCase()))
    .map(repo => ({
      id: `gh-${repo.id || repo.name}`,
      category: 'github',
      badgeClass: 'badge-github',
      badgeText: 'GitHub Repo',
      name: repo.name,
      description_ar: repo.description || 'مشروع مميز من مشاريع alsaleh20 المتاحة على GitHub.',
      description_en: repo.description || 'Featured GitHub project repository by alsaleh20.',
      url: repo.html_url,
      metaLang: repo.language || 'Code',
      metaIcon: `⭐ ${repo.stargazers_count || 0}`
    }));

  // Map n8n Workflows
  const formattedN8n = fetchedN8n.map(flow => ({
    id: `n8n-${flow.id || flow.name}`,
    category: 'n8n',
    badgeClass: 'badge-n8n',
    badgeText: 'n8n Workflow',
    name: flow.name,
    description_ar: flow.description || 'أتمتة سير عمل نشطة وجاهزة للاستخدام في منصة n8n.',
    description_en: flow.description || 'Active workflow automation ready for n8n execution.',
    url: flow.fileUrl || '#',
    fileUrl: flow.fileUrl,
    active: flow.active !== false,
    metaLang: flow.active ? 'نشط / Active' : 'غير نشط / Inactive',
    metaIcon: '⚡ Automation'
  }));

  // Combine into master array
  allProjectsData = [
    ...formattedGithub,
    ...formattedN8n,
    ...staticWebsites,
    ...staticCreations
  ];

  renderAllProjects();
}

function selectCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === cat);
  });
  renderAllProjects();
}

function filterAllProjects() {
  renderAllProjects();
}

function renderAllProjects() {
  const container = document.getElementById('all-projects-grid');
  if (!container) return;

  const searchQuery = (document.getElementById('project-search-input')?.value || '').trim().toLowerCase();
  const lang = localStorage.getItem('portfolio_lang') || 'ar';

  const filtered = allProjectsData.filter(item => {
    // Category check
    if (currentCategory !== 'all' && item.category !== currentCategory) {
      return false;
    }

    // Search query check
    if (searchQuery) {
      const nameMatch = (item.name || '').toLowerCase().includes(searchQuery);
      const descArMatch = (item.description_ar || '').toLowerCase().includes(searchQuery);
      const descEnMatch = (item.description_en || '').toLowerCase().includes(searchQuery)
        || (item.description_zh || '').includes(searchQuery);
      return nameMatch || descArMatch || descEnMatch;
    }

    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="no-projects" style="grid-column: 1/-1; text-align: center; color: var(--grey); padding: 2rem;">${lang === 'zh-TW' ? '沒有符合搜尋條件的專案。' : lang === 'ar' ? 'لا توجد مشاريع تطابق بحثك.' : 'No projects match your search.'}</p>`;
    return;
  }

  container.innerHTML = '';
  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'project-card';

    const zh = lang === 'zh-TW' && item.fileUrl ? workflowTextZh[item.fileUrl] : null;
    const title = escapeHTML(zh ? zh.name : (lang !== 'ar' && item.name_intl) || item.name);
    const desc = escapeHTML(zh ? zh.description : lang === 'zh-TW' ? (item.description_zh || item.description_en) : lang === 'en' ? item.description_en : item.description_ar);
    const url = escapeHTML(item.url);

    let downloadBtn = '';
    if (item.category === 'n8n' && item.fileUrl) {
      downloadBtn = `<a href="${escapeHTML(item.fileUrl)}" download class="project-download">📥 ${lang === 'zh-TW' ? '下載 JSON' : lang === 'en' ? 'Download JSON' : 'تحميل JSON'}</a>`;
    }

    card.innerHTML = `
      <span class="project-category-badge ${item.badgeClass}">${item.badgeText}</span>
      <h3 class="project-title">
        <a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>
      </h3>
      <p class="project-desc">${desc}</p>
      <div class="project-meta">
        <span class="project-lang">
          <span class="lang-dot is-live"></span>
          ${escapeHTML(item.category === 'n8n' && lang === 'zh-TW' ? (item.active ? '啟用中' : '未啟用') : item.metaLang)}
        </span>
        ${downloadBtn}
        <span class="project-stars" style="margin-left: 0.5rem;">${escapeHTML(item.metaIcon)}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// Re-render when language changes
window.addEventListener('languageChanged', () => {
  renderAllProjects();
});

document.addEventListener('DOMContentLoaded', () => {
  loadAllProjectsData();
});
