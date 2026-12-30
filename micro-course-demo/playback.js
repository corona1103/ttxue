const params = new URLSearchParams(window.location.search);
const title = params.get('title') || '神奇图书馆 · 第1集';
const series = params.get('series') || '神奇图书馆';
const kind = params.get('kind') || 'episode';
const $ = (selector) => document.querySelector(selector);
const cleanTitle = title.split('·')[0].trim();

$('#series-title').textContent = series;
$('#episode-label').textContent = kind === 'video' ? '入驻口播　| 30秒特别视频' : '第1集　| 更新至第30集';
$('#stage-series').textContent = series;
$('#stage-title').innerHTML = cleanTitle.includes(' ') ? cleanTitle.replace(' ', '<br />') : cleanTitle;
$('#graph-label').textContent = kind === 'video' ? '凯叔讲故事 · 入驻口播' : `${series} · 故事知识点`;
document.title = `天天学｜${title}`;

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
  $('#watch-stage').classList.toggle('is-playing', playing);
  $('#play-button').innerHTML = `<span>${playing ? 'Ⅱ' : '▶'}</span>`;
  $('#adventure-button').innerHTML = `<span>${playing ? 'Ⅱ' : '✦'}</span>${playing ? '暂停播放' : '开启故事吧'}`;
  $('#control-button').textContent = playing ? 'Ⅱ' : '▶';
  $('#playing-label').textContent = playing ? '正在播放 · Mock 视频' : '点击播放 · Mock 视频';
  $('#progress-bar').style.width = `${progress}%`;
  $('#control-progress').style.width = `${progress}%`;
  $('#time-label').textContent = `00:${String(Math.floor(progress * 3.6)).padStart(2, '0')}`;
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
$('#adventure-button').addEventListener('click', togglePlayback);
$('#control-button').addEventListener('click', togglePlayback);
$('#vertical-video').addEventListener('click', (event) => { if (!event.target.closest('button')) togglePlayback(); });
$('#vertical-video').addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); togglePlayback(); } });
$('#series-switcher').addEventListener('click', () => { progress = 0; playing = false; $('#episode-label').textContent = '第2集　| 更新至第30集'; renderPlayback(); showToast(`切换至：${series} · 第2集`); });
document.addEventListener('click', (event) => { const target = event.target.closest('[data-feedback]'); if (target) showToast(target.dataset.feedback); });
renderPlayback();
