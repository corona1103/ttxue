const videos = [
  { id: '333993-238826-1790784113163886105', title: '西瓜博士的原型真狗给大家见个面吧', business: '短视频大赛', producer: '个人创作者', author: { name: '龚明宣', id: 'u_102938' }, reviewer: '张审核', submittedAt: '2026-10-30 14:42', status: 'pending', duration: '00:28', scene: '宠物日常', ai: { risk: '低风险', reason: '未提供 AI 机器审核标签', tags: ['画面清晰', '无敏感内容'], safety: '通过', rules: 0 }, reviewTags: ['集团机审:通过', '安全风控:通过', '人工驳回说明:无'], specialTags: ['待关注'], authorTags: ['待关注'], workTags: [], finalResult: '待人工确认', finalBy: '—', finalAt: '—', reasons: [] },
  { id: '19cfb5da6c11439589d31602e980157d', title: '一個被芽坑带走的国君', business: '创作者中心', producer: '机构账号', author: { name: '历史小课堂', id: 'org_403592' }, reviewer: '李安全', submittedAt: '2026-10-30 13:26', status: 'approved', duration: '00:42', scene: '历史故事', ai: { risk: '低风险', reason: '模型检测未发现违规内容', tags: ['知识科普', '音画同步'], safety: '通过', rules: 0 }, reviewTags: ['集团机审:通过', '安全风控:通过', '人工驳回说明:无'], specialTags: ['优质'], authorTags: ['优质'], workTags: [], finalResult: '已通过', finalBy: '李安全', finalAt: '2026-10-30 14:11', reasons: [] },
  { id: 'a37e2cd11b7f4d14b45c9e14c60d7b8a', title: '你那里的秋天是什么样', business: '短视频大赛', producer: '个人创作者', author: { name: '秋日来信', id: 'u_778812' }, reviewer: '张审核', submittedAt: '2026-10-30 12:08', status: 'rejected', duration: '01:05', scene: '生活记录', ai: { risk: '中风险', reason: '检测到疑似外部平台水印', tags: ['外部水印', '需人工复核'], safety: '需关注', rules: 1 }, reviewTags: ['集团机审:风险', '安全风控:需关注', '人工驳回说明:有', 'P1:版权风险'], specialTags: ['存疑', '提醒'], authorTags: ['提醒-不通过率高'], workTags: ['存疑'], finalResult: '已驳回', finalBy: '张审核', finalAt: '2026-10-30 13:02', reasons: ['存在其他平台水印', '请补充原创声明'] },
  { id: 'b7d09f31e78b4a8e9050c8f152b1c2d3', title: '把春天装进一杯茶里', business: '创作者中心', producer: '官方账号', author: { name: '茶里春风', id: 'official_0088' }, reviewer: '李安全', submittedAt: '2026-10-29 18:54', status: 'approved', duration: '00:36', scene: '美食生活', ai: { risk: '低风险', reason: '画面与音频内容均通过模型检测', tags: ['食品安全', '画面合规'], safety: '通过', rules: 0 }, reviewTags: ['集团机审:通过', '安全风控:通过', '人工驳回说明:无'], specialTags: ['优质'], authorTags: ['优质'], workTags: [], finalResult: '已通过', finalBy: '李安全', finalAt: '2026-10-30 09:16', reasons: [] }
];

const imageTextItems = [
  { id: 'it_20261125001', contentType: 'video', title: '孩子为什么总是拖延写作业？', coverTheme: 'study', business: '创作者上传', producer: '个人创作者', author: { name: '成长观察室', id: 'u_210381' }, reviewer: '张审核', submittedAt: '2026-11-25 15:18', status: 'pending', ai: { risk: '中风险', reason: '标题与封面组合疑似存在营销导流表达，需要人工确认内容是否具有明确课程推广意图。', tags: ['疑似营销导流', '标题需复核'], safety: '需关注', rules: 2 }, reviewTags: ['集团机审:风险', '安全风控:需关注', 'P2:广告导流'], finalResult: '待人工确认', finalBy: '—', finalAt: '—', reasons: [] },
  { id: 'it_20261125002', contentType: 'collection', title: '三分钟看懂浮力：阿基米德原理', coverTheme: 'science', business: '创作者上传', producer: '机构账号', author: { name: '理科小讲堂', id: 'org_520019' }, reviewer: '李安全', submittedAt: '2026-11-25 14:52', status: 'approved', ai: { risk: '低风险', reason: '标题和封面图未发现违规或误导性表达。', tags: ['知识科普', '画面合规'], safety: '通过', rules: 0 }, reviewTags: ['集团机审:通过', '安全风控:通过'], finalResult: '已通过', finalBy: '李安全', finalAt: '2026-11-25 15:06', reasons: [] },
  { id: 'it_20261125003', contentType: 'video', title: '这5个学习方法，考试前一定要收藏', coverTheme: 'tips', business: 'aigc量产', producer: '个人创作者', author: { name: '高效学习社', id: 'u_883012' }, reviewer: '张审核', submittedAt: '2026-11-25 13:41', status: 'rejected', ai: { risk: '高风险', reason: '封面出现夸张承诺式文案，标题存在明显效果保证倾向。', tags: ['夸张承诺', '封面文案风险'], safety: '需关注', rules: 1 }, reviewTags: ['集团机审:风险', '安全风控:需关注', 'P1:知识明显错误', '人工驳回说明:有'], finalResult: '已驳回', finalBy: '张审核', finalAt: '2026-11-25 14:02', reasons: ['封面文案存在夸张承诺', '请修改标题和封面后重新提交'] },
  { id: 'it_20261125004', contentType: 'collection', title: '春日便当：低脂高蛋白搭配', coverTheme: 'food', business: '创作者上传', producer: '官方账号', author: { name: '天天学食堂', id: 'official_0112' }, reviewer: '李安全', submittedAt: '2026-11-25 12:29', status: 'pending', ai: { risk: '低风险', reason: '标题和封面图通过初步检测，等待人工确认。', tags: ['食品安全', '画面清晰'], safety: '通过', rules: 0 }, reviewTags: ['集团机审:通过', '安全风控:通过'], finalResult: '待人工确认', finalBy: '—', finalAt: '—', reasons: [] }
];

const episodeCatalog = [
  { id: 'episode_time_management', title: '孩子成长课 · 时间管理', coverTheme: 'study', videoIds: [videos[0].id, videos[2].id, videos[3].id] },
  { id: 'episode_history', title: '历史小课堂 · 人物故事', coverTheme: 'science', videoIds: [videos[1].id] }
];
videos.forEach((video) => {
  const episode = episodeCatalog.find((item) => item.videoIds.includes(video.id)) || episodeCatalog[0];
  video.episodeId = episode.id;
  video.coverTheme = video.coverTheme || episode.coverTheme;
});

const authorWorkLibrary = [
  { id: 'author_work_102938_02', authorId: 'u_102938', title: '写给总是拖延的孩子：先做五分钟', status: 'approved', finalResult: '已通过', submittedAt: '2026-10-28 16:20', coverTheme: 'study', episodeTitle: '孩子成长课 · 时间管理' },
  { id: 'author_work_102938_03', authorId: 'u_102938', title: '如何把大目标拆成小步骤', status: 'pending', finalResult: '审核中', submittedAt: '2026-10-27 10:12', coverTheme: 'science', episodeTitle: '孩子成长课 · 时间管理' },
  { id: 'author_work_102938_04', authorId: 'u_102938', title: '陪孩子建立自己的学习节奏', status: 'offline', finalResult: '已下架', submittedAt: '2026-10-22 09:35', coverTheme: 'food', episodeTitle: '孩子成长课 · 时间管理' }
];

const relatedReviews = [
  { id: 'related_u_102938', author: { name: '龚明宣', id: 'u_102938' }, submittedAt: '2026-12-17 15:26', status: 'pending', reviewer: '张审核', ai: { risk: '低风险', reason: '检测到作者更新了 2 条内容：新增 1 条视频，修改 1 条合集封面标题。建议人工确认更新后的表达与封面是否安全。', tags: ['新增内容', '封面修改', '无明显风险'] }, items: [
    { id: 'related_video_001', type: 'video', title: '西瓜博士的原型真狗给大家见个面吧', coverTheme: 'food', order: 1, status: 'modifying', changeType: 'modified', changeLabel: '视频封面已修改' },
    { id: 'related_collection_001', type: 'collection', title: '孩子成长课 · 时间管理', coverTheme: 'study', order: 2, status: 'pending', changeType: 'added', changeLabel: '新增合集', collectionVideos: [
      { id: 'related_collection_001_video_001', type: 'video', title: '西瓜博士的原型真狗给大家见个面吧', coverTheme: 'food', status: 'modifying', changeType: 'modified', changeLabel: '视频封面已修改' },
      { id: 'related_collection_001_video_002', type: 'video', title: '写给总是拖延的孩子：先做五分钟', coverTheme: 'science', status: 'approved', changeType: '', changeLabel: '' },
      { id: 'related_collection_001_video_003', type: 'video', title: '如何把大目标拆成小步骤', coverTheme: 'tips', status: 'rejected', changeType: '', changeLabel: '' }
    ] },
    { id: 'related_video_002', type: 'video', title: '写给总是拖延的孩子：先做五分钟', coverTheme: 'science', order: 3, status: 'approved', changeType: '', changeLabel: '' },
    { id: 'related_video_003', type: 'video', title: '如何把大目标拆成小步骤', coverTheme: 'tips', order: 4, status: 'rejected', changeType: '', changeLabel: '' }
  ] },
  { id: 'related_org_520019', author: { name: '理科小讲堂', id: 'org_520019' }, submittedAt: '2026-12-17 11:08', status: 'pending', reviewer: '李安全', ai: { risk: '中风险', reason: '检测到作者修改了 1 条视频标题和 1 张合集封面，存在标题表述增强，需要人工复核。', tags: ['标题修改', '合集封面修改', '需人工复核'] }, items: [
    { id: 'related_collection_002', type: 'collection', title: '三分钟看懂浮力：阿基米德原理', coverTheme: 'science', order: 1, status: 'modifying', changeType: 'modified', changeLabel: '合集标题已修改', collectionVideos: [
      { id: 'related_collection_002_video_001', type: 'video', title: '浮力实验：为什么船能浮在水面上', coverTheme: 'study', status: 'pending', changeType: 'added', changeLabel: '新增视频' },
      { id: 'related_collection_002_video_002', type: 'video', title: '生活中的浮力现象', coverTheme: 'food', status: 'approved', changeType: '', changeLabel: '' }
    ] },
    { id: 'related_video_004', type: 'video', title: '浮力实验：为什么船能浮在水面上', coverTheme: 'study', order: 2, status: 'pending', changeType: 'added', changeLabel: '新增视频' },
    { id: 'related_video_005', type: 'video', title: '生活中的浮力现象', coverTheme: 'food', order: 3, status: 'approved', changeType: '', changeLabel: '' }
  ] }
];

const bulkCollections = Array.from({ length: 10 }, (_, index) => {
  const order = index + 1;
  const collectionId = `related_bulk_collection_${order}`;
  const primaryTheme = ['study', 'science', 'food', 'tips'][index % 4];
  const secondaryTheme = ['science', 'food', 'tips', 'study'][index % 4];
  return {
    id: collectionId,
    type: 'collection',
    title: `创作者合集 ${String(order).padStart(2, '0')} · 系列内容`,
    coverTheme: primaryTheme,
    order,
    status: order <= 2 ? 'modifying' : 'approved',
    changeType: order <= 2 ? 'modified' : '',
    changeLabel: order <= 2 ? '合集内容修改中' : '',
    collectionVideos: [
      {
        id: `${collectionId}_video_01`,
        type: 'video',
        title: `合集 ${order} · 第一个视频`,
        coverTheme: primaryTheme,
        status: order <= 2 ? 'modifying' : 'approved',
        changeType: order <= 2 ? 'modified' : '',
        changeLabel: order <= 2 ? '视频内容修改中' : ''
      },
      {
        id: `${collectionId}_video_02`,
        type: 'video',
        title: `合集 ${order} · 第二个视频`,
        coverTheme: secondaryTheme,
        status: order % 3 === 0 ? 'rejected' : 'approved',
        changeType: '',
        changeLabel: ''
      }
    ]
  };
});

const bulkVideos = bulkCollections.flatMap((collection, collectionIndex) =>
  collection.collectionVideos.map((video, videoIndex) => ({
    ...video,
    order: collectionIndex * collection.collectionVideos.length + videoIndex + 1
  }))
);

relatedReviews.push({
  id: 'related_bulk_creator',
  author: { name: '合集创作人', id: 'u_601233' },
  submittedAt: '2026-12-16 10:28',
  status: 'pending',
  reviewer: '张审核',
  ai: {
    risk: '低风险',
    reason: '该作者账号包含 10 个合集，建议按合集及视频顺序核验更新内容。',
    tags: ['多合集账号', '内容量较大', '建议批量处理']
  },
  items: [...bulkVideos, ...bulkCollections]
});

let logs = [
  { time: '2026-10-30 14:45', operator: '373834', operatorName: '张审核', type: '登录', target: '373834', result: '登录成功', status: 'approved', evidence: '—' },
  { time: '2026-10-30 14:34', operator: '403592', operatorName: '李安全', type: '登录', target: '403592', result: '登录成功', status: 'approved', evidence: '—' },
  { time: '2026-10-30 14:11', operator: '402797', operatorName: '李安全', type: '视频审核', target: '视频 #19cfb5da6c11439589d31602e980157d', result: '已通过', status: 'approved', evidence: '审核记录 · 提交时快照' },
  { time: '2026-10-30 13:18', operator: '402797', operatorName: '李安全', type: '视频审核', target: '视频 #a37e2cd11b7f4d14b45c9e14c60d7b8a', result: '待审核 → 已通过', status: 'approved', evidence: '首次审核 · AI 结果通过' },
  { time: '2026-10-30 13:02', operator: '402797', operatorName: '张审核', type: '改判', target: '视频 #a37e2cd11b7f4d14b45c9e14c60d7b8a', result: '已通过 → 已驳回', status: 'rejected', evidence: '外部平台水印 · 人工备注' },
  { time: '2026-10-30 11:42', operator: '401108', operatorName: '王复核', type: '改判', target: '视频 #a37e2cd11b7f4d14b45c9e14c60d7b8a', result: '已驳回 → 已通过', status: 'approved', evidence: '补充版权证明 · 二次复核' },
  { time: '2026-10-30 10:26', operator: '402797', operatorName: '张审核', type: '改判', target: '视频 #b7d09f31e78b4a8e9050c8f152b1c2d3', result: '通过 → 已通过', status: 'approved', evidence: '补充原创声明' }
];

let selectedId = videos[0].id;
let filteredVideos = [...videos];
let selectedImageTextId = imageTextItems[imageTextItems.length - 1].id;
let filteredImageTextItems = [...imageTextItems].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
let currentView = 'queue';
let selectedIds = new Set();
let selectedAuthorId = videos[0].author.id;
let selectedAuthorWorkIds = new Set();
let selectedRelatedId = relatedReviews[0].id;
let selectedRelatedItemIds = new Set();
let filteredRelatedReviews = [...relatedReviews];
let pendingEpisodeRejectId = '';
let batchAction = 'approve';
let currentLogGroups = new Map();
let activeLogGroupId = '';
let activeLogPage = 1;
const LOG_PAGE_SIZE = 10;
const authorTagOptions = ['高危-恶意投稿', '提醒-不通过率高', '待关注', '优质'];
const workTagOptions = ['存疑'];
const qualityRejectOptions = [
  { level: 'P0', name: '严重质量问题', tags: ['内容不完整', '叙事无头无尾', '视频时长异常', '知识明显错误', '音频缺失/丢音/双音轨', '音画严重不一致'] },
  { level: 'P1', name: '主要质量问题', tags: ['角色音色串用', '人物形象漂移', '人物重复', '字幕与台词不一致', 'BGM 过响', '画面卡顿', '转场异常', '上下文衔接错误', '知识点不完整'] },
  { level: 'P2', name: '一般质量问题', tags: ['字幕黑框/灰带/双层字幕', '画面黑边', '手部异常', '局部画面崩坏', '低频无关音频'] },
  { level: 'P3', name: '其他问题', tags: ['其他内容质量问题', '自定义'] }
];
const qualityTagOptions = qualityRejectOptions.flatMap((group) => group.tags.map((tag) => ({ value: `${group.level}:${tag}`, label: tag, level: group.level })));
const qualityTagMap = new Map(qualityTagOptions.map((option) => [option.value, option]));

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const statusLabel = { pending: '待审核', approved: '已通过', rejected: '已驳回', offline: '已下架' };
const relatedStatusLabel = { pending: '审核中', rejected: '驳回', approved: '通过', modifying: '修改审核中' };
const imageTextTypeLabel = { video: '视频封面标题', collection: '合集封面标题' };
const statusClass = (status) => status === 'pending' ? 'pending' : status === 'rejected' ? 'rejected' : status === 'offline' ? 'offline' : 'approved';
const relatedStatusClass = (status) => status === 'rejected' ? 'rejected' : status === 'approved' ? 'approved' : status === 'modifying' ? 'modifying' : 'pending';
const demoVideoSource = window.location.pathname.includes('/ttxue/') ? '../product-ops-demo/video-preview.mp4' : '../ttxue/product-ops-demo/video-preview.mp4';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
const getQualityTags = (video) => Array.isArray(video.qualityTags) ? video.qualityTags : [];
const formatQualityTag = (tag) => { const option = qualityTagMap.get(tag); return option ? `${option.level} · ${option.label}` : tag; };
const qualityReasonItems = (video) => getQualityTags(video).map((tag) => `内容质量 · ${formatQualityTag(tag)}${tag === 'P3:自定义' && video.qualityCustomReason ? `：${video.qualityCustomReason}` : ''}`);
function syncQualityReviewTags(video) { video.reviewTags = video.reviewTags.filter((tag) => !tag.startsWith('内容质量审核:')); getQualityTags(video).forEach((tag) => video.reviewTags.push(`内容质量审核:${tag}`)); }
function renderQualityRejectFields(video) {
  const selectedTags = getQualityTags(video);
  const groups = qualityRejectOptions.map((group) => `<div class="quality-option-group"><strong><span class="quality-level quality-level-${group.level.toLowerCase()}">${group.level}</span>${group.name}</strong><div class="quality-option-list">${group.tags.map((tag) => { const value = `${group.level}:${tag}`; return `<label class="quality-check"><input type="checkbox" name="qualityRejectTag" value="${escapeHtml(value)}" ${selectedTags.includes(value) ? 'checked' : ''} /><span>${escapeHtml(tag)}</span></label>`; }).join('')}</div></div>`).join('');
  return `<div class="quality-reject-section"><div class="reason-label">内容质量问题（可多选）</div><div class="multi-select quality-reject-select" id="qualityRejectSelect"><button class="multi-select-trigger" id="qualityRejectTrigger" type="button" aria-expanded="false">${selectedTags.length ? `已选 ${selectedTags.length} 项` : '选择内容质量问题'} <span>⌄</span></button><div class="multi-select-menu quality-reject-menu" id="qualityRejectMenu" hidden>${groups}</div></div><input id="qualityCustomReason" class="quality-custom-input" type="text" placeholder="选择 P3 · 自定义后填写具体内容" value="${escapeHtml(video.qualityCustomReason || '')}" ${selectedTags.includes('P3:自定义') ? '' : 'hidden'} /></div>`;
}

function renderVideoList() {
  const list = $('#videoList');
  $('#resultCount').textContent = `${filteredVideos.length} 条`;
  $('#queueCount').textContent = videos.filter((video) => video.status === 'pending').length;
  if (!filteredVideos.length) {
    list.innerHTML = '<div class="empty-state">没有匹配的视频<br>请调整筛选条件后重试</div>';
    return;
  }
  list.innerHTML = filteredVideos.map((video) => `
    <article class="video-item ${video.id === selectedId ? 'is-selected' : ''}" data-video-id="${video.id}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(video.title)}">
      <div class="video-item-top"><div class="video-item-heading"><input class="video-select" type="checkbox" data-select-video="${video.id}" ${selectedIds.has(video.id) ? 'checked' : ''} aria-label="选择 ${escapeHtml(video.title)}" /><div class="video-item-title">${escapeHtml(video.title)}</div></div><div class="video-item-statuses">${video.workTags.includes('存疑') ? '<span class="work-status-pill">存疑</span>' : ''}<span class="status-pill ${statusClass(video.status)}">${statusLabel[video.status]}</span></div></div>
      <div class="video-item-meta">${escapeHtml(video.submittedAt)} · ${escapeHtml(video.producer)}</div>
      <div class="video-item-author">作者：${escapeHtml(video.author.name)} <span>${escapeHtml(video.author.id)}</span>${video.authorTags.length ? `<span class="author-tag-inline">${video.authorTags.map((tag) => escapeHtml(tag)).join(' · ')}</span>` : ''}</div>
      <div class="video-item-id">视频 #${escapeHtml(video.id)}</div>
    </article>`).join('');
  $$('.video-item[data-video-id]').forEach((item) => {
    item.addEventListener('click', (event) => { if (!event.target.closest('.video-select')) selectVideo(item.dataset.videoId); });
    item.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') selectVideo(item.dataset.videoId); });
  });
  $$('.video-select').forEach((checkbox) => checkbox.addEventListener('click', (event) => event.stopPropagation()));
  $$('.video-select').forEach((checkbox) => checkbox.addEventListener('change', () => { toggleSelection(checkbox.dataset.selectVideo, checkbox.checked); }));
  updateBatchToolbar();
}

function renderVideoStage(video) {
  if (!video) {
    $('#videoStage').innerHTML = '<div class="empty-state">暂无视频预览</div>';
    return;
  }
  $('#videoStage').innerHTML = `
    <div class="video-art theme-${escapeHtml(video.coverTheme || 'study')}"><div class="video-art-lines"></div></div>
    <div class="video-cover-badge">视频封面图 · 16:9</div>
    <div class="video-overlay"><h2>${escapeHtml(video.title)}</h2><p>${escapeHtml(video.business)} · ${escapeHtml(video.id)}</p><p class="video-author-line">作者：${escapeHtml(video.author.name)} · ${escapeHtml(video.author.id)}</p></div>
    <div class="video-center-copy"><div class="play-circle">▶</div><strong>${escapeHtml(video.scene)} · 固定占位画面</strong><small>此处模拟视频播放区域</small></div>
    <div class="video-controls"><div class="progress"><span></span></div><div class="controls-row"><div class="controls-left"><span class="control-play">▶</span><span>0:00 / ${escapeHtml(video.duration)}</span></div><span>◉　⛶　⋮</span></div></div>`;
}

function getEpisodeVideos(video) {
  const episode = episodeCatalog.find((item) => item.id === video?.episodeId) || episodeCatalog[0];
  return { episode, videos: episode.videoIds.map((id) => videos.find((item) => item.id === id)).filter(Boolean) };
}

function renderEpisodeInfo(video) {
  const container = $('#episodeInfo');
  if (!container || !video) return;
  const { episode, videos: episodeVideos } = getEpisodeVideos(video);
  const groupRejected = episodeVideos.length > 0 && episodeVideos.every((item) => item.groupRejectLocked);
  container.innerHTML = `
    <div class="episode-info-head"><div><span class="eyebrow">EPISODE INFO</span><h2>剧集信息</h2><strong>${escapeHtml(episode.title)}</strong></div><button class="danger-outline-button" id="rejectEpisode" type="button" ${groupRejected ? 'disabled' : ''}>${groupRejected ? '整组已驳回' : '整组驳回'}</button></div>
    <div class="episode-video-list"><div class="episode-video-item episode-collection-item"><span class="episode-index">合集</span><span class="episode-thumb theme-${escapeHtml(episode.coverTheme)}"></span><span class="episode-video-copy"><strong>${escapeHtml(episode.title)}</strong><small>剧集封面 · ${episodeVideos.length} 条视频</small></span></div>${episodeVideos.map((item, index) => `<button class="episode-video-item ${item.id === video.id ? 'is-current' : ''}" data-episode-video-id="${item.id}" type="button"><span class="episode-index">${index + 1}</span><span class="episode-thumb theme-${escapeHtml(item.coverTheme || episode.coverTheme)}"></span><span class="episode-video-copy"><strong>${escapeHtml(item.title)}</strong><small>${item.status === 'rejected' && item.groupRejectLocked ? '整组驳回 · 需修改后重新提审' : statusLabel[item.status]}</small></span></button>`).join('')}</div>`;
  $('#rejectEpisode').addEventListener('click', () => openEpisodeRejectModal(episode.id));
  $$('[data-episode-video-id]').forEach((item) => item.addEventListener('click', () => selectVideo(item.dataset.episodeVideoId)));
}

function renderInsight(video) {
  if (!video) { $('#insightColumn').innerHTML = ''; return; }
  const displayedReasons = [...video.reasons, ...qualityReasonItems(video).filter((reason) => !video.reasons.includes(reason))];
  const reasons = displayedReasons.length ? displayedReasons.map((reason) => `<div class="reason-item">${escapeHtml(reason)}</div>`).join('') : '<div class="ai-message">请选择预置原因，或补充自定义说明</div>';
  const actionArea = video.status === 'pending' ? `
    <form class="reject-form" id="rejectForm">
      <label class="reason-label" for="rejectPreset">驳回理由</label>
      <select id="rejectPreset"><option value="">选择常用理由</option><option value="存在外部平台水印">存在外部平台水印</option><option value="内容与标题不符">内容与标题不符</option><option value="疑似重复投稿">疑似重复投稿</option><option value="素材版权信息不完整">素材版权信息不完整</option></select>
      <input id="rejectReason" type="text" placeholder="补充具体说明（可选）" />
      ${renderQualityRejectFields(video)}
      <div class="review-actions"><button class="approve-button" id="approveVideo" type="button">✓ 通过</button><button class="confirm-reject" type="submit">× 驳回</button></div>
    </form>` : `<div class="review-actions"><button class="ghost-button" type="button" disabled>本轮已完成审核</button></div>`;
  const authorTags = authorTagOptions.map((tag) => `<button class="tag-toggle ${video.authorTags.includes(tag) ? 'is-active' : ''}" data-tag-type="author" data-tag-value="${escapeHtml(tag)}" type="button">${video.authorTags.includes(tag) ? '✓ ' : '+ '}${escapeHtml(tag)}</button>`).join('');
  const workTags = workTagOptions.map((tag) => `<button class="tag-toggle ${video.workTags.includes(tag) ? 'is-active' : ''}" data-tag-type="work" data-tag-value="${escapeHtml(tag)}" type="button">${video.workTags.includes(tag) ? '✓ ' : '+ '}${escapeHtml(tag)}</button>`).join('');
  $('#insightColumn').innerHTML = `
    <section class="insight-card"><h3>当前最终结果 <span>${statusLabel[video.status]}</span></h3><div class="card-rule"></div><div class="result-detail"><strong>${escapeHtml(video.finalResult)}</strong><br>${escapeHtml(video.finalBy)} · ${escapeHtml(video.finalAt)}<br><span>${video.groupRejectLocked ? '剧集整组驳回，修改后重新提审，不支持直接改为上架' : video.status === 'rejected' ? '可重新提交，需补充整改说明' : video.status === 'approved' ? '审核结论已生效' : '等待人工审核结论'}</span></div></section>
    <section class="insight-card"><h3>集团安审 <span>${video.ai.rules}</span></h3><div class="card-rule"></div><div class="ai-message">${escapeHtml(video.ai.reason)}</div><div class="ai-tag-row">${video.ai.tags.map((tag) => `<span class="ai-tag">${escapeHtml(tag)}</span>`).join('')}</div></section>
    <section class="insight-card"><h3>业务风控 <span>AI 机器审核</span></h3><div class="card-rule"></div><div class="risk-state"><strong>${escapeHtml(video.ai.safety)}</strong><small>命中 ${video.ai.rules} 条规则</small></div></section>
    <section class="insight-card"><h3>驳回原因 <span>${video.reasons.length}</span></h3><div class="card-rule"></div><div class="reason-list">${reasons}</div>${actionArea}</section>
    <section class="insight-card tag-card"><h3>作者 / 作品标签 <span>可编辑</span></h3><div class="card-rule"></div><div class="tag-section-title">作者标签</div><div class="tag-toggle-list">${authorTags}</div><div class="tag-section-title">作品标签</div><div class="tag-toggle-list">${workTags}</div></section>`;
  bindReviewActions(video);
  bindTagActions(video);
}

function renderQueue() {
  renderVideoList();
  const selected = videos.find((video) => video.id === selectedId) || filteredVideos[0];
  if (selected && selected.id !== selectedId) selectedId = selected.id;
  renderVideoStage(selected);
  renderEpisodeInfo(selected);
  renderInsight(selected);
}

function selectVideo(id) { selectedId = id; renderQueue(); }

function openEpisodeRejectModal(episodeId) {
  const episode = episodeCatalog.find((item) => item.id === episodeId);
  if (!episode) return;
  pendingEpisodeRejectId = episodeId;
  $('#episodeRejectTitle').textContent = episode.title;
  $('#episodeRejectReason').value = '';
  $('#episodeRejectModal').hidden = false;
}

function closeEpisodeRejectModal() { $('#episodeRejectModal').hidden = true; pendingEpisodeRejectId = ''; }

function executeEpisodeReject() {
  const reason = $('#episodeRejectReason').value.trim();
  const episode = episodeCatalog.find((item) => item.id === pendingEpisodeRejectId);
  if (!episode) return;
  if (!reason) { showToast('请填写整组驳回理由'); return; }
  const episodeVideos = episode.videoIds.map((id) => videos.find((video) => video.id === id)).filter(Boolean);
  episodeVideos.forEach((video) => {
    const previous = video.finalResult || '待审核';
    video.status = 'rejected'; video.finalResult = '已驳回'; video.finalBy = '张审核'; video.finalAt = '刚刚'; video.reasons = [reason]; video.qualityTags = []; video.qualityCustomReason = ''; video.groupRejectLocked = true; syncQualityReviewTags(video);
    video.reviewTags = video.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); video.reviewTags.push('人工驳回说明:有');
    addLog(video, `${previous} → 已驳回`, '剧集审核', `整组驳回 · ${reason}`);
  });
  closeEpisodeRejectModal();
  renderQueue();
  renderLogs();
  showToast(`剧集已整组驳回，共 ${episodeVideos.length} 条视频`);
}

function renderImageTextList() {
  const list = $('#imageTextList');
  $('#imageTextResultCount').textContent = `${filteredImageTextItems.length} 条`;
  $('#imageTextCount').textContent = imageTextItems.filter((item) => item.status === 'pending').length;
  if (!filteredImageTextItems.length) {
    list.innerHTML = '<div class="empty-state">没有匹配的图文内容<br>请调整筛选条件后重试</div>';
    return;
  }
  list.innerHTML = filteredImageTextItems.map((item) => `
    <article class="video-item ${item.id === selectedImageTextId ? 'is-selected' : ''}" data-image-text-id="${item.id}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(item.title)}">
      <div class="video-item-top"><div class="video-item-heading"><div class="video-item-title">${escapeHtml(item.title)}</div></div><div class="video-item-statuses"><span class="content-type-pill">${escapeHtml(imageTextTypeLabel[item.contentType])}</span><span class="status-pill ${statusClass(item.status)}">${statusLabel[item.status]}</span></div></div>
      <div class="video-item-meta">${escapeHtml(item.submittedAt)} · ${escapeHtml(item.producer)}</div>
      <div class="video-item-author">作者：${escapeHtml(item.author.name)} <span>${escapeHtml(item.author.id)}</span></div>
      <div class="video-item-id">图文 #${escapeHtml(item.id)}</div>
    </article>`).join('');
  $$('.video-item[data-image-text-id]').forEach((item) => {
    item.addEventListener('click', () => selectImageText(item.dataset.imageTextId));
    item.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') selectImageText(item.dataset.imageTextId); });
  });
}

function renderImageTextStage(item) {
  if (!item) {
    $('#imageTextStage').innerHTML = '<div class="empty-state">暂无图文预览</div>';
    return;
  }
  const typeLabel = imageTextTypeLabel[item.contentType];
  const typeCode = item.contentType === 'collection' ? 'COLLECTION COVER TITLE' : 'VIDEO COVER TITLE';
  const titleLabel = item.contentType === 'collection' ? '合集封面标题' : '视频封面标题';
  $('#imageTextStage').innerHTML = `
    <div class="image-text-cover theme-${escapeHtml(item.coverTheme)}"><div class="cover-glow"></div><div class="cover-grid"></div><div class="cover-copy"><small>天天学 · ${typeCode}</small><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(typeLabel)} · 用户修改后的封面图</span></div></div>
    <div class="image-text-title"><span>${escapeHtml(titleLabel)}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.business)} · ${escapeHtml(item.id)}</small></div>`;
}

function renderImageTextInsight(item) {
  if (!item) { $('#imageTextInsightColumn').innerHTML = ''; return; }
  const reasons = item.reasons.length ? item.reasons.map((reason) => `<div class="reason-item">${escapeHtml(reason)}</div>`).join('') : '<div class="ai-message">请选择驳回理由并补充具体说明</div>';
  const actionArea = item.status === 'pending' ? `
    <form class="reject-form" id="imageTextRejectForm">
      <label class="reason-label" for="imageTextRejectPreset">驳回理由（必选）</label>
      <select id="imageTextRejectPreset"><option value="">选择驳回理由</option><option value="标题与内容不符">标题与内容不符</option><option value="封面图存在违规元素">封面图存在违规元素</option><option value="存在夸张承诺或误导表达">存在夸张承诺或误导表达</option><option value="素材版权信息不完整">素材版权信息不完整</option></select>
      <label class="reason-label" for="imageTextRejectReason">补充说明（必填）</label>
      <input id="imageTextRejectReason" type="text" placeholder="请输入具体驳回说明" />
      <div class="review-actions"><button class="approve-button" id="approveImageText" type="button">✓ 通过</button><button class="confirm-reject" type="submit">× 驳回</button></div>
    </form>` : '<div class="review-actions"><button class="ghost-button" type="button" disabled>本轮已完成审核</button></div>';
  $('#imageTextInsightColumn').innerHTML = `
    <section class="insight-card"><h3>当前最终结果 <span>${statusLabel[item.status]}</span></h3><div class="card-rule"></div><div class="result-detail"><strong>${escapeHtml(item.finalResult)}</strong><br>${escapeHtml(item.finalBy)} · ${escapeHtml(item.finalAt)}<br><span>${item.status === 'rejected' ? '可修改标题和封面后重新提交' : item.status === 'approved' ? '图文审核结论已生效' : '等待人工审核结论'}</span></div></section>
    <section class="insight-card"><h3>AI 机审风险 <span>${item.ai.rules} 条命中</span></h3><div class="card-rule"></div><div class="ai-message">${escapeHtml(item.ai.reason)}</div><div class="ai-tag-row">${item.ai.tags.map((tag) => `<span class="ai-tag">${escapeHtml(tag)}</span>`).join('')}</div></section>
    <section class="insight-card"><h3>业务风控 <span>AI 机器审核</span></h3><div class="card-rule"></div><div class="risk-state ${item.ai.safety === '通过' ? '' : 'risk-state-warning'}"><strong>${escapeHtml(item.ai.safety)}</strong><small>命中 ${item.ai.rules} 条规则</small></div></section>
    <section class="insight-card"><h3>驳回原因 <span>${item.reasons.length}</span></h3><div class="card-rule"></div><div class="reason-list">${reasons}</div>${actionArea}</section>`;
  bindImageTextReviewActions(item);
}

function renderImageTextQueue() {
  renderImageTextList();
  const selected = imageTextItems.find((item) => item.id === selectedImageTextId) || filteredImageTextItems[0];
  if (selected && selected.id !== selectedImageTextId) selectedImageTextId = selected.id;
  renderImageTextStage(selected);
  renderImageTextInsight(selected);
}

function selectImageText(id) { selectedImageTextId = id; renderImageTextQueue(); }

function getAuthorWorks(authorId) {
  const existing = videos.filter((video) => video.author.id === authorId);
  const library = authorWorkLibrary.filter((work) => work.authorId === authorId).map((work) => {
    work.author = { name: getAuthorName(authorId), id: authorId };
    work.reviewTags = work.reviewTags || [];
    work.reasons = work.reasons || [];
    work.finalBy = work.finalBy || '—';
    work.finalAt = work.finalAt || '—';
    return work;
  });
  return [...existing, ...library].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

function getAuthorName(authorId) {
  return videos.find((video) => video.author.id === authorId)?.author.name || authorWorkLibrary.find((work) => work.authorId === authorId)?.authorName || '作者';
}

function showAuthorPage(authorId) {
  selectedAuthorId = authorId;
  selectedAuthorWorkIds.clear();
  switchView('author');
}

function renderAuthorPage() {
  const works = getAuthorWorks(selectedAuthorId);
  const name = getAuthorName(selectedAuthorId);
  $('#authorPageName').textContent = name;
  $('#authorProfileName').textContent = name;
  $('#authorPageId').textContent = selectedAuthorId;
  $('#authorWorkCount').textContent = `${works.length} 条作品`;
  $('#authorProfileTotal').textContent = works.length;
  const selectableStatuses = ['approved', 'pending', 'offline'];
  const visibleSelected = works.filter((work) => selectedAuthorWorkIds.has(work.id) && selectableStatuses.includes(work.status));
  $('#authorSelectedSummary').textContent = `已选 ${visibleSelected.length} 条`;
  $('#authorBatchReject').disabled = visibleSelected.length === 0;
  $('#authorWorksList').innerHTML = works.map((work) => {
    const selectable = selectableStatuses.includes(work.status);
    return `<article class="author-work-card ${selectedAuthorWorkIds.has(work.id) ? 'is-selected' : ''}"><label class="author-work-check"><input type="checkbox" data-author-work-id="${escapeHtml(work.id)}" ${selectedAuthorWorkIds.has(work.id) ? 'checked' : ''} ${selectable ? '' : 'disabled'} /><span></span></label><div class="author-work-cover theme-${escapeHtml(work.coverTheme || 'study')}"><small>${escapeHtml(work.episodeTitle || '视频作品')}</small></div><div class="author-work-body"><div class="author-work-heading"><strong>${escapeHtml(work.title)}</strong><span class="status-pill ${statusClass(work.status)}">${statusLabel[work.status]}</span></div><small>${escapeHtml(work.submittedAt)} · ${escapeHtml(work.id)}</small></div></article>`;
  }).join('');
  $$('[data-author-work-id]').forEach((input) => input.addEventListener('change', () => {
    if (input.checked) selectedAuthorWorkIds.add(input.dataset.authorWorkId); else selectedAuthorWorkIds.delete(input.dataset.authorWorkId);
    renderAuthorPage();
  }));
}

function openAuthorRejectModal() {
  const selected = getAuthorWorks(selectedAuthorId).filter((work) => selectedAuthorWorkIds.has(work.id) && ['approved', 'pending', 'offline'].includes(work.status));
  if (!selected.length) { showToast('请选择可操作的作者作品'); return; }
  $('#authorRejectCount').textContent = `将驳回 ${selected.length} 条作品`;
  $('#authorRejectReason').value = '';
  $('#authorRejectModal').hidden = false;
}

function closeAuthorRejectModal() { $('#authorRejectModal').hidden = true; }

function executeAuthorReject() {
  const reason = $('#authorRejectReason').value.trim();
  if (!reason) { showToast('请填写批量驳回理由'); return; }
  const selected = getAuthorWorks(selectedAuthorId).filter((work) => selectedAuthorWorkIds.has(work.id) && ['approved', 'pending', 'offline'].includes(work.status));
  selected.forEach((work) => {
    const previous = work.finalResult || statusLabel[work.status];
    work.status = 'rejected'; work.finalResult = '已驳回'; work.finalBy = '张审核'; work.finalAt = '刚刚'; work.reasons = [reason];
    if (Array.isArray(work.reviewTags)) { work.reviewTags = work.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); work.reviewTags.push('人工驳回说明:有'); }
    addLog(work, `${previous} → 已驳回`, '作者主页审核', `批量驳回 · ${reason}`);
  });
  selectedAuthorWorkIds.clear(); closeAuthorRejectModal(); renderAuthorPage(); renderLogs(); showToast(`已批量驳回 ${selected.length} 条作者作品`);
}

function getRelatedReview() { return relatedReviews.find((review) => review.id === selectedRelatedId) || filteredRelatedReviews[0]; }

function applyRelatedFilters() {
  const keyword = $('#relatedKeywordFilter').value.trim().toLowerCase();
  const status = $('#relatedStatusFilter').value;
  const risk = $('#relatedRiskFilter').value;
  const sort = $('#relatedSortFilter').value;
  filteredRelatedReviews = relatedReviews.filter((review) => (!keyword || `${review.author.name} ${review.author.id}`.toLowerCase().includes(keyword)) && (!status || review.status === status) && (!risk || review.ai.risk === risk));
  filteredRelatedReviews.sort((a, b) => sort === 'oldest' ? a.submittedAt.localeCompare(b.submittedAt) : b.submittedAt.localeCompare(a.submittedAt));
  if (!filteredRelatedReviews.some((review) => review.id === selectedRelatedId)) selectedRelatedId = filteredRelatedReviews[0]?.id || '';
  selectedRelatedItemIds.clear(); renderRelatedReview();
}

function clearRelatedFilters() {
  $('#relatedKeywordFilter').value = ''; $('#relatedStatusFilter').value = ''; $('#relatedRiskFilter').value = ''; $('#relatedSortFilter').value = 'latest';
  filteredRelatedReviews = [...relatedReviews].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)); selectedRelatedId = filteredRelatedReviews[0]?.id || ''; selectedRelatedItemIds.clear(); renderRelatedReview();
}

function renderRelatedReviewList() {
  $('#relatedResultCount').textContent = `${filteredRelatedReviews.length} 位作者`;
  $('#relatedPendingCount').textContent = relatedReviews.filter((review) => review.status === 'pending').length;
  $('#relatedReviewList').innerHTML = filteredRelatedReviews.length ? filteredRelatedReviews.map((review) => `<article class="related-author-item ${review.id === selectedRelatedId ? 'is-selected' : ''}" data-related-id="${review.id}" tabindex="0" role="button"><div class="related-author-top"><strong>${escapeHtml(review.author.name)}</strong><span class="status-pill ${statusClass(review.status)}">${statusLabel[review.status]}</span></div><small>${escapeHtml(review.author.id)} · ${escapeHtml(review.submittedAt)}</small><div class="related-change-summary">${getRelatedSelectableItems(review).filter((item) => item.changeType).length} 项内容有更新</div></article>`).join('') : '<div class="empty-state">没有匹配的关联审核任务</div>';
  $$('[data-related-id]').forEach((item) => { item.addEventListener('click', () => { selectedRelatedId = item.dataset.relatedId; selectedRelatedItemIds.clear(); renderRelatedReview(); }); item.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { selectedRelatedId = item.dataset.relatedId; selectedRelatedItemIds.clear(); renderRelatedReview(); } }); });
}

function relatedItemStatus(item) { return item.status || (item.changeType === 'modified' ? 'modifying' : item.changeType ? 'pending' : 'approved'); }

function getRelatedSelectableItems(review) {
  return review.items.flatMap((item) => item.type === 'collection' ? [item, ...(item.collectionVideos || [])] : [item]);
}

function findRelatedItem(review, itemId) {
  return getRelatedSelectableItems(review).find((item) => item.id === itemId);
}

function updateRelatedItemSelection(review, itemId, checked) {
  const item = findRelatedItem(review, itemId);
  if (!item) return;
  if (item.type === 'collection') {
    const childIds = (item.collectionVideos || []).map((video) => video.id);
    [item.id, ...childIds].forEach((id) => checked ? selectedRelatedItemIds.add(id) : selectedRelatedItemIds.delete(id));
    return;
  }
  if (checked) selectedRelatedItemIds.add(item.id);
  else selectedRelatedItemIds.delete(item.id);
  const parent = review.items.find((candidate) => candidate.type === 'collection' && (candidate.collectionVideos || []).some((video) => video.id === item.id));
  if (parent) {
    const childIds = (parent.collectionVideos || []).map((video) => video.id);
    if (childIds.every((id) => selectedRelatedItemIds.has(id))) selectedRelatedItemIds.add(parent.id);
    else selectedRelatedItemIds.delete(parent.id);
  }
}

function renderRelatedVideoRow(item, review, nested = false) {
  const contentStatus = relatedItemStatus(item);
  const canSelect = review.status === 'pending';
  const selector = `<label class="related-content-check"><input type="checkbox" data-related-item-id="${escapeHtml(item.id)}" ${selectedRelatedItemIds.has(item.id) ? 'checked' : ''} ${canSelect ? '' : 'disabled'} /><span></span></label>`;
  return `<article class="related-content-row ${item.changeType ? 'is-updated' : ''} ${selectedRelatedItemIds.has(item.id) ? 'is-selected' : ''} ${nested ? 'is-nested' : ''}">${selector}<div class="related-cover theme-${escapeHtml(item.coverTheme)}"><span>视频封面</span></div><div class="related-content-copy"><div class="related-content-copy-meta"><span class="content-type-pill">视频</span><span class="status-pill ${relatedStatusClass(contentStatus)}">${relatedStatusLabel[contentStatus]}</span></div><strong>${escapeHtml(item.title)}</strong><small>${item.changeType ? escapeHtml(item.changeLabel) : '内容未变更'}</small></div><button class="related-play-button" data-play-related-video data-related-video-title="${escapeHtml(item.title)}" type="button">查看视频</button></article>`;
}

function renderRelatedCollectionRow(item, review) {
  const contentStatus = relatedItemStatus(item);
  const canSelect = review.status === 'pending';
  const collectionVideos = Array.isArray(item.collectionVideos) ? item.collectionVideos : [];
  return `<div class="related-collection-block ${item.changeType ? 'is-updated' : ''}"><article class="related-content-row related-collection-row ${selectedRelatedItemIds.has(item.id) ? 'is-selected' : ''}"><label class="related-content-check"><input type="checkbox" data-related-item-id="${escapeHtml(item.id)}" ${selectedRelatedItemIds.has(item.id) ? 'checked' : ''} ${canSelect ? '' : 'disabled'} /><span></span></label><div class="related-cover theme-${escapeHtml(item.coverTheme)}"><span>合集封面</span></div><div class="related-content-copy"><div class="related-content-copy-meta"><span class="content-type-pill">合集</span><span class="status-pill ${relatedStatusClass(contentStatus)}">${relatedStatusLabel[contentStatus]}</span></div><strong>${escapeHtml(item.title)}</strong><small>${item.changeType ? escapeHtml(item.changeLabel) : '内容未变更'}</small></div><span class="related-collection-count">${collectionVideos.length} 条视频</span></article>${collectionVideos.length ? `<div class="related-collection-videos"><div class="related-collection-videos-title">合集内视频 · ${collectionVideos.length} 条</div><div class="related-nested-list">${collectionVideos.map((video) => renderRelatedVideoRow(video, review, true)).join('')}</div></div>` : ''}</div>`;
}

function renderRelatedReviewDetail() {
  const review = getRelatedReview();
  if (!review) { $('#relatedReviewStage').innerHTML = '<div class="empty-state">暂无关联审核内容</div>'; $('#relatedInsightColumn').innerHTML = ''; return; }
  const selectableItems = review.status === 'pending' ? getRelatedSelectableItems(review) : [];
  const selectableItemIds = new Set(selectableItems.map((item) => item.id));
  selectedRelatedItemIds.forEach((id) => { if (!selectableItemIds.has(id)) selectedRelatedItemIds.delete(id); });
  const selectedCount = selectedRelatedItemIds.size;
  const videoItems = review.items.filter((item) => item.type === 'video');
  const collectionItems = review.items.filter((item) => item.type === 'collection');
  $('#relatedReviewStage').innerHTML = `<div class="related-stage-head"><div><span class="eyebrow">${escapeHtml(review.author.id)}</span><h2>${escapeHtml(review.author.name)} 的内容更新</h2><p>先展示账号全部视频，再展示合集及合集内视频；新增或修改内容已高亮。</p></div><span class="status-pill ${statusClass(review.status)}">${statusLabel[review.status]}</span></div><div class="related-content-sections"><section class="related-content-section"><div class="related-content-section-head"><strong>全部视频</strong><span>${videoItems.length} 条</span></div><div class="related-content-list">${videoItems.length ? videoItems.map((item) => renderRelatedVideoRow(item, review)).join('') : '<div class="empty-state">暂无视频内容</div>'}</div></section><section class="related-content-section"><div class="related-content-section-head"><strong>全部合集</strong><span>${collectionItems.length} 个合集</span></div><div class="related-content-list">${collectionItems.length ? collectionItems.map((item) => renderRelatedCollectionRow(item, review)).join('') : '<div class="empty-state">暂无合集内容</div>'}</div></section></div>`;
  $$('[data-related-item-id]').forEach((input) => input.addEventListener('change', () => { updateRelatedItemSelection(review, input.dataset.relatedItemId, input.checked); renderRelatedReviewDetail(); }));
  $$('[data-play-related-video]').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); openRelatedVideoModal(button.dataset.relatedVideoTitle); }));
  $('#relatedInsightColumn').innerHTML = `<section class="insight-card"><h3>AI 审核建议 <span>${review.ai.risk}</span></h3><div class="card-rule"></div><div class="ai-message">${escapeHtml(review.ai.reason)}</div><div class="ai-tag-row">${review.ai.tags.map((tag) => `<span class="ai-tag">${escapeHtml(tag)}</span>`).join('')}</div></section><section class="insight-card"><h3>关联审核操作 <span>${selectedCount} 项已选</span></h3><div class="card-rule"></div><div class="related-action-note">直接通过将视为本次更新内容安全；批量驳回需要填写理由。</div><div class="review-actions"><button class="approve-button" id="approveRelated" type="button" ${review.status !== 'pending' ? 'disabled' : ''}>✓ 直接通过</button><button class="confirm-reject" id="rejectRelated" type="button" ${review.status !== 'pending' || selectedCount === 0 ? 'disabled' : ''}>× 批量驳回</button></div></section>`;
  const approve = $('#approveRelated'); if (approve) approve.addEventListener('click', () => executeRelatedApprove(review));
  const reject = $('#rejectRelated'); if (reject) reject.addEventListener('click', () => openRelatedRejectModal(review));
}

function renderRelatedReview() { renderRelatedReviewList(); renderRelatedReviewDetail(); }

function executeRelatedApprove(review) {
  if (!review || review.status !== 'pending') return;
  review.status = 'approved'; review.finalResult = '已通过'; review.finalBy = '张审核'; review.finalAt = '刚刚'; review.items.forEach((item) => { if (item.changeType) item.reviewed = true; });
  logs.unshift({ time: '刚刚', operator: '402797', operatorName: '张审核', type: '关联审核', target: `作者 #${review.author.id}`, result: '待审核 → 已通过', status: 'approved', evidence: 'AI 建议辅助 · 直接通过本次更新内容' });
  renderRelatedReview(); renderLogs(); showToast('关联审核已通过，更新内容标记为安全');
}

function openRelatedRejectModal(review) {
  if (!review || review.status !== 'pending' || !selectedRelatedItemIds.size) { showToast('请先选择需要驳回的内容'); return; }
  $('#relatedRejectAuthor').textContent = review.author.name;
  $('#relatedRejectCount').textContent = `将驳回 ${selectedRelatedItemIds.size} 项内容`;
  $('#relatedRejectReason').value = '';
  $('#relatedRejectModal').hidden = false;
}

function closeRelatedRejectModal() { $('#relatedRejectModal').hidden = true; }

function openRelatedVideoModal(title) {
  const player = $('#relatedVideoPlayer');
  $('#relatedVideoModalTitle').textContent = title || '视频预览';
  player.src = demoVideoSource;
  $('#relatedVideoModal').hidden = false;
  player.play().catch(() => {});
}

function closeRelatedVideoModal() {
  const player = $('#relatedVideoPlayer');
  player.pause();
  player.removeAttribute('src');
  player.load();
  $('#relatedVideoModal').hidden = true;
}

function executeRelatedReject() {
  const review = getRelatedReview();
  const reason = $('#relatedRejectReason').value.trim();
  if (!review || review.status !== 'pending' || !selectedRelatedItemIds.size) return;
  if (!reason) { showToast('请填写关联内容驳回理由'); return; }
  const selected = getRelatedSelectableItems(review).filter((item) => selectedRelatedItemIds.has(item.id));
  if (!selected.length) { showToast('请先选择需要驳回的内容'); return; }
  selected.forEach((item) => { item.reviewed = true; item.rejected = true; item.status = 'rejected'; });
  review.status = 'rejected'; review.finalResult = '已驳回'; review.finalBy = '张审核'; review.finalAt = '刚刚';
  logs.unshift({ time: '刚刚', operator: '402797', operatorName: '张审核', type: '关联审核', target: `作者 #${review.author.id}`, result: '待审核 → 已驳回', status: 'rejected', evidence: `批量驳回 · ${reason}` });
  selectedRelatedItemIds.clear(); closeRelatedRejectModal(); renderRelatedReview(); renderLogs(); showToast(`已驳回 ${selected.length} 项关联内容`);
}

function getImageTextFilters() {
  return { business: $('#imageTextBusinessFilter').value, producer: $('#imageTextProducerFilter').value, contentType: $('#imageTextContentTypeFilter').value, authorName: $('#imageTextAuthorNameFilter').value.trim().toLowerCase(), authorId: $('#imageTextAuthorIdFilter').value.trim().toLowerCase(), keyword: $('#imageTextKeywordFilter').value.trim().toLowerCase(), date: $('#imageTextDateFilter').value, status: $('#imageTextStatusFilter').value, reviewer: $('#imageTextReviewerFilter').value, machineTags: $$('input[name="imageTextMachineTagFilter"]:checked').map((input) => input.value), sort: $('#imageTextSortFilter').value };
}

function applyImageTextFilters() {
  const filter = getImageTextFilters();
  filteredImageTextItems = imageTextItems.filter((item) => {
    const keywordMatch = !filter.keyword || `${item.title} ${item.id}`.toLowerCase().includes(filter.keyword);
    const authorNameMatch = !filter.authorName || item.author.name.toLowerCase().includes(filter.authorName);
    const authorIdMatch = !filter.authorId || item.author.id.toLowerCase().includes(filter.authorId);
    const machineMatch = !filter.machineTags.length || filter.machineTags.some((tag) => item.reviewTags.includes(tag));
    return (!filter.business || item.business === filter.business) && (!filter.producer || item.producer === filter.producer) && (!filter.contentType || item.contentType === filter.contentType) && authorNameMatch && authorIdMatch && keywordMatch && (!filter.date || item.submittedAt.startsWith(filter.date)) && (!filter.status || item.status === filter.status) && (!filter.reviewer || item.reviewer === filter.reviewer) && machineMatch;
  });
  filteredImageTextItems.sort((a, b) => filter.sort === 'oldest' ? a.submittedAt.localeCompare(b.submittedAt) : b.submittedAt.localeCompare(a.submittedAt));
  if (!filteredImageTextItems.some((item) => item.id === selectedImageTextId)) selectedImageTextId = filteredImageTextItems[0]?.id || '';
  renderImageTextQueue();
}

function clearImageTextFilters() {
  ['imageTextBusinessFilter', 'imageTextProducerFilter', 'imageTextContentTypeFilter', 'imageTextDateFilter', 'imageTextStatusFilter', 'imageTextReviewerFilter'].forEach((id) => { $(`#${id}`).value = ''; });
  ['imageTextAuthorNameFilter', 'imageTextAuthorIdFilter', 'imageTextKeywordFilter'].forEach((id) => { $(`#${id}`).value = ''; });
  $$('input[name="imageTextMachineTagFilter"]').forEach((input) => { input.checked = false; });
  $('#imageTextSortFilter').value = 'oldest';
  filteredImageTextItems = [...imageTextItems].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  selectedImageTextId = filteredImageTextItems[0]?.id || '';
  updateImageTextMachineTagTrigger();
  renderImageTextQueue();
}

function updateImageTextMachineTagTrigger() {
  const selected = $$('input[name="imageTextMachineTagFilter"]:checked');
  const trigger = $('#imageTextMachineTagTrigger');
  trigger.firstChild.textContent = selected.length ? `已选 ${selected.length} 项 ` : '选择机审、风控或驳回理由 ';
}

function toggleImageTextMachineTagMenu(force) {
  const menu = $('#imageTextMachineTagMenu');
  const open = typeof force === 'boolean' ? force : menu.hidden;
  menu.hidden = !open;
  $('#imageTextMachineTagTrigger').setAttribute('aria-expanded', String(open));
}

function addImageTextLog(item, result, evidence) {
  const now = new Date();
  const time = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  logs.unshift({ time, operator: '402797', operatorName: '张审核', type: '图文审核', target: `图文 #${item.id}`, result, status: item.status, evidence });
}

function bindImageTextReviewActions(item) {
  const approve = $('#approveImageText');
  if (approve) approve.addEventListener('click', () => {
    const previous = item.finalResult;
    item.status = 'approved'; item.finalResult = '已通过'; item.finalBy = '张审核'; item.finalAt = '刚刚'; item.reasons = [];
    addImageTextLog(item, `${previous || '待审核'} → 已通过`, '人工确认标题与封面图合规');
    filteredImageTextItems = imageTextItems.filter((entry) => filteredImageTextItems.some((filtered) => filtered.id === entry.id));
    renderImageTextQueue(); showToast('图文审核通过，已写入操作记录');
  });
  const rejectForm = $('#imageTextRejectForm');
  if (rejectForm) rejectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const preset = $('#imageTextRejectPreset').value.trim();
    const custom = $('#imageTextRejectReason').value.trim();
    if (!preset || !custom) { showToast('请同时选择驳回理由并填写补充说明'); return; }
    const reason = `${preset}：${custom}`;
    const previous = item.finalResult;
    item.status = 'rejected'; item.finalResult = '已驳回'; item.finalBy = '张审核'; item.finalAt = '刚刚'; item.reasons = [reason];
    item.reviewTags = item.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); item.reviewTags.push('人工驳回说明:有');
    addImageTextLog(item, `${previous || '待审核'} → 已驳回`, `人工驳回说明 · ${reason}`);
    filteredImageTextItems = imageTextItems.filter((entry) => filteredImageTextItems.some((filtered) => filtered.id === entry.id));
    renderImageTextQueue(); showToast('图文内容已驳回，理由已写入操作记录');
  });
}

function getQueueFilters() {
  return { business: $('#businessFilter').value, producer: $('#producerFilter').value, authorName: $('#authorNameFilter').value.trim().toLowerCase(), authorId: $('#authorIdFilter').value.trim().toLowerCase(), keyword: $('#keywordFilter').value.trim().toLowerCase(), date: $('#dateFilter').value, status: $('#statusFilter').value, reviewer: $('#reviewerFilter').value, machineTags: $$('input[name="machineTagFilter"]:checked').map((input) => input.value), qualityTags: $$('input[name="qualityTagFilter"]:checked').map((input) => input.value), specialTags: $$('input[name="specialTagFilter"]:checked').map((input) => input.value), sort: $('#sortFilter').value };
}

function applyFilters() {
  const filter = getQueueFilters();
  filteredVideos = videos.filter((video) => {
    const keywordMatch = !filter.keyword || `${video.title} ${video.id}`.toLowerCase().includes(filter.keyword);
    const authorNameMatch = !filter.authorName || video.author.name.toLowerCase().includes(filter.authorName);
    const authorIdMatch = !filter.authorId || video.author.id.toLowerCase().includes(filter.authorId);
    const machineMatch = !filter.machineTags.length || filter.machineTags.some((tag) => video.reviewTags.includes(tag));
    const qualityMatch = !filter.qualityTags.length || filter.qualityTags.some((tag) => getQualityTags(video).includes(tag));
    const allSpecialTags = [...video.specialTags, ...video.authorTags.map((tag) => tag.split('-')[0]), ...video.workTags];
    const specialMatch = !filter.specialTags.length || filter.specialTags.some((tag) => allSpecialTags.includes(tag));
    return (!filter.business || video.business === filter.business) && (!filter.producer || video.producer === filter.producer) && authorNameMatch && authorIdMatch && keywordMatch && (!filter.date || video.submittedAt.startsWith(filter.date)) && (!filter.status || video.status === filter.status) && (!filter.reviewer || video.reviewer === filter.reviewer) && machineMatch && qualityMatch && specialMatch;
  });
  filteredVideos.sort((a, b) => filter.sort === 'oldest' ? a.submittedAt.localeCompare(b.submittedAt) : b.submittedAt.localeCompare(a.submittedAt));
  if (!filteredVideos.some((video) => video.id === selectedId)) selectedId = filteredVideos[0]?.id || '';
  renderQueue();
}

function clearFilters() { ['businessFilter', 'producerFilter', 'dateFilter', 'statusFilter', 'reviewerFilter'].forEach((id) => { $(`#${id}`).value = ''; }); ['authorNameFilter', 'authorIdFilter', 'keywordFilter'].forEach((id) => { $(`#${id}`).value = ''; }); $$('input[name="machineTagFilter"],input[name="qualityTagFilter"],input[name="specialTagFilter"]').forEach((input) => { input.checked = false; }); $('#sortFilter').value = 'latest'; filteredVideos = [...videos]; selectedId = videos[0].id; selectedIds.clear(); updateMachineTagTrigger(); updateQualityTagTrigger(); renderQueue(); }

function updateMachineTagTrigger() {
  const selected = $$('input[name="machineTagFilter"]:checked');
  const trigger = $('#machineTagTrigger');
  trigger.firstChild.textContent = selected.length ? `已选 ${selected.length} 项 ` : '选择机审、风控或驳回理由 ';
}

function toggleMachineTagMenu(force) {
  const menu = $('#machineTagMenu');
  const open = typeof force === 'boolean' ? force : menu.hidden;
  menu.hidden = !open;
  $('#machineTagTrigger').setAttribute('aria-expanded', String(open));
}

function updateQualityTagTrigger() {
  const selected = $$('input[name="qualityTagFilter"]:checked');
  const trigger = $('#qualityTagTrigger');
  trigger.firstChild.textContent = selected.length ? `已选 ${selected.length} 项 ` : '选择内容质量驳回理由 ';
}

function toggleQualityTagMenu(force) {
  const menu = $('#qualityTagMenu');
  const open = typeof force === 'boolean' ? force : menu.hidden;
  menu.hidden = !open;
  $('#qualityTagTrigger').setAttribute('aria-expanded', String(open));
}

function updateQualityRejectTrigger() {
  const selected = $$('input[name="qualityRejectTag"]:checked');
  const trigger = $('#qualityRejectTrigger');
  if (trigger) trigger.firstChild.textContent = selected.length ? `已选 ${selected.length} 项 ` : '选择内容质量问题 ';
}

function toggleQualityRejectMenu(force) {
  const menu = $('#qualityRejectMenu');
  if (!menu) return;
  const open = typeof force === 'boolean' ? force : menu.hidden;
  menu.hidden = !open;
  $('#qualityRejectTrigger').setAttribute('aria-expanded', String(open));
}

function addLog(video, result, type = '视频审核', evidence = '审核记录 · 提交时快照') {
  const now = new Date();
  const time = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  logs.unshift({ time, operator: '402797', operatorName: '张审核', type, target: `视频 #${video.id}`, result, status: video.status, evidence });
}

function bindReviewActions(video) {
  const approve = $('#approveVideo');
  if (approve) approve.addEventListener('click', () => { const previous = video.finalResult; video.status = 'approved'; video.finalResult = '已通过'; video.finalBy = '张审核'; video.finalAt = '刚刚'; video.reasons = []; video.qualityTags = []; video.qualityCustomReason = ''; syncQualityReviewTags(video); addLog(video, `${previous || '待审核'} → 已通过`); filteredVideos = videos.filter((item) => filteredVideos.some((filtered) => filtered.id === item.id)); renderQueue(); showToast('审核通过，已写入操作记录'); });
  const rejectForm = $('#rejectForm');
  if (rejectForm) {
    $('#qualityRejectTrigger').addEventListener('click', () => toggleQualityRejectMenu());
    const customTag = $('input[name="qualityRejectTag"][value="P3:自定义"]');
    $$('input[name="qualityRejectTag"]').forEach((input) => input.addEventListener('change', () => {
      updateQualityRejectTrigger();
      if (input === customTag) $('#qualityCustomReason').hidden = !customTag.checked;
    }));
    rejectForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const preset = $('#rejectPreset').value.trim();
      const custom = $('#rejectReason').value.trim();
      const qualityTags = $$('input[name="qualityRejectTag"]:checked').map((input) => input.value);
      const qualityCustomReason = $('#qualityCustomReason').value.trim();
      if (qualityTags.includes('P3:自定义') && !qualityCustomReason) { showToast('请补充 P3 自定义内容质量问题'); return; }
      const reason = [preset, custom].filter(Boolean).join('：');
      if (!reason && !qualityTags.length) { showToast('请选择或填写驳回理由'); return; }
      const qualityReasons = qualityTags.map((tag) => `内容质量 · ${formatQualityTag(tag)}${tag === 'P3:自定义' ? `：${qualityCustomReason}` : ''}`);
      const previous = video.finalResult;
      video.status = 'rejected'; video.finalResult = '已驳回'; video.finalBy = '张审核'; video.finalAt = '刚刚'; video.reasons = [reason, ...qualityReasons].filter(Boolean); video.qualityTags = qualityTags; video.qualityCustomReason = qualityCustomReason; syncQualityReviewTags(video);
      video.reviewTags = video.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); video.reviewTags.push('人工驳回说明:有');
      addLog(video, `${previous || '待审核'} → 已驳回`, '改判', `人工驳回说明 · ${video.reasons.join('；')}`);
      filteredVideos = videos.filter((item) => filteredVideos.some((filtered) => filtered.id === item.id)); renderQueue(); showToast('已驳回，理由已写入操作记录');
    });
  }
}

function bindTagActions(video) {
  $$('.tag-toggle').forEach((button) => button.addEventListener('click', () => {
    const target = button.dataset.tagType === 'author' ? video.authorTags : video.workTags;
    const tag = button.dataset.tagValue;
    const index = target.indexOf(tag);
    if (index === -1) target.push(tag); else target.splice(index, 1);
    video.specialTags = [...new Set([...video.authorTags.flatMap((item) => item.split('-').slice(0, 1)), ...video.workTags])];
    renderQueue();
    showToast(`${button.dataset.tagType === 'author' ? '作者' : '作品'}标签已更新`);
  }));
}

function toggleSelection(id, checked) {
  if (checked) selectedIds.add(id); else selectedIds.delete(id);
  updateBatchToolbar();
}

function updateBatchToolbar() {
  const visibleIds = filteredVideos.map((video) => video.id);
  const visibleSelected = visibleIds.filter((id) => selectedIds.has(id));
  $('#selectedSummary').textContent = `已选 ${selectedIds.size} 条`;
  $('#openBatchAction').disabled = selectedIds.size === 0;
  const selectAll = $('#selectAllVideos');
  selectAll.checked = visibleIds.length > 0 && visibleSelected.length === visibleIds.length;
  selectAll.indeterminate = visibleSelected.length > 0 && visibleSelected.length < visibleIds.length;
}

function getSelectedVideos() { return videos.filter((video) => selectedIds.has(video.id)); }

function openBatchModal() {
  const selected = getSelectedVideos();
  if (!selected.length) { showToast('请先选择要批量处理的视频'); return; }
  $('#batchDescription').textContent = `当前已选择 ${selected.length} 条视频，批量操作会同步更新审核结论。`;
  $('#batchAction').value = 'approve';
  $('#batchReasonPreset').value = '';
  $('#batchReasonInput').value = '';
  $('#batchReasonFields').hidden = true;
  $('#batchStepForm').hidden = false;
  $('#batchStepConfirm').hidden = true;
  $('#batchModal').hidden = false;
}

function closeBatchModal() { $('#batchModal').hidden = true; }

function showBatchConfirm() {
  batchAction = $('#batchAction').value;
  if (batchAction === 'reject' && !$('#batchReasonPreset').value) { showToast('批量驳回需要选择理由标签'); return; }
  const selected = getSelectedVideos();
  const actionText = batchAction === 'approve' ? '批量通过' : '批量驳回';
  const reason = [$('#batchReasonPreset').value, $('#batchReasonInput').value.trim()].filter(Boolean).join('：');
  $('#batchConfirmText').textContent = `${actionText} ${selected.length} 条视频${reason ? `，理由：${reason}` : ''}。确认后将写入操作记录。`;
  $('#batchStepForm').hidden = true;
  $('#batchStepConfirm').hidden = false;
}

function executeBatchAction() {
  const selected = getSelectedVideos();
  const reason = [$('#batchReasonPreset').value, $('#batchReasonInput').value.trim()].filter(Boolean).join('：');
  selected.forEach((video) => {
    const previous = video.finalResult || '待审核';
    video.status = batchAction === 'approve' ? 'approved' : 'rejected';
    video.finalResult = batchAction === 'approve' ? '已通过' : '已驳回';
    video.finalBy = '张审核'; video.finalAt = '刚刚';
    if (batchAction === 'reject') { video.reasons = [reason]; video.qualityTags = []; video.qualityCustomReason = ''; syncQualityReviewTags(video); video.reviewTags = video.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); video.reviewTags.push('人工驳回说明:有'); }
    else { video.reasons = []; video.qualityTags = []; video.qualityCustomReason = ''; syncQualityReviewTags(video); video.reviewTags = video.reviewTags.filter((tag) => !tag.startsWith('人工驳回说明:')); video.reviewTags.push('人工驳回说明:无'); }
    addLog(video, `${previous} → ${video.finalResult}`, '改判', `批量操作 · ${reason || '审核结论更新'}`);
  });
  selectedIds.clear();
  closeBatchModal();
  filteredVideos = [...videos];
  renderQueue();
  showToast(`已完成${batchAction === 'approve' ? '批量通过' : '批量驳回'}，共 ${selected.length} 条`);
}

function groupLogsByVideo(list) {
  const grouped = new Map();
  list.forEach((log) => {
    if (!log.target.startsWith('视频 #') && !log.target.startsWith('图文 #')) return;
    const key = log.target;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(log);
  });
  return [...grouped.entries()];
}

function renderLogs(list = logs) {
  const groups = groupLogsByVideo(list);
  currentLogGroups = new Map(groups.map(([target, entries], index) => [`log-group-${index}`, { target, entries }]));
  $('#logCount').textContent = groups.length;
  if (!groups.length) {
    $('#logsBody').innerHTML = '<tr><td colspan="6"><div class="empty-state">暂无符合条件的操作记录</div></td></tr>';
    return;
  }
  $('#logsBody').innerHTML = groups.map(([target, entries], index) => {
    const groupId = `log-group-${index}`;
    const isImageText = target.startsWith('图文 #');
    const contentId = target.replace(/^视频 #|^图文 #/, '');
    const content = (isImageText ? imageTextItems : videos).find((item) => contentId === item.id);
    const title = content ? content.title : '未匹配内容';
    const latest = entries[0];
    const finalStatus = content ? content.status : latest.status;
    const finalResult = content ? normalizeResult(content.finalResult) : normalizeResult(latest.result);
    const changes = entries.filter((log) => log.type === '改判' || log.result.includes('→')).length;
    const recent = entries.slice(0, 2).map((log) => `<span class="operation-summary-item"><b>${escapeHtml(formatShortDate(log.time))}</b> ${escapeHtml(log.operatorName)} <em>${escapeHtml(normalizeResult(log.result))}</em></span>`).join('');
    const notes = entries.slice(0, 2).map((log) => `<span class="operation-note-item">${escapeHtml(log.evidence || '暂无审核说明')}</span>`).join('');
    const moreButton = entries.length > 2 ? '<button class="more-log-button" type="button">展开更多</button>' : '';
    return `<tr class="log-list-row"><td><div class="log-video-cell"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(target)}</small></div></td><td><span class="status-pill ${statusClass(finalStatus)}">${escapeHtml(finalResult)}</span></td><td><div class="operation-summary clickable-operation" data-open-log="${groupId}" role="button" tabindex="0" title="查看详细操作记录">${recent}</div>${moreButton}</td><td><div class="operation-notes">${notes}</div></td><td><span class="change-count">${changes} 次改判</span></td><td><span class="latest-log-time">${escapeHtml(latest.time)}</span></td></tr>`;
  }).join('');
  $$('[data-open-log]').forEach((button) => {
    button.addEventListener('click', (event) => { event.stopPropagation(); openLogDetail(button.dataset.openLog); });
    button.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openLogDetail(button.dataset.openLog); } });
    const moreButton = button.parentElement.querySelector('.more-log-button');
    if (moreButton) moreButton.addEventListener('click', (event) => { event.stopPropagation(); openLogDetail(button.dataset.openLog); });
  });
}

function formatShortDate(value) { const match = String(value).match(/\d{4}-(\d{2})-(\d{2})/); return match ? `${match[1]}${match[2]}` : value; }
function normalizeResult(value) { return String(value).replace(/已/g, '').replace(/待审核/g, '待审').replace(/\s*→\s*/g, '→'); }

function openLogDetail(groupId) {
  const group = currentLogGroups.get(groupId);
  if (!group) return;
  activeLogGroupId = groupId;
  activeLogPage = 1;
  const isImageText = group.target.startsWith('图文 #');
  const contentId = group.target.replace(/^视频 #|^图文 #/, '');
  const content = (isImageText ? imageTextItems : videos).find((item) => item.id === contentId);
  $('#logDetailTitle').textContent = content ? content.title : '完整操作记录';
  $('#logDetailTarget').textContent = group.target;
  renderLogDetailPage();
  $('#logDetailModal').hidden = false;
}

function renderLogDetailPage() {
  const group = currentLogGroups.get(activeLogGroupId);
  if (!group) return;
  const totalPages = Math.max(1, Math.ceil(group.entries.length / LOG_PAGE_SIZE));
  activeLogPage = Math.min(Math.max(activeLogPage, 1), totalPages);
  const start = (activeLogPage - 1) * LOG_PAGE_SIZE;
  const pageItems = group.entries.slice(start, start + LOG_PAGE_SIZE);
  $('#logDetailList').innerHTML = pageItems.map((log) => `<div class="detail-log-row"><div class="detail-log-time"><small>操作时间</small>${escapeHtml(log.time)}</div><div class="detail-log-operator"><small>操作人</small><strong>${escapeHtml(log.operatorName)}</strong><em>${escapeHtml(log.operator)}</em></div><div class="detail-log-type"><small>操作类型</small>${escapeHtml(log.type)}</div><div class="detail-log-result"><small>审核结果变更</small><span class="status-pill ${statusClass(log.status)}">${escapeHtml(log.result)}</span></div><div class="detail-log-evidence"><small>审核说明</small>${escapeHtml(log.evidence || '暂无审核说明')}</div></div>`).join('');
  $('#logPageSummary').textContent = `第 ${activeLogPage} / ${totalPages} 页 · 共 ${group.entries.length} 条`;
  $('#logPrevPage').disabled = activeLogPage === 1;
  $('#logNextPage').disabled = activeLogPage === totalPages;
}

function closeLogDetail() { $('#logDetailModal').hidden = true; }

function applyLogFilters() {
  const type = $('#logTypeFilter').value; const operator = $('#operatorFilter').value.trim().toLowerCase(); const target = $('#targetFilter').value.trim().toLowerCase();
  renderLogs(logs.filter((log) => (!type || log.type === type) && (!operator || `${log.operator} ${log.operatorName}`.toLowerCase().includes(operator)) && (!target || log.target.toLowerCase().includes(target))));
}

function resetLogFilters() { $('#logTypeFilter').value = ''; $('#operatorFilter').value = ''; $('#targetFilter').value = ''; renderLogs(); }

function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400); }

function switchView(view) { currentView = view; $$('.nav-item').forEach((item) => item.classList.toggle('is-active', item.dataset.view === view)); $('#queueView').classList.toggle('is-visible', view === 'queue'); $('#imageTextView').classList.toggle('is-visible', view === 'imageText'); $('#authorView').classList.toggle('is-visible', view === 'author'); $('#relatedView').classList.toggle('is-visible', view === 'related'); $('#logsView').classList.toggle('is-visible', view === 'logs'); if (view === 'imageText') renderImageTextQueue(); if (view === 'author') renderAuthorPage(); if (view === 'related') renderRelatedReview(); if (view === 'logs') renderLogs(); }

$$('.nav-item').forEach((item) => item.addEventListener('click', () => switchView(item.dataset.view)));
$('#applyFilters').addEventListener('click', applyFilters);
$('#clearFilters').addEventListener('click', clearFilters);
$('#machineTagTrigger').addEventListener('click', () => toggleMachineTagMenu());
$$('input[name="machineTagFilter"]').forEach((input) => input.addEventListener('change', updateMachineTagTrigger));
document.addEventListener('click', (event) => { if (!event.target.closest('#machineTagSelect')) toggleMachineTagMenu(false); });
$('#qualityTagTrigger').addEventListener('click', () => toggleQualityTagMenu());
$$('input[name="qualityTagFilter"]').forEach((input) => input.addEventListener('change', updateQualityTagTrigger));
document.addEventListener('click', (event) => { if (!event.target.closest('#qualityTagSelect')) toggleQualityTagMenu(false); });
document.addEventListener('click', (event) => { if (!event.target.closest('#qualityRejectSelect')) toggleQualityRejectMenu(false); });
$('#applyLogFilters').addEventListener('click', applyLogFilters);
$('#resetLogFilters').addEventListener('click', resetLogFilters);
$('#keywordFilter').addEventListener('keydown', (event) => { if (event.key === 'Enter') applyFilters(); });
$('#applyImageTextFilters').addEventListener('click', applyImageTextFilters);
$('#clearImageTextFilters').addEventListener('click', clearImageTextFilters);
$('#imageTextMachineTagTrigger').addEventListener('click', () => toggleImageTextMachineTagMenu());
$$('input[name="imageTextMachineTagFilter"]').forEach((input) => input.addEventListener('change', updateImageTextMachineTagTrigger));
document.addEventListener('click', (event) => { if (!event.target.closest('#imageTextMachineTagSelect')) toggleImageTextMachineTagMenu(false); });
$('#imageTextKeywordFilter').addEventListener('keydown', (event) => { if (event.key === 'Enter') applyImageTextFilters(); });
$('#selectAllVideos').addEventListener('change', (event) => { filteredVideos.forEach((video) => event.target.checked ? selectedIds.add(video.id) : selectedIds.delete(video.id)); renderVideoList(); });
$('#openBatchAction').addEventListener('click', openBatchModal);
$('#closeBatchModal').addEventListener('click', closeBatchModal);
$('#batchAction').addEventListener('change', () => { $('#batchReasonFields').hidden = $('#batchAction').value !== 'reject'; });
$('#batchNext').addEventListener('click', showBatchConfirm);
$('#batchBack').addEventListener('click', () => { $('#batchStepConfirm').hidden = true; $('#batchStepForm').hidden = false; });
$('#batchConfirm').addEventListener('click', executeBatchAction);
$('#batchModal').addEventListener('click', (event) => { if (event.target.id === 'batchModal') closeBatchModal(); });
$('#authorHomeButton').addEventListener('click', () => { const video = videos.find((item) => item.id === selectedId); if (video) showAuthorPage(video.author.id); });
$('#authorBackToQueue').addEventListener('click', () => switchView('queue'));
$('#authorBatchReject').addEventListener('click', openAuthorRejectModal);
$('#closeAuthorRejectModal').addEventListener('click', closeAuthorRejectModal);
$('#closeAuthorRejectModalSecondary').addEventListener('click', closeAuthorRejectModal);
$('#confirmAuthorReject').addEventListener('click', executeAuthorReject);
$('#authorRejectModal').addEventListener('click', (event) => { if (event.target.id === 'authorRejectModal') closeAuthorRejectModal(); });
$('#applyRelatedFilters').addEventListener('click', applyRelatedFilters);
$('#clearRelatedFilters').addEventListener('click', clearRelatedFilters);
$('#relatedKeywordFilter').addEventListener('keydown', (event) => { if (event.key === 'Enter') applyRelatedFilters(); });
$('#closeEpisodeRejectModal').addEventListener('click', closeEpisodeRejectModal);
$('#closeEpisodeRejectModalSecondary').addEventListener('click', closeEpisodeRejectModal);
$('#confirmEpisodeReject').addEventListener('click', executeEpisodeReject);
$('#episodeRejectModal').addEventListener('click', (event) => { if (event.target.id === 'episodeRejectModal') closeEpisodeRejectModal(); });
$('#closeRelatedRejectModal').addEventListener('click', closeRelatedRejectModal);
$('#closeRelatedRejectModalSecondary').addEventListener('click', closeRelatedRejectModal);
$('#confirmRelatedReject').addEventListener('click', executeRelatedReject);
$('#relatedRejectModal').addEventListener('click', (event) => { if (event.target.id === 'relatedRejectModal') closeRelatedRejectModal(); });
$('#closeRelatedVideoModal').addEventListener('click', closeRelatedVideoModal);
$('#relatedVideoModal').addEventListener('click', (event) => { if (event.target.id === 'relatedVideoModal') closeRelatedVideoModal(); });
$('#closeLogDetail').addEventListener('click', closeLogDetail);
$('#logPrevPage').addEventListener('click', () => { activeLogPage -= 1; renderLogDetailPage(); });
$('#logNextPage').addEventListener('click', () => { activeLogPage += 1; renderLogDetailPage(); });
$('#logDetailModal').addEventListener('click', (event) => { if (event.target.id === 'logDetailModal') closeLogDetail(); });

renderQueue();
renderLogs();
