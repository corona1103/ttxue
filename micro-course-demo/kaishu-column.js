const playbackUrl = (title, series, kind = 'episode') => `playback.html?kind=${encodeURIComponent(kind)}&series=${encodeURIComponent(series)}&title=${encodeURIComponent(title)}`;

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
  inlineButton.innerHTML = `<span>${inlinePlaying ? 'Ⅱ' : '▶'}</span><b>${inlinePlaying ? '播放中' : '播放入驻口播'}</b>`;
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
