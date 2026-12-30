const playbackUrl = (title, series, kind = 'episode') => `playback.html?kind=${encodeURIComponent(kind)}&series=${encodeURIComponent(series)}&title=${encodeURIComponent(title)}`;

const classicSeries = [
  ['数学折纸课堂', '把数学折成好玩的形状', '数学思维 · 24 集', 'cover-science'],
  ['专注力亲子课堂-林思恩', '和孩子一起练习专注', '亲子成长 · 20 集', 'cover-chinese'],
  ['声乐启蒙视频', '唱出第一首好听的歌', '艺术启蒙 · 18 集', 'cover-poem'],
  ['小猴马尼', '果园里的新朋友', '童话冒险 · 32 集', 'cover-monkey'],
  ['喵学堂', '在故事里发现小知识', '知识启蒙 · 30 集', 'cover-chinese'],
  ['小知识', '把好奇心变成发现', '科学启蒙 · 48 集', 'cover-science'],
  ['麦小米探动态漫画', '把成长讲成一场冒险', '成长故事 · 24 集', 'cover-comic'],
  ['口袋神探动态漫画', '一起破解身边的小谜案', '推理冒险 · 36 集', 'cover-monkey'],
  ['大唐诗课', '诗最初的模样', '诗词人文 · 36 集', 'cover-poem'],
  ['薛兆丰经济学', '给孩子的财富第一课', '财商启蒙 · 28 集', 'cover-science']
];

function renderClassicSeries() {
  const grid = document.querySelector('.classics-section .series-grid');
  if (!grid) return;
  grid.innerHTML = classicSeries.map(([title, subtitle, meta, cover], index) => {
    const target = playbackUrl(`${title}·第1集`, title);
    return `<article class="series-card"><a class="series-cover ${cover}" href="${target}" aria-label="播放${title}"><span>${String(index + 1).padStart(2, '0')}</span><b>${title}</b><i>${subtitle}</i></a><div class="series-info"><h3>${title}</h3><p>${meta}</p><a href="${target}">观看 <span>→</span></a></div></article>`;
  }).join('');
}

renderClassicSeries();

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-playback]');
  if (!target) return;
  event.preventDefault();
  window.location.href = playbackUrl(target.dataset.playback, target.dataset.series, target.dataset.kind || 'video');
});

const inlineVideo = document.querySelector('[data-inline-video]');
const inlineButton = document.querySelector('#inline-video-button');
const inlineStatus = document.querySelector('#inline-video-status');
const inlineProgress = document.querySelector('#inline-video-progress');
let inlinePlaying = false;
let inlineSeconds = 0;
let inlineTimer;

function renderInlineVideo() {
  if (!inlineVideo || !inlineButton) return;
  inlineVideo.classList.toggle('is-playing', inlinePlaying);
  inlineButton.innerHTML = `<span>${inlinePlaying ? 'Ⅱ' : '▶'}</span><b>${inlinePlaying ? '播放中' : '直接播放'}</b>`;
  inlineStatus.textContent = inlinePlaying ? `正在播放 · 00:${String(inlineSeconds).padStart(2, '0')} / 00:30` : '点击图片播放 · 00:30';
  if (inlineProgress) inlineProgress.style.width = `${(inlineSeconds / 30) * 100}%`;
}

function toggleInlineVideo() {
  if (!inlineVideo) return;
  inlinePlaying = !inlinePlaying;
  clearInterval(inlineTimer);
  if (inlinePlaying) {
    inlineTimer = setInterval(() => {
      inlineSeconds = Math.min(30, inlineSeconds + 1);
      if (inlineSeconds >= 30) { inlinePlaying = false; clearInterval(inlineTimer); }
      renderInlineVideo();
    }, 1000);
  }
  renderInlineVideo();
}

inlineButton?.addEventListener('click', (event) => { event.stopPropagation(); toggleInlineVideo(); });
inlineVideo?.addEventListener('click', (event) => { if (!event.target.closest('button')) toggleInlineVideo(); });
renderInlineVideo();
