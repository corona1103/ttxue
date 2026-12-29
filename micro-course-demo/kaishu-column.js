const playbackUrl = (title, series, kind = 'episode') => `playback.html?kind=${encodeURIComponent(kind)}&series=${encodeURIComponent(series)}&title=${encodeURIComponent(title)}`;

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-playback]');
  if (!target) return;
  event.preventDefault();
  window.location.href = playbackUrl(target.dataset.playback, target.dataset.series, target.dataset.kind || 'video');
});
