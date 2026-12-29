const params = new URLSearchParams(window.location.search);
const title = params.get('title') || '神奇图书馆 · 第1集';
const series = params.get('series') || '凯叔讲故事';
const kind = params.get('kind') || 'episode';
const $ = (selector) => document.querySelector(selector);

$('#episode-title').textContent = title;
$('#episode-series').textContent = series;
$('#stage-series').textContent = series;
$('#stage-title').textContent = title.split('·')[0].trim();
$('#kind-label').textContent = kind === 'video' ? '正在播放 · 入驻口播' : '正在播放 · 剧集';
document.title = `天天学｜${title}`;

const backLink = $('#back-link');
backLink.href = kind === 'video' || series === '凯叔讲故事' ? 'kaishu-column.html' : 'kaishu-column.html';

let playing = false;
let progress = 0;
let timer;
function showToast(message) {
  const toast = $('#player-toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function renderPlayback() {
  $('#video-stage').classList.toggle('is-playing', playing);
  $('#play-button').innerHTML = `<span>${playing ? 'Ⅱ' : '▶'}</span>`;
  $('#control-button').textContent = playing ? 'Ⅱ' : '▶';
  $('#playing-label').textContent = playing ? '正在播放 Mock 视频' : '点击播放 Mock 视频';
  $('#progress-bar').style.width = `${progress}%`;
  const seconds = Math.floor(progress * 3.6);
  $('#time-label').textContent = `00:${String(seconds).padStart(2, '0')} / 06:00`;
}
function togglePlayback() {
  playing = !playing;
  clearInterval(timer);
  if (playing) {
    showToast(`开始播放：${title}`);
    timer = setInterval(() => {
      progress = Math.min(100, progress + .6);
      if (progress >= 100) { playing = false; clearInterval(timer); showToast('本集播放完成'); }
      renderPlayback();
    }, 1000);
  }
  renderPlayback();
}

$('#play-button').addEventListener('click', (event) => { event.stopPropagation(); togglePlayback(); });
$('#control-button').addEventListener('click', togglePlayback);
$('#video-stage').addEventListener('click', (event) => { if (!event.target.closest('button')) togglePlayback(); });
$('#video-stage').addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); togglePlayback(); } });
$('#next-button').addEventListener('click', () => { progress = 0; playing = false; $('#episode-title').textContent = `${series} · 第2集`; $('#stage-title').textContent = `${series} · 第2集`; renderPlayback(); showToast('已切换到下一集 Mock'); });
document.addEventListener('click', (event) => { const target = event.target.closest('[data-feedback]'); if (target) showToast(target.dataset.feedback); });
renderPlayback();
