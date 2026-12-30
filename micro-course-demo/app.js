const categories = [
  { id: 'hot', name: '热门', icon: '✦' },
  { id: 'reading', name: '语文阅读', icon: '文' },
  { id: 'logic', name: '数理逻辑', icon: '数' },
  { id: 'english', name: '英语表达', icon: 'A' },
  { id: 'science', name: '科学探究', icon: '科' },
  { id: 'history', name: '人文历史', icon: '史' },
  { id: 'ai', name: 'AI 科技', icon: 'AI' },
  { id: 'growth', name: '成长素养', icon: '心' },
  { id: 'art', name: '艺术美育', icon: '艺' },
  { id: 'story', name: '讲故事', icon: '✿' }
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
  art: ['艺术家的一天', '音乐魔法屋', '色彩探险记', '小小设计师'],
  story: ['晚安故事会', '森林里的朋友', '小小英雄传', '月亮邮局']
};

const hotCategoryTags = ['语文阅读', 'AI 科技', '科学探究', '数理逻辑', '成长素养', '人文历史'];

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
  lastWatchedEpisodeId: readLastWatched(),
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

function readLastWatched() {
  try { return window.localStorage.getItem('ttx-micro-course-last-watched') || null; } catch { return null; }
}

function writeLastWatched(id) {
  try { window.localStorage.setItem('ttx-micro-course-last-watched', id); } catch { /* 本地预览环境可能禁用存储 */ }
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

  if (category.id === 'hot' && grade === '三年级') {
    heroes[0] = {
      ...heroes[0],
      eyebrow: '凯叔讲故事 · 神奇图书馆',
      title: '神奇图书馆 · 新品首发',
      subtitle: '打开神奇图书馆，跟着凯叔一起发现更大的世界。',
      tag: '新品首发',
      duration: '首集试看 · 共 30 集',
      palette: ['#172c46', '#315f8a', '#d59661'],
      theme: 'kaishu'
    };
  }

  const episodes = Array.from({ length: 8 }, (_, index) => {
    const palette = palettes[(categoryIndex * 2 + gradeIndex + index) % palettes.length];
    const premium = index === 0 || index === 3 || index === 6;
    return {
      id: `${category.id}-${grade}-${index + 1}`,
      title: makeTitle(index),
      badge: premium ? 'VIP' : '免费',
      isNew: index === 1 || index === 5 || index === 7,
      label: category.name,
      tags: [category.id === 'hot' ? hotCategoryTags[index % hotCategoryTags.length] : category.name, index % 3 === 0 ? '经典 IP' : index % 3 === 1 ? '专题课' : '轻动画'],
      grade,
      palette,
      plays: 16800 + categoryIndex * 1830 + gradeIndex * 920 + index * 1370,
      comments: 260 + categoryIndex * 42 + gradeIndex * 24 + index * 31,
      favorites: 860 + categoryIndex * 112 + index * 74,
      description: `围绕“${makeTitle(index)}”展开的轻量微课，用故事、动画和小实验帮助孩子把知识记得更牢。`
    };
  });

  if (category.id === 'hot' && grade === '三年级') {
    episodes[0].title = '大唐诗课';
    episodes[1].title = '薛兆丰经济学';
    episodes[0].coverImage = 'assets/tang-poetry-course.jpg';
    episodes[1].coverImage = 'assets/xue-zhaofeng-economics.jpg';
    episodes[0].description = '跟着诗人的脚步走进大唐，在经典诗篇里遇见山河、风物与人生。';
    episodes[1].description = '用孩子听得懂的方式认识经济学，把生活里的选择变成有趣的思考。';
  }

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
          ${category.id === 'story' ? '<img class="story-wordmark" src="story-wordmark.svg" alt="讲故事" />' : esc(category.name)}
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

function renderHero(hero, heroCount, tile = false) {
  const playing = state.playingEpisodeId === hero.id;
  const isKaishuLanding = hero.id === 'hero-hot-三年级-1';
  const heroArt = hero.theme === 'kaishu'
    ? '<div class="kaishu-orbit orbit-one"></div><div class="kaishu-orbit orbit-two"></div><div class="kaishu-moon"></div><div class="kaishu-book"><span>凯叔</span><strong>神奇<br>图书馆</strong><i>STORY TIME</i></div><span class="kaishu-star star-one">✦</span><span class="kaishu-star star-two">✦</span><div class="kaishu-shelf shelf-one"></div><div class="kaishu-shelf shelf-two"></div>'
    : `<span class="sun"></span><span class="planet planet-one"></span><span class="planet planet-two"></span><span class="spark spark-one">✦</span><span class="spark spark-two">✦</span><div class="illustration-card">${esc(hero.tag)}</div>`;
  return `
    <article class="hero-card ${tile ? 'hero-tile' : ''} ${hero.theme === 'kaishu' ? 'hero-kaishu' : ''} cover-art ${playing ? 'is-playing' : ''}" ${isKaishuLanding ? 'data-landing-page="kaishu-column.html"' : ''} style="${coverStyle(hero.palette)}">
      <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
      <div class="hero-copy">
        <span class="hero-eyebrow">${esc(hero.eyebrow)}</span>
        <h1>${esc(hero.title)}</h1>
        <p>${esc(hero.subtitle)}</p>
        <div class="hero-meta"><span class="hero-tag">${esc(hero.tag)}</span><span>${esc(hero.duration)}</span></div>
        <button class="play-button" type="button" data-play-id="${hero.id}"><span>▶</span>${playing ? '正在播放' : '立即观看'}</button>
      </div>
      <div class="hero-illustration ${hero.theme === 'kaishu' ? 'kaishu-hero-art' : ''}">${heroArt}</div>
      <div class="hero-controls">
        <button type="button" class="hero-arrow" data-hero-prev aria-label="上一张">‹</button>
        <div class="hero-dots">${Array.from({ length: heroCount }, (_, index) => `<button class="hero-dot ${index === state.heroIndex ? 'active' : ''}" type="button" data-hero-index="${index}" aria-label="第 ${index + 1} 张"></button>`).join('')}</div>
        <button type="button" class="hero-arrow" data-hero-next aria-label="下一张">›</button>
      </div>
    </article>
  `;
}

function renderEpisodeCard(episode) {
  const showTags = state.activeCategory === 'hot';
  const playbackTitle = `${episode.title} · 第1集`;
  const coverVisual = episode.coverImage
    ? `<img class="cover-image" src="${esc(episode.coverImage)}" alt="${esc(episode.title)}封面" />`
    : `<div class="cover-pattern"><span>${esc(episode.label)}</span><strong>${esc(episode.title.split(' · ')[0])}</strong></div>`;
  return `
    <article class="episode-card" data-card-playback data-series="${esc(episode.title)}" data-playback-title="${esc(playbackTitle)}" tabindex="0" role="link" aria-label="播放${esc(episode.title)}">
      <div class="episode-cover cover-art ${episode.coverImage ? 'has-image' : ''}" style="${coverStyle(episode.palette)}">
        ${coverVisual}
        <span class="episode-badge ${episode.isNew ? 'new' : episode.badge === 'VIP' ? 'vip' : 'free'}">${episode.isNew ? '上新' : esc(episode.badge)}</span>
        <div class="cover-stats"><span>▷ ${formatPlayCount(episode.plays)}</span><span>评论 ${formatPlayCount(episode.comments)}</span><span>♡ ${formatPlayCount(episode.favorites)}</span></div>
      </div>
      <div class="episode-info"><h3>${esc(episode.title)}</h3>${showTags ? `<div class="episode-tags">${episode.tags.slice(0, 2).map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>` : ''}</div>
    </article>
  `;
}

function renderContent() {
  const pack = getPack();
  const currentGradeIndex = gradesForData.indexOf(state.activeGrade);
  const recommendedGrade = state.activeGrade === '全年级' || state.activeGrade === '六年级'
    ? '四年级'
    : gradesForData[currentGradeIndex + 1] || '四年级';
  const recommendedPack = getPack(state.activeCategory, recommendedGrade);
  $('#content').innerHTML = `
    <div class="episode-grid">${renderHero(pack.heroes[state.heroIndex], pack.heroes.length, true)}${pack.episodes.map(renderEpisodeCard).join('')}</div>
    <div class="grade-divider"><span>当前年级暂无更多合集，下方为您推荐可能感兴趣的其他内容。</span></div>
    <div class="other-grade-heading"><strong>其他年级推荐</strong><span>${esc(recommendedGrade)}</span></div>
    <div class="episode-grid other-grade-grid">${recommendedPack.episodes.slice(0, 4).map(renderEpisodeCard).join('')}</div>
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
  $('#app-shell').classList.toggle('story-theme', state.activeCategory === 'story');
  renderTopbar();
  renderSubnav();
  renderContent();
  renderModal();
}

function startPlayback(id) {
  const pack = getPack();
  const remembered = pack.episodes.find((episode) => episode.id === state.lastWatchedEpisodeId);
  const requested = pack.episodes.find((episode) => episode.id === id);
  const episode = remembered || requested || pack.episodes[0];
  state.selectedEpisode = episode.id;
  state.playingEpisodeId = episode.id;
  state.lastWatchedEpisodeId = episode.id;
  writeLastWatched(episode.id);
  render();
  showToast(remembered ? `继续播放：${episode.title}` : `开始播放：${episode.title}`);
}

function handleClick(event) {
  const card = event.target.closest('[data-card-playback]');
  if (card) {
    const params = new URLSearchParams({ series: card.dataset.series, title: card.dataset.playbackTitle });
    window.location.href = `playback.html?${params.toString()}`;
    return;
  }

  const landing = event.target.closest('[data-landing-page]');
  if (landing && !event.target.closest('[data-play-id], [data-hero-prev], [data-hero-next], [data-hero-index]')) {
    window.location.href = landing.dataset.landingPage;
    return;
  }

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
    startPlayback(id);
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

}

document.addEventListener('keydown', (event) => {
  const card = event.target.closest('[data-card-playback]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    card.click();
  }
});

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
