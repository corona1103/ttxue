const categories = [
  { id: 'hot', name: '热门', icon: '✦' },
  { id: 'reading', name: '语文阅读', icon: '文' },
  { id: 'logic', name: '数理逻辑', icon: '数' },
  { id: 'english', name: '英语表达', icon: 'A' },
  { id: 'science', name: '科学探究', icon: '科' },
  { id: 'history', name: '人文历史', icon: '史' },
  { id: 'ai', name: 'AI 科技', icon: 'AI' },
  { id: 'growth', name: '成长素养', icon: '心' },
  { id: 'art', name: '艺术美育', icon: '艺' }
];

const grades = ['全年级', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];

const categoryTopics = {
  hot: ['奇妙知识岛', '一口吃掉大世界', '未来发明局', '生活里的为什么'],
  reading: ['古诗里的小秘密', '故事会长大', '名著探险队', '汉字魔法课'],
  logic: ['数学思维训练营', '图形侦探社', '数字大冒险', '生活中的逻辑'],
  english: ['Adventure Kingdom', '自然拼读小剧场', '英语表达力', '跟着故事学口语'],
  science: ['小小科学家', '宇宙观察站', '自然实验室', '动物朋友研究所'],
  history: ['穿越时空博物馆', '中国故事会', '文明的脚印', '少年历史局'],
  ai: ['AI 未来课堂', '机器人的一天', '代码小小梦', '发明家训练营'],
  growth: ['情绪小怪兽', '成长加油站', '我是小队长', '友谊练习册'],
  art: ['艺术家的一天', '音乐魔法屋', '色彩探险记', '小小设计师']
};

const palettes = [
  ['#5a3bff', '#1ed7c2', '#ffb84c'],
  ['#ff6c72', '#ffbd58', '#6a43e8'],
  ['#17b7c9', '#3564e8', '#9ce65b'],
  ['#9066ff', '#ed5b9e', '#ffc867'],
  ['#26bf8e', '#0c718e', '#f7d05b'],
  ['#fc835f', '#ffcf5b', '#72d5c8'],
  ['#3b4cd8', '#16c9a4', '#e8f16d'],
  ['#f16f8c', '#6a60c7', '#89e1da'],
  ['#dba33c', '#9b65ec', '#53c8dc']
];

const gradesForData = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];
const packs = {};

const state = {
  activeCategory: 'hot',
  activeGrade: '三年级',
  heroIndex: 0,
  selectedEpisode: null,
  playingEpisodeId: null,
  toastTimer: null
};

const $ = (selector) => document.querySelector(selector);

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function formatPlayCount(value) {
  return value >= 10000 ? `${(value / 10000).toFixed(1)}万` : `${value}`;
}

function coverStyle(palette) {
  return `--cover-a:${palette[0]};--cover-b:${palette[1]};--cover-c:${palette[2]};`;
}

function makePack(category, grade) {
  const categoryIndex = categories.findIndex((item) => item.id === category.id);
  const gradeIndex = gradesForData.indexOf(grade);
  const topics = categoryTopics[category.id];
  const offset = (categoryIndex + gradeIndex + 1) % topics.length;
  const makeTitle = (index) => topics[(index + offset) % topics.length];
  const theme = palettes[(categoryIndex + gradeIndex) % palettes.length];
  const nextTheme = palettes[(categoryIndex + gradeIndex + 3) % palettes.length];

  const heroes = [
    {
      id: `hero-${category.id}-${grade}-1`,
      eyebrow: `${category.name} · ${grade}`,
      title: `${makeTitle(0)}，打开今天的好奇心`,
      subtitle: `一集学会一个小知识，把课堂变成一场轻松的探索。`,
      tag: '本周精选',
      duration: '12 集 · 每集 6 分钟',
      palette: theme
    },
    {
      id: `hero-${category.id}-${grade}-2`,
      eyebrow: `${category.name} · 精选剧集`,
      title: `${makeTitle(1)} · 少年探索版`,
      subtitle: `从一个问题出发，和讲师一起找到有趣的答案。`,
      tag: '上新',
      duration: '8 集 · 连续更新中',
      palette: nextTheme
    }
  ];

  const episodes = Array.from({ length: 8 }, (_, index) => {
    const palette = palettes[(categoryIndex * 2 + gradeIndex + index) % palettes.length];
    const premium = index === 0 || index === 3 || index === 6;
    return {
      id: `${category.id}-${grade}-${index + 1}`,
      title: `${makeTitle(index)} · 第${index + 1}集`,
      badge: premium ? 'VIP' : index % 2 === 0 ? '免费' : '上新',
      label: category.name,
      grade,
      palette,
      plays: 16800 + categoryIndex * 1830 + gradeIndex * 920 + index * 1370,
      favorites: 860 + categoryIndex * 112 + index * 74,
      description: `围绕“${makeTitle(index)}”展开的轻量微课，用故事、动画和小实验帮助孩子把知识记得更牢。`
    };
  });

  return { heroes, episodes };
}

function getPack(categoryId = state.activeCategory, grade = state.activeGrade) {
  const category = categories.find((item) => item.id === categoryId) || categories[0];
  const actualGrade = grade === '全年级' ? '三年级' : grade;
  const key = `${category.id}-${actualGrade}`;
  if (!packs[key]) packs[key] = makePack(category, actualGrade);
  return packs[key];
}

function findEpisode(id) {
  const pack = getPack();
  return [...pack.heroes, ...pack.episodes].find((item) => item.id === id) || null;
}

function renderTopbar() {
  const mainTabs = ['关注', '动画微课', '推荐', '知识图谱'];
  $('#topbar').innerHTML = `
    <div class="brand-lockup" aria-label="天天学">
      <span class="brand-mark">天</span>
      <span class="brand-name">天天学</span>
    </div>
    <div class="main-tabs" role="tablist" aria-label="主导航">
      ${mainTabs.map((tab) => `
        <button class="main-tab ${tab === '动画微课' ? 'active' : ''}" type="button" role="tab" aria-selected="${tab === '动画微课'}" data-feedback="当前处于动画微课 Demo，主导航暂不可切换">
          ${esc(tab)}
        </button>
      `).join('')}
    </div>
    <div class="top-actions">
      <button class="parent-entry" type="button" data-feedback="家长中心 Demo 暂未接入真实功能">
        <span class="parent-avatar">👩🏻</span>
        <span><small>管控学习时间</small><strong>家长中心</strong></span>
        <span class="parent-arrow">›</span>
      </button>
      <button class="round-action" type="button" aria-label="搜索" data-feedback="搜索 Demo 暂未接入真实功能">⌕</button>
      <button class="round-action menu-action" type="button" aria-label="菜单" data-feedback="菜单 Demo 暂未接入真实功能"><span></span><span></span><span></span></button>
    </div>
  `;
}

function renderSubnav() {
  $('#subnav').innerHTML = `
    <div class="subnav-scroll">
      ${categories.map((category) => `
        <button class="subnav-item ${category.id === state.activeCategory ? 'active' : ''}" type="button" data-category="${category.id}" aria-current="${category.id === state.activeCategory ? 'page' : 'false'}">
          <span class="subnav-icon">${esc(category.icon)}</span>${esc(category.name)}
        </button>
      `).join('')}
    </div>
    <label class="grade-picker">
      <span>年级</span>
      <select id="grade-select" aria-label="选择年级">
        ${grades.map((grade) => `<option value="${esc(grade)}" ${grade === state.activeGrade ? 'selected' : ''}>${esc(grade)}</option>`).join('')}
      </select>
      <span class="select-chevron">⌄</span>
    </label>
  `;
}

function renderHero(hero, heroCount) {
  const playing = state.playingEpisodeId === hero.id;
  return `
    <article class="hero-card cover-art ${playing ? 'is-playing' : ''}" style="${coverStyle(hero.palette)}" data-episode-id="${hero.id}">
      <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
      <div class="hero-copy">
        <span class="hero-eyebrow">${esc(hero.eyebrow)}</span>
        <h1>${esc(hero.title)}</h1>
        <p>${esc(hero.subtitle)}</p>
        <div class="hero-meta"><span class="hero-tag">${esc(hero.tag)}</span><span>${esc(hero.duration)}</span></div>
        <button class="play-button" type="button" data-play-id="${hero.id}"><span>▶</span>${playing ? '正在播放' : '立即观看'}</button>
      </div>
      <div class="hero-illustration"><span class="sun"></span><span class="planet planet-one"></span><span class="planet planet-two"></span><span class="spark spark-one">✦</span><span class="spark spark-two">✦</span><div class="illustration-card">${esc(hero.tag)}</div></div>
      <div class="hero-controls">
        <button type="button" class="hero-arrow" data-hero-prev aria-label="上一张">‹</button>
        <div class="hero-dots">${Array.from({ length: heroCount }, (_, index) => `<button class="hero-dot ${index === state.heroIndex ? 'active' : ''}" type="button" data-hero-index="${index}" aria-label="第 ${index + 1} 张"></button>`).join('')}</div>
        <button type="button" class="hero-arrow" data-hero-next aria-label="下一张">›</button>
      </div>
    </article>
  `;
}

function renderEpisodeCard(episode) {
  const playing = state.playingEpisodeId === episode.id;
  return `
    <article class="episode-card ${playing ? 'is-playing' : ''}" data-episode-id="${episode.id}">
      <div class="episode-cover cover-art" style="${coverStyle(episode.palette)}">
        <div class="cover-pattern"><span>${esc(episode.label)}</span><strong>${esc(episode.title.split(' · ')[0])}</strong></div>
        <span class="episode-badge ${episode.badge === 'VIP' ? 'vip' : episode.badge === '免费' ? 'free' : 'new'}">${esc(episode.badge)}</span>
        <span class="episode-play">${playing ? 'Ⅱ' : '▶'}</span>
        <div class="cover-stats"><span>▷ ${formatPlayCount(episode.plays)}</span><span>♡ ${formatPlayCount(episode.favorites)}</span></div>
      </div>
      <div class="episode-info"><span class="episode-label">${esc(episode.label)} · ${esc(episode.grade)}</span><h3>${esc(episode.title)}</h3><p>${playing ? '正在播放 · 点击查看详情' : '点击查看剧集详情'}</p></div>
    </article>
  `;
}

function renderContent() {
  const pack = getPack();
  const category = categories.find((item) => item.id === state.activeCategory) || categories[0];
  const gradeLabel = state.activeGrade === '全年级' ? '全年级' : `${state.activeGrade}精选`;
  $('#content').innerHTML = `
    <div class="content-heading">
      <div><span class="section-kicker">ANIMATION MICRO-COURSE</span><h2>${esc(category.name)} <em>${esc(gradeLabel)}</em></h2><p>今天也有新的知识正在发生，挑一集开始探索吧。</p></div>
      <div class="content-summary"><strong>${pack.episodes.length + 2}</strong><span>个精选剧集</span><i></i><strong>${state.activeGrade === '全年级' ? '1–6' : state.activeGrade.replace('年级', '')}</strong><span>年级内容</span></div>
    </div>
    <div class="feature-layout">
      ${renderHero(pack.heroes[state.heroIndex], pack.heroes.length)}
      <div class="side-note"><span class="note-line"></span><strong>今日学习灵感</strong><p>把大问题拆成小故事，每一次点击都能带走一个新发现。</p><button type="button" data-feedback="已为你保留今日学习灵感">收藏灵感 <span>↗</span></button></div>
    </div>
    <div class="list-heading"><div><span class="section-kicker">PLAYLIST</span><h2>更多剧集</h2></div><button type="button" class="sort-button" data-feedback="当前按运营配置顺序展示">运营顺序 <span>↕</span></button></div>
    <div class="episode-grid">${pack.episodes.map(renderEpisodeCard).join('')}</div>
  `;
}

function renderModal() {
  const root = $('#modal-root');
  if (!state.selectedEpisode) {
    root.innerHTML = '';
    return;
  }
  const episode = findEpisode(state.selectedEpisode);
  if (!episode) return;
  const playing = state.playingEpisodeId === episode.id;
  root.innerHTML = `
    <div class="modal-backdrop" data-close-modal>
      <section class="episode-modal" role="dialog" aria-modal="true" aria-label="剧集详情" data-modal-panel>
        <button class="modal-close" type="button" data-close-modal aria-label="关闭">×</button>
        <div class="modal-cover cover-art" style="${coverStyle(episode.palette)}"><div class="cover-pattern"><span>${esc(episode.label)}</span><strong>${esc(episode.title.split(' · ')[0])}</strong></div><span class="modal-play-mark">${playing ? 'Ⅱ' : '▶'}</span></div>
        <div class="modal-body"><span class="modal-eyebrow">${esc(episode.label)} · ${esc(episode.grade || state.activeGrade)}</span><h2>${esc(episode.title)}</h2><p>${esc(episode.description || episode.subtitle)}</p><div class="modal-stats"><span>▷ ${formatPlayCount(episode.plays || 0)} 播放</span><span>♡ ${formatPlayCount(episode.favorites || 0)} 收藏</span><span class="modal-badge">${esc(episode.badge || episode.tag)}</span></div><button class="modal-play" type="button" data-play-id="${episode.id}"><span>${playing ? 'Ⅱ' : '▶'}</span>${playing ? '正在播放' : '开始播放'}</button></div>
      </section>
    </div>
  `;
}

function showToast(message) {
  const root = $('#toast-root');
  root.innerHTML = `<div class="toast"><span class="toast-dot"></span>${esc(message)}</div>`;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { root.innerHTML = ''; }, 2600);
}

function render() {
  renderTopbar();
  renderSubnav();
  renderContent();
  renderModal();
}

function openEpisode(id) {
  state.selectedEpisode = id;
  renderModal();
}

function handleClick(event) {
  const category = event.target.closest('[data-category]');
  if (category) {
    state.activeCategory = category.dataset.category;
    state.heroIndex = 0;
    state.selectedEpisode = null;
    render();
    return;
  }

  const feedback = event.target.closest('[data-feedback]');
  if (feedback) {
    showToast(feedback.dataset.feedback);
    return;
  }

  const closeButton = event.target.closest('.modal-close');
  if (event.target.matches('.modal-backdrop') || closeButton) {
    state.selectedEpisode = null;
    renderModal();
    return;
  }

  const playButton = event.target.closest('[data-play-id]');
  if (playButton) {
    event.stopPropagation();
    const id = playButton.dataset.playId;
    state.playingEpisodeId = id;
    if (!state.selectedEpisode) state.selectedEpisode = id;
    render();
    showToast('已进入模拟播放态，Demo 不加载真实视频');
    return;
  }

  const heroPrev = event.target.closest('[data-hero-prev]');
  const heroNext = event.target.closest('[data-hero-next]');
  const heroDot = event.target.closest('[data-hero-index]');
  if (heroPrev || heroNext || heroDot) {
    const total = getPack().heroes.length;
    if (heroDot) state.heroIndex = Number(heroDot.dataset.heroIndex);
    if (heroPrev) state.heroIndex = (state.heroIndex - 1 + total) % total;
    if (heroNext) state.heroIndex = (state.heroIndex + 1) % total;
    renderContent();
    return;
  }

  const episode = event.target.closest('[data-episode-id]');
  if (episode) {
    openEpisode(episode.dataset.episodeId);
  }
}

document.addEventListener('click', handleClick);
document.addEventListener('change', (event) => {
  if (event.target.matches('#grade-select')) {
    state.activeGrade = event.target.value;
    state.heroIndex = 0;
    state.selectedEpisode = null;
    render();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.selectedEpisode) {
    state.selectedEpisode = null;
    renderModal();
  }
});

render();
