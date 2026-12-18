(() => {
  'use strict';

  const AUDIT = {
    NOT_SUBMITTED: '未提交',
    PENDING_FIRST: '首次审核中',
    REJECTED_FIRST: '首次审核驳回',
    APPROVED: '审核通过',
    PENDING_EDIT: '修改审核中',
    REJECTED_EDIT: '修改审核驳回',
    REVIEW_REVOKED: '审核改判驳回',
    PENDING_REMEDIATION: '整改审核中',
    REJECTED_REMEDIATION: '整改审核驳回'
  };
  const SHELF = {
    PENDING_ONLINE: '待上架',
    ONLINE: '已上架',
    OFFLINE_OPS: '运营强制下架',
    DELETED: '已删除',
    DISSOLVED: '已解散'
  };
  const RELATION = { DRAFT: '草稿', EFFECTIVE: '生效', DELETED: '删除' };
  const VISIBILITY = {
    VISIBLE: 'C端可见',
    BLOCKED_BY_VIDEO_SHELF: '视频上架状态阻断',
    BLOCKED_BY_VIDEO_AUDIT: '视频审核状态阻断',
    BLOCKED_BY_COLLECTION_SHELF: '合集上架状态阻断',
    BLOCKED_BY_COLLECTION_AUDIT: '合集审核状态阻断',
    DELETED: '关系已删除'
  };
  const ROLES = {
    overview: '状态机总览',
    ugc: 'UGC作者中心',
    aigc: 'AIGC生产后台',
    review: '审核后台',
    ops: '运营后台',
    consumer: 'C端消费App'
  };
  const ROLE_DESC = {
    overview: '看清视频、合集、关系三层状态如何联动。',
    ugc: '上传、编辑、组织合集并查看审核反馈。',
    aigc: '模拟内部 AIGC 生产完成后的同一套状态流。',
    review: '处理首次审核、修改审核和审核改判。',
    ops: '处理版权/合规类强制下架与恢复上架。',
    consumer: '只展示当前真实可消费的有效内容。'
  };
  const SCENARIOS = [
    ['ugc-bind', 'UGC上传后加入合集', '审核未完成也可组织关系并配置付费'],
    ['approve-both', '视频/合集审核通过', '关系自动生效，C端出现合集'],
    ['empty-collection', '无有效视频隐藏合集', 'C端不展示空合集，作者端保留异常状态'],
    ['first-reject', '首次驳回后整改提审', '视频修改视频+图文，重新进入审核'],
    ['first-rejudge-reject', '首次通过后改判驳回', '内容转为待上架，关系保留但C端隐藏'],
    ['first-rejudge-pass', '首次驳回后改判通过', '内容自动上架，不要求作者重提'],
    ['edit-pending', '修改审核中保留旧版本', 'C端继续展示原线上版本'],
    ['collection-edit-pending', '合集图文修改审核中', 'C端继续展示合集旧版本图文'],
    ['edit-rejudge-reject', '修改通过后改判驳回', '恢复原线上版本且保持上架'],
    ['edit-rejudge-pass', '修改驳回后改判通过', '发布修改版本且保持上架'],
    ['concurrent-lock', '并发改判锁', '修改提交被阻断，修改版本必须独立审核'],
    ['ops-relist', '运营下架后重新上架', '关系、排序和付费配置自动恢复'],
    ['delete-dissolve', '删除视频/解散合集', '关系进入删除状态'],
    ['aigc-flow', 'AIGC全链路', 'AIGC与UGC共用同一套状态机'],
    ['partial-collection', '合集部分视频异常', 'C端只展示有效视频']
  ];

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const id = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const formatTime = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  };
  const formatDate = () => new Date().toISOString().slice(0, 10);
  const today = formatDate();

  const statusClass = (value) => {
    const text = String(value || '');
    if (/通过|已上架|生效|可见|恢复/.test(text)) return 'green';
    if (/审核中|待上架|草稿|修改|等待/.test(text)) return 'orange';
    if (/驳回|下架|删除|解散|阻断|不可/.test(text)) return 'red';
    if (/AIGC|改判/.test(text)) return 'purple';
    return 'blue';
  };
  const badge = (text, tone = statusClass(text)) => `<span class="badge ${tone}">${esc(text)}</span>`;
  const btn = (label, action, tone = '', attrs = '') => `<button class="btn ${tone}" data-action="${action}" ${attrs}>${label}</button>`;
  const iconFor = (type) => type === 'VIDEO' ? '▶' : type === 'COLLECTION' ? '▤' : '↔';
  const typeLabel = (type) => type === 'VIDEO' ? '视频' : type === 'COLLECTION' ? '合集' : '关系';
  const taskTypeLabel = (type) => ({ FIRST_REVIEW: '首次审核', EDIT_REVIEW: '修改审核', REMEDIATION: '整改审核' }[type] || type);

  function makeVersion(versionId, contentId, contentType, title, cover, description, note) {
    return { id: versionId, contentId, contentType, title, cover, description: description || '', note: note || '', createdAt: today };
  }

  function createSeed() {
    const versions = {
      'v-101-1': makeVersion('v-101-1', 'v-101', 'VIDEO', '为什么鸟能飞起来？', 'orange', '从翅膀、空气和力的角度解释鸟类飞行。', 'UGC 首次审核通过版本'),
      'v-102-1': makeVersion('v-102-1', 'v-102', 'VIDEO', '为什么月亮有时候圆有时候不圆？', 'blue', '用简单动画讲清月相变化。', 'UGC 等待首次审核版本'),
      'v-103-1': makeVersion('v-103-1', 'v-103', 'VIDEO', '火山为什么会喷发？', 'green', 'AIGC 生成的地球科学短视频。', 'AIGC 已发布版本'),
      'v-104-1': makeVersion('v-104-1', 'v-104', 'VIDEO', '恐龙真的会灭绝吗？', 'purple', '从环境变化看恐龙灭绝。', '用于首次审核改判演示的线上版本'),
      'v-105-1': makeVersion('v-105-1', 'v-105', 'VIDEO', '生活里的力', 'orange', '观察生活中的推、拉、摩擦。', '用于修改审核改判演示的线上版本'),
      'c-101-1': makeVersion('c-101-1', 'c-101', 'COLLECTION', '小学科学启蒙', 'blue', '从自然现象开始认识科学。', 'UGC 已发布合集'),
      'c-102-1': makeVersion('c-102-1', 'c-102', 'COLLECTION', 'AIGC 地球科学实验室', 'purple', 'AIGC 生产的科学视频合集。', 'AIGC 等待图文审核合集'),
      'c-103-1': makeVersion('c-103-1', 'c-103', 'COLLECTION', '待补充的科学专题', 'green', '当前没有有效视频的合集。', '用于 C 端隐藏空合集演示')
    };
    return {
      activeRole: 'overview',
      activeScenario: 'seed',
      selected: { type: 'VIDEO', id: 'v-101' },
      selectedTaskId: '',
      toast: null,
      locks: {},
      videos: [
        { id: 'v-101', contentType: 'VIDEO', sourceType: 'UGC', ownerId: 'creator_001', title: '为什么鸟能飞起来？', currentVersionId: 'v-101-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 6, cover: 'orange', updatedAt: '2026-12-09 14:20' },
        { id: 'v-102', contentType: 'VIDEO', sourceType: 'UGC', ownerId: 'creator_001', title: '为什么月亮有时候圆有时候不圆？', currentVersionId: 'v-102-1', draftVersionId: null, auditStatus: 'PENDING_FIRST', shelfStatus: 'PENDING_ONLINE', publishedVersionApproved: false, lastAuditResult: 'PENDING_FIRST', auditReason: '', contentRevision: 3, cover: 'blue', updatedAt: '2026-12-09 14:25' },
        { id: 'v-103', contentType: 'VIDEO', sourceType: 'AIGC', ownerId: 'aigc_lab', title: '火山为什么会喷发？', currentVersionId: 'v-103-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 4, cover: 'green', updatedAt: '2026-12-09 13:50' },
        { id: 'v-104', contentType: 'VIDEO', sourceType: 'AIGC', ownerId: 'aigc_lab', title: '恐龙真的会灭绝吗？', currentVersionId: 'v-104-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 7, cover: 'purple', updatedAt: '2026-12-09 13:40' },
        { id: 'v-105', contentType: 'VIDEO', sourceType: 'UGC', ownerId: 'creator_001', title: '生活里的力', currentVersionId: 'v-105-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 8, cover: 'orange', updatedAt: '2026-12-09 12:40' }
      ],
      collections: [
        { id: 'c-101', contentType: 'COLLECTION', sourceType: 'UGC', ownerId: 'creator_001', title: '小学科学启蒙', currentVersionId: 'c-101-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 5, cover: 'blue', updatedAt: '2026-12-09 14:10' },
        { id: 'c-102', contentType: 'COLLECTION', sourceType: 'AIGC', ownerId: 'aigc_lab', title: 'AIGC 地球科学实验室', currentVersionId: 'c-102-1', draftVersionId: null, auditStatus: 'PENDING_FIRST', shelfStatus: 'PENDING_ONLINE', publishedVersionApproved: false, lastAuditResult: 'PENDING_FIRST', auditReason: '', contentRevision: 2, cover: 'purple', updatedAt: '2026-12-09 13:56' },
        { id: 'c-103', contentType: 'COLLECTION', sourceType: 'UGC', ownerId: 'creator_001', title: '待补充的科学专题', currentVersionId: 'c-103-1', draftVersionId: null, auditStatus: 'APPROVED', shelfStatus: 'ONLINE', publishedVersionApproved: true, lastAuditResult: 'APPROVED', auditReason: '', contentRevision: 1, cover: 'green', updatedAt: '2026-12-09 12:00' }
      ],
      relations: [
        { id: 'r-101', collectionId: 'c-101', videoId: 'v-101', relationStatus: 'EFFECTIVE', sortOrder: 1, paidConfig: false, effectivePaid: false, visibilityStatus: 'VISIBLE', createdBy: 'creator_001' },
        { id: 'r-102', collectionId: 'c-101', videoId: 'v-102', relationStatus: 'DRAFT', sortOrder: 2, paidConfig: true, effectivePaid: false, visibilityStatus: 'BLOCKED_BY_VIDEO_AUDIT', createdBy: 'creator_001' },
        { id: 'r-103', collectionId: 'c-102', videoId: 'v-103', relationStatus: 'DRAFT', sortOrder: 1, paidConfig: true, effectivePaid: false, visibilityStatus: 'BLOCKED_BY_COLLECTION_AUDIT', createdBy: 'aigc_lab' }
      ],
      reviewTasks: [
        { id: 'task-v102-first', targetType: 'VIDEO', targetId: 'v-102', type: 'FIRST_REVIEW', versionId: 'v-102-1', baseVersionId: null, status: 'PENDING', result: null, canRejudge: false, rejudgeResult: null, reason: '', reviewer: null, createdAt: '2026-12-09 14:25' },
        { id: 'task-c102-first', targetType: 'COLLECTION', targetId: 'c-102', type: 'FIRST_REVIEW', versionId: 'c-102-1', baseVersionId: null, status: 'PENDING', result: null, canRejudge: false, rejudgeResult: null, reason: '', reviewer: null, createdAt: '2026-12-09 13:56' },
        { id: 'task-v104-first-done', targetType: 'VIDEO', targetId: 'v-104', type: 'FIRST_REVIEW', versionId: 'v-104-1', baseVersionId: null, status: 'APPROVED', result: 'APPROVED', canRejudge: true, rejudgeResult: null, reason: '', reviewer: '审核员 01', createdAt: '2026-12-09 13:40' }
      ],
      versions,
      eventLogs: [
        { id: 'event-seed-1', at: '14:25:00', actor: 'UGC作者中心', action: '上传视频', targetType: 'VIDEO', targetId: 'v-102', detail: '视频进入首次审核，当前待上架' },
        { id: 'event-seed-2', at: '14:25:10', actor: 'UGC作者中心', action: '加入合集并设置付费', targetType: 'RELATION', targetId: 'r-102', detail: '关系为草稿，目标付费配置为开启' },
        { id: 'event-seed-3', at: '13:56:00', actor: 'AIGC生产后台', action: '创建合集', targetType: 'COLLECTION', targetId: 'c-102', detail: '合集图文等待审核' }
      ],
      operationLogs: []
    };
  }

  let state = createSeed();
  let toastTimer;

  function contentList(type) {
    return type === 'VIDEO' ? state.videos : state.collections;
  }
  function getContent(type, contentId) {
    return contentList(type).find((item) => item.id === contentId) || null;
  }
  function getVideo(videoId) { return state.videos.find((item) => item.id === videoId) || null; }
  function getCollection(collectionId) { return state.collections.find((item) => item.id === collectionId) || null; }
  function getRelation(relationId) { return state.relations.find((item) => item.id === relationId) || null; }
  function getVersion(versionId) { return state.versions[versionId] || null; }
  function getTask(taskId) { return state.reviewTasks.find((item) => item.id === taskId) || null; }
  function relationsForCollection(collectionId) { return state.relations.filter((item) => item.collectionId === collectionId && item.relationStatus !== 'DELETED'); }
  function relationsForVideo(videoId) { return state.relations.filter((item) => item.videoId === videoId && item.relationStatus !== 'DELETED'); }
  function activeRelationForVideo(videoId) { return state.relations.find((item) => item.videoId === videoId && item.relationStatus !== 'DELETED'); }
  function demoteVideoRelationsToDraft(videoId) {
    const relations = relationsForVideo(videoId);
    relations.forEach((relation) => {
      relation.relationStatus = 'DRAFT';
      relation.effectivePaid = false;
    });
    return relations.length;
  }
  function versionTitle(content) { return getVersion(content.currentVersionId)?.title || content.title; }
  function currentVersion(content) { return getVersion(content.currentVersionId); }
  function draftVersion(content) { return getVersion(content.draftVersionId); }
  function isPublished(content) {
    return Boolean(content && content.publishedVersionApproved && content.shelfStatus === 'ONLINE');
  }
  function isVideoConsumable(video) { return isPublished(video); }
  function isCollectionBaseEligible(collection) {
    return Boolean(collection && collection.publishedVersionApproved && collection.shelfStatus === 'ONLINE');
  }
  function canSubmitEdit(content) { return Boolean(content && isPublished(content) && content.auditStatus !== 'PENDING_EDIT' && !content.draftVersionId); }
  function isCollectionConsumable(collection) {
    if (!isCollectionBaseEligible(collection)) return false;
    return relationsForCollection(collection.id).some((relation) => relation.relationStatus === 'EFFECTIVE' && isVideoConsumable(getVideo(relation.videoId)));
  }
  function relationVisibility(relation) {
    if (!relation || relation.relationStatus === 'DELETED') return 'DELETED';
    const collection = getCollection(relation.collectionId);
    const video = getVideo(relation.videoId);
    if (!isCollectionBaseEligible(collection)) {
      if (collection?.shelfStatus !== 'ONLINE') return 'BLOCKED_BY_COLLECTION_SHELF';
      return 'BLOCKED_BY_COLLECTION_AUDIT';
    }
    if (!isVideoConsumable(video)) {
      if (video?.shelfStatus !== 'ONLINE') return 'BLOCKED_BY_VIDEO_SHELF';
      return 'BLOCKED_BY_VIDEO_AUDIT';
    }
    if (relation.relationStatus !== 'EFFECTIVE') return 'BLOCKED_BY_VIDEO_AUDIT';
    return 'VISIBLE';
  }
  function refreshDerived({ recordActivation = false } = {}) {
    state.relations.forEach((relation) => {
      const collection = getCollection(relation.collectionId);
      const video = getVideo(relation.videoId);
      if (relation.relationStatus === 'DRAFT' && isCollectionBaseEligible(collection) && isVideoConsumable(video)) {
        relation.relationStatus = 'EFFECTIVE';
        if (recordActivation) recordEvent('状态服务', '关系自动生效', 'RELATION', relation.id, `合集和视频均满足条件，排序 ${relation.sortOrder}`);
      }
      relation.visibilityStatus = relationVisibility(relation);
      relation.effectivePaid = relation.relationStatus === 'EFFECTIVE' && relation.visibilityStatus === 'VISIBLE' && Boolean(relation.paidConfig);
    });
  }
  function cVisibleVideos() { return state.videos.filter(isVideoConsumable); }
  function cVisibleCollections() { return state.collections.filter(isCollectionConsumable); }
  function collectionVisibleVideos(collectionId) {
    return relationsForCollection(collectionId)
      .filter((relation) => relation.relationStatus === 'EFFECTIVE' && relationVisibility(relation) === 'VISIBLE')
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((relation) => getVideo(relation.videoId))
      .filter(Boolean);
  }
  function relationBlocker(relation) {
    if (!relation) return '无关系';
    if (relation.relationStatus === 'DRAFT') {
      const collection = getCollection(relation.collectionId);
      const video = getVideo(relation.videoId);
      if (!isCollectionBaseEligible(collection)) return `等待合集审核：${AUDIT[collection?.auditStatus] || SHELF[collection?.shelfStatus] || '未满足'}`;
      if (!isVideoConsumable(video)) return `等待视频审核/上架：${AUDIT[video?.auditStatus] || SHELF[video?.shelfStatus] || '未满足'}`;
      return '等待关系自动生效';
    }
    if (relation.visibilityStatus !== 'VISIBLE') return VISIBILITY[relation.visibilityStatus] || '内容暂不可见';
    return '关系可见';
  }
  function recordEvent(actor, action, targetType, targetId, detail, tone = '') {
    state.eventLogs.unshift({ id: id('event'), at: formatTime(), actor, action, targetType, targetId, detail, tone });
  }
  function recordOperation(actor, action, targetType, targetId, detail) {
    state.operationLogs.unshift({ id: id('op'), at: formatTime(), actor, action, targetType, targetId, detail });
  }
  function showToast(message, tone = 'info') {
    state.toast = { message, tone };
    render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { state.toast = null; render(); }, 3200);
  }
  function capture(content) {
    return { auditStatus: content.auditStatus, shelfStatus: content.shelfStatus, currentVersionId: content.currentVersionId, draftVersionId: content.draftVersionId };
  }
  function touch(content) { content.contentRevision += 1; content.updatedAt = `${today} ${formatTime().slice(0, 5)}`; }
  function captureText(change) { return `${change.auditStatus} / ${change.shelfStatus}`; }
  function taskForContent(contentId, type = '') {
    return state.reviewTasks.find((task) => task.targetId === contentId && (!type || task.type === type) && task.status === 'PENDING') || null;
  }
  function addTask(targetType, targetId, type, versionId, baseVersionId = null) {
    const existing = state.reviewTasks.find((task) => task.targetId === targetId && task.versionId === versionId && task.type === type && task.status === 'PENDING');
    if (existing) return existing;
    const task = { id: id('task'), targetType, targetId, type, versionId, baseVersionId, status: 'PENDING', result: null, canRejudge: false, rejudgeResult: null, reason: '', reviewer: null, createdAt: `${today} ${formatTime().slice(0, 5)}` };
    state.reviewTasks.unshift(task);
    return task;
  }
  function failIfLocked(content, expectedRevision) {
    const lock = state.locks[content.id];
    if (lock || (typeof expectedRevision === 'number' && expectedRevision !== content.contentRevision)) {
      recordEvent('系统', '操作被阻断', content.contentType, content.id, `CONTENT_STATE_CHANGED · 当前 revision ${content.contentRevision}`, 'danger');
      showToast('内容状态刚发生变化，请刷新后重新提交', 'error');
      return true;
    }
    return false;
  }

  function submitVideo({ sourceType = 'UGC', title = '新生产视频', cover = 'blue' } = {}) {
    const videoId = id('video');
    const versionId = `${videoId}-v1`;
    state.versions[versionId] = makeVersion(versionId, videoId, 'VIDEO', title, cover, '新上传的视频内容。', `${sourceType} 新生产版本`);
    state.videos.unshift({ id: videoId, contentType: 'VIDEO', sourceType, ownerId: sourceType === 'UGC' ? 'creator_001' : 'aigc_lab', title, currentVersionId: versionId, draftVersionId: null, auditStatus: 'PENDING_FIRST', shelfStatus: 'PENDING_ONLINE', publishedVersionApproved: false, lastAuditResult: 'PENDING_FIRST', auditReason: '', contentRevision: 1, cover, updatedAt: `${today} ${formatTime().slice(0, 5)}` });
    const task = addTask('VIDEO', videoId, 'FIRST_REVIEW', versionId);
    recordEvent(sourceType === 'UGC' ? 'UGC作者中心' : 'AIGC生产后台', '上传/生产视频', 'VIDEO', videoId, '视频进入首次审核，当前待上架', 'info');
    state.selected = { type: 'VIDEO', id: videoId };
    state.selectedTaskId = task.id;
    refreshDerived();
    return videoId;
  }

  function createCollection({ sourceType = 'UGC', title = '新建科学合集', cover = 'blue' } = {}) {
    const collectionId = id('collection');
    const versionId = `${collectionId}-v1`;
    state.versions[versionId] = makeVersion(versionId, collectionId, 'COLLECTION', title, cover, '新创建的合集简介。', `${sourceType} 新建合集图文`);
    state.collections.unshift({ id: collectionId, contentType: 'COLLECTION', sourceType, ownerId: sourceType === 'UGC' ? 'creator_001' : 'aigc_lab', title, currentVersionId: versionId, draftVersionId: null, auditStatus: 'PENDING_FIRST', shelfStatus: 'PENDING_ONLINE', publishedVersionApproved: false, lastAuditResult: 'PENDING_FIRST', auditReason: '', contentRevision: 1, cover, updatedAt: `${today} ${formatTime().slice(0, 5)}` });
    const task = addTask('COLLECTION', collectionId, 'FIRST_REVIEW', versionId);
    recordEvent(sourceType === 'UGC' ? 'UGC作者中心' : 'AIGC生产后台', '创建合集', 'COLLECTION', collectionId, '合集图文进入首次审核，当前待上架', 'info');
    state.selected = { type: 'COLLECTION', id: collectionId };
    state.selectedTaskId = task.id;
    refreshDerived();
    return collectionId;
  }

  function addVideoToCollection(collectionId, videoId, paidConfig = false) {
    const collection = getCollection(collectionId);
    const video = getVideo(videoId);
    if (!collection || !video) return { ok: false, message: '合集或视频不存在' };
    if (collection.sourceType !== video.sourceType) return { ok: false, message: '只能将同一来源的视频加入该来源合集' };
    if (collection.shelfStatus === 'DISSOLVED') return { ok: false, message: '合集已解散，不能加入视频' };
    if (video.shelfStatus === 'DELETED') return { ok: false, message: '视频已删除，不能加入合集' };
    const active = activeRelationForVideo(videoId);
    if (active) return { ok: false, message: `视频已加入「${getCollection(active.collectionId)?.title || '其他合集'}」，排他合集不可重复加入` };
    const relation = { id: id('relation'), collectionId, videoId, relationStatus: 'DRAFT', sortOrder: relationsForCollection(collectionId).length + 1, paidConfig: Boolean(paidConfig), effectivePaid: false, visibilityStatus: 'BLOCKED_BY_VIDEO_AUDIT', createdBy: collection.ownerId };
    state.relations.push(relation);
    refreshDerived();
    recordEvent(collection.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '加入合集并设置付费', 'RELATION', relation.id, `${video.title} → ${collection.title} · ${paidConfig ? '目标付费' : '目标免费'}`, 'info');
    state.selected = { type: 'RELATION', id: relation.id };
    return { ok: true, relation };
  }

  function setRelationPaidConfig(relationId, paidConfig) {
    const relation = getRelation(relationId);
    if (!relation || relation.relationStatus === 'DELETED') return { ok: false, message: '关系不存在或已删除' };
    relation.paidConfig = Boolean(paidConfig);
    refreshDerived();
    const collection = getCollection(relation.collectionId);
    const video = getVideo(relation.videoId);
    recordEvent(collection?.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '修改合集内视频付费', 'RELATION', relation.id, `${video?.title || relation.videoId} → ${collection?.title || relation.collectionId} · ${relation.paidConfig ? '目标付费' : '目标免费'}`, 'info');
    state.selected = { type: 'RELATION', id: relation.id };
    return { ok: true, relation };
  }

  function removeVideoFromCollection(relationId) {
    const relation = getRelation(relationId);
    if (!relation) return { ok: false, message: '关系不存在' };
    if (relation.relationStatus === 'DELETED') return { ok: false, message: '视频已经移出该合集' };
    relation.relationStatus = 'DELETED';
    relation.effectivePaid = false;
    relation.visibilityStatus = 'DELETED';
    const collection = getCollection(relation.collectionId);
    recordEvent(collection?.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '移出合集', 'RELATION', relation.id, '关系进入删除状态，视频本身不受影响', 'danger');
    refreshDerived();
    state.selected = { type: 'RELATION', id: relation.id };
    return { ok: true };
  }

  function deleteVideo(videoId) {
    const video = getVideo(videoId);
    if (!video) return { ok: false, message: '视频不存在' };
    video.shelfStatus = 'DELETED';
    video.publishedVersionApproved = false;
    video.auditReason = '生产方主动删除';
    touch(video);
    relationsForVideo(videoId).forEach((relation) => { relation.relationStatus = 'DELETED'; relation.effectivePaid = false; relation.visibilityStatus = 'DELETED'; });
    recordEvent(video.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '删除视频', 'VIDEO', videoId, '视频删除，所属合集关系同步删除', 'danger');
    refreshDerived();
    return { ok: true };
  }

  function dissolveCollection(collectionId) {
    const collection = getCollection(collectionId);
    if (!collection) return { ok: false, message: '合集不存在' };
    collection.shelfStatus = 'DISSOLVED';
    collection.publishedVersionApproved = false;
    collection.auditReason = '生产方主动解散';
    touch(collection);
    relationsForCollection(collectionId).forEach((relation) => { relation.relationStatus = 'DELETED'; relation.effectivePaid = false; relation.visibilityStatus = 'DELETED'; });
    recordEvent(collection.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '解散合集', 'COLLECTION', collectionId, '合集解散，所有合集-视频关系同步删除', 'danger');
    refreshDerived();
    return { ok: true };
  }

  function submitEdit(contentId, patch = {}, expectedRevision) {
    const type = patch.contentType || (getVideo(contentId) ? 'VIDEO' : 'COLLECTION');
    const content = getContent(type, contentId);
    if (!content) return { ok: false, message: '内容不存在' };
    if (content.auditStatus === 'PENDING_EDIT' || content.draftVersionId) return { ok: false, message: '已有修改版本正在审核，请等待本次审核完成' };
    if (!isPublished(content)) return { ok: false, message: '只有当前已上架内容可以提交修改审核' };
    if (failIfLocked(content, expectedRevision)) return { ok: false, code: 'CONTENT_STATE_CHANGED' };
    const baseVersionId = content.currentVersionId;
    const base = currentVersion(content);
    const versionId = `${content.id}-v${content.contentRevision + 1}`;
    const next = makeVersion(versionId, content.id, content.contentType, patch.title || base.title, patch.cover || base.cover, patch.description ?? base.description, '已上架内容的修改版本');
    state.versions[versionId] = next;
    content.draftVersionId = versionId;
    content.auditStatus = 'PENDING_EDIT';
    content.lastAuditResult = 'PENDING_EDIT';
    touch(content);
    const task = addTask(content.contentType, content.id, 'EDIT_REVIEW', versionId, baseVersionId);
    task.baseShelfStatus = 'ONLINE';
    recordEvent(content.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '提交修改审核', content.contentType, content.id, `线上继续使用 ${baseVersionId}，待审版本 ${versionId}`, 'warn');
    state.selected = { type: content.contentType, id: content.id };
    state.selectedTaskId = task.id;
    refreshDerived();
    return { ok: true, task };
  }

  function submitCorrection(contentId, patch = {}) {
    const type = getVideo(contentId) ? 'VIDEO' : 'COLLECTION';
    const content = getContent(type, contentId);
    if (!content) return { ok: false, message: '内容不存在' };
    if (!['REVIEW_REVOKED', 'REJECTED_FIRST', 'REJECTED_REMEDIATION'].includes(content.auditStatus)) return { ok: false, message: '当前内容不需要整改提审' };
    if (state.locks[content.id]) return { ok: false, message: '审核改判锁定中，请刷新后重试' };
    const base = currentVersion(content);
    const versionId = `${content.id}-v${content.contentRevision + 1}`;
    state.versions[versionId] = makeVersion(versionId, content.id, content.contentType, patch.title || `${base.title}（整改版）`, patch.cover || base.cover, patch.description ?? base.description, '审核改判后的整改版本');
    content.draftVersionId = versionId;
    content.auditStatus = 'PENDING_REMEDIATION';
    content.shelfStatus = 'PENDING_ONLINE';
    content.publishedVersionApproved = false;
    content.lastAuditResult = 'PENDING_REMEDIATION';
    touch(content);
    const task = addTask(content.contentType, content.id, 'REMEDIATION', versionId, content.currentVersionId);
    recordEvent(content.sourceType === 'AIGC' ? 'AIGC生产后台' : 'UGC作者中心', '整改并重新提审', content.contentType, content.id, `待审整改版本 ${versionId}，当前待上架`, 'warn');
    state.selected = { type: content.contentType, id: content.id };
    state.selectedTaskId = task.id;
    refreshDerived();
    return { ok: true, task };
  }

  function reviewPass(taskId) {
    const task = getTask(taskId);
    if (!task || task.status !== 'PENDING') return { ok: false, message: '审核任务已处理或不存在' };
    const content = getContent(task.targetType, task.targetId);
    if (!content) return { ok: false, message: '审核对象不存在' };
    const before = capture(content);
    if (task.type === 'EDIT_REVIEW') {
      content.currentVersionId = task.versionId;
      content.draftVersionId = null;
      content.auditStatus = 'APPROVED';
      content.shelfStatus = content.shelfStatus === 'PENDING_ONLINE' && task.baseShelfStatus === 'ONLINE' ? 'ONLINE' : before.shelfStatus;
      content.publishedVersionApproved = true;
    } else {
      content.currentVersionId = task.versionId;
      content.draftVersionId = null;
      content.auditStatus = 'APPROVED';
      content.shelfStatus = 'ONLINE';
      content.publishedVersionApproved = true;
    }
    content.lastAuditResult = 'APPROVED';
    content.auditReason = '';
    touch(content);
    task.status = 'APPROVED'; task.result = 'APPROVED'; task.canRejudge = true; task.reviewer = '审核员 01'; task.reviewedAt = `${today} ${formatTime().slice(0, 5)}`;
    recordEvent('审核后台', '审核通过', task.targetType, task.targetId, `${captureText(before)} → ${AUDIT.APPROVED} / ${SHELF[content.shelfStatus]}，版本 ${task.versionId}`, 'success');
    refreshDerived({ recordActivation: true });
    state.selectedTaskId = task.id;
    state.selected = { type: task.targetType, id: task.targetId };
    return { ok: true };
  }

  function reviewReject(taskId, reason = '内容与标题或封面不一致') {
    const task = getTask(taskId);
    if (!task || task.status !== 'PENDING') return { ok: false, message: '审核任务已处理或不存在' };
    const content = getContent(task.targetType, task.targetId);
    if (!content) return { ok: false, message: '审核对象不存在' };
    const before = capture(content);
    if (task.type === 'EDIT_REVIEW') {
      content.draftVersionId = null;
      content.auditStatus = 'REJECTED_EDIT';
      content.lastAuditResult = 'REJECTED_EDIT';
      content.publishedVersionApproved = true;
      content.shelfStatus = before.shelfStatus;
    } else {
      content.draftVersionId = null;
      content.auditStatus = task.type === 'REMEDIATION' ? 'REJECTED_REMEDIATION' : 'REJECTED_FIRST';
      content.lastAuditResult = content.auditStatus;
      content.shelfStatus = 'PENDING_ONLINE';
      content.publishedVersionApproved = false;
    }
    content.auditReason = reason;
    touch(content);
    task.status = 'REJECTED'; task.result = 'REJECTED'; task.canRejudge = true; task.reason = reason; task.reviewer = '审核员 01'; task.reviewedAt = `${today} ${formatTime().slice(0, 5)}`;
    recordEvent('审核后台', '审核驳回', task.targetType, task.targetId, `${captureText(before)} → ${AUDIT[content.auditStatus]} / ${SHELF[content.shelfStatus]} · ${reason}`, 'danger');
    refreshDerived();
    state.selectedTaskId = task.id;
    state.selected = { type: task.targetType, id: task.targetId };
    return { ok: true };
  }

  function rejudgeFirstReview(taskId, result, reason = '补充发现内容不符合平台规范') {
    const task = getTask(taskId);
    if (!task || task.type === 'EDIT_REVIEW' || !task.canRejudge) return { ok: false, message: '该任务不支持首次审核改判' };
    const content = getContent(task.targetType, task.targetId);
    if (!content) return { ok: false, message: '审核对象不存在' };
    const before = capture(content);
    state.locks[content.id] = { type: 'REJUDGE', targetVersionId: task.versionId };
    task.rejudgeResult = result; task.rejudgeReason = reason; task.rejudgeAt = `${today} ${formatTime().slice(0, 5)}`;
    if (result === 'REJECTED') {
      content.auditStatus = 'REVIEW_REVOKED';
      content.lastAuditResult = 'APPROVED_TO_REJECTED';
      content.shelfStatus = 'PENDING_ONLINE';
      content.publishedVersionApproved = false;
      content.auditReason = reason;
      const relationCount = content.contentType === 'VIDEO' ? demoteVideoRelationsToDraft(content.id) : 0;
      recordEvent('审核后台', '首次审核改判驳回', task.targetType, task.targetId, `${captureText(before)} → ${AUDIT.REVIEW_REVOKED} / ${SHELF.PENDING_ONLINE} · ${relationCount ? `${relationCount} 条视频关系转为草稿 · ` : ''}${reason}`, 'danger');
    } else {
      content.auditStatus = 'APPROVED';
      content.lastAuditResult = 'REJECTED_TO_APPROVED';
      content.shelfStatus = 'ONLINE';
      content.publishedVersionApproved = true;
      content.auditReason = '';
      recordEvent('审核后台', '首次审核改判通过', task.targetType, task.targetId, `${captureText(before)} → ${AUDIT.APPROVED} / ${SHELF.ONLINE} · 当前版本自动上架`, 'success');
    }
    touch(content);
    delete state.locks[content.id];
    refreshDerived({ recordActivation: true });
    state.selectedTaskId = task.id;
    state.selected = { type: task.targetType, id: task.targetId };
    return { ok: true };
  }

  function rejudgeEditReview(taskId, result, reason = '修改版本复核结果发生变化') {
    const task = getTask(taskId);
    if (!task || task.type !== 'EDIT_REVIEW' || !task.canRejudge) return { ok: false, message: '该任务不支持修改审核改判' };
    const content = getContent(task.targetType, task.targetId);
    if (!content) return { ok: false, message: '审核对象不存在' };
    const before = capture(content);
    state.locks[content.id] = { type: 'REJUDGE_EDIT', targetVersionId: task.versionId };
    task.rejudgeResult = result; task.rejudgeReason = reason; task.rejudgeAt = `${today} ${formatTime().slice(0, 5)}`;
    if (result === 'REJECTED') {
      content.currentVersionId = task.baseVersionId || content.currentVersionId;
      content.draftVersionId = null;
      content.auditStatus = 'APPROVED';
      content.lastAuditResult = 'EDIT_APPROVED_TO_REJECTED';
      content.shelfStatus = 'ONLINE';
      content.publishedVersionApproved = true;
      content.auditReason = reason;
      recordEvent('审核后台', '修改审核改判驳回', task.targetType, task.targetId, `恢复线上版本 ${content.currentVersionId}，${captureText(before)} → ${AUDIT.APPROVED} / ${SHELF.ONLINE}`, 'danger');
    } else {
      content.currentVersionId = task.versionId;
      content.draftVersionId = null;
      content.auditStatus = 'APPROVED';
      content.lastAuditResult = 'EDIT_REJECTED_TO_APPROVED';
      content.shelfStatus = 'ONLINE';
      content.publishedVersionApproved = true;
      content.auditReason = '';
      recordEvent('审核后台', '修改审核改判通过', task.targetType, task.targetId, `发布修改版本 ${task.versionId}，保持 ${SHELF.ONLINE}`, 'success');
    }
    touch(content);
    delete state.locks[content.id];
    refreshDerived({ recordActivation: true });
    state.selectedTaskId = task.id;
    state.selected = { type: task.targetType, id: task.targetId };
    return { ok: true };
  }

  function opsTakedown(contentId, type = '') {
    const content = getContent(type || (getVideo(contentId) ? 'VIDEO' : 'COLLECTION'), contentId);
    if (!content || content.shelfStatus !== 'ONLINE') return { ok: false, message: '只有已上架内容可以运营下架' };
    content.shelfStatus = 'OFFLINE_OPS';
    content.auditReason = '运营因版权/合规原因强制下架';
    touch(content);
    let relationCount = 0;
    if (content.contentType === 'VIDEO') {
      relationCount = demoteVideoRelationsToDraft(content.id);
      if (relationCount) {
        recordEvent('状态服务', '视频下架，关系转为草稿', 'VIDEO', content.id, `${relationCount} 条未删除关系转为草稿，保留目标付费配置，等待视频重新上架`, 'warn');
      }
    }
    recordOperation('运营后台', '强制下架', content.contentType, content.id, content.auditReason);
    recordEvent('运营后台', '强制下架', content.contentType, content.id, `${content.title} → ${SHELF.OFFLINE_OPS}，审核结论不变`, 'danger');
    refreshDerived();
    return { ok: true };
  }

  function opsRelist(contentId, type = '') {
    const content = getContent(type || (getVideo(contentId) ? 'VIDEO' : 'COLLECTION'), contentId);
    if (!content) return { ok: false, message: '内容不存在' };
    if (content.shelfStatus !== 'OFFLINE_OPS') return { ok: false, message: '只有运营强制下架内容可以重新上架；审核改判内容需整改审核通过' };
    if (!content.publishedVersionApproved) return { ok: false, message: '当前内容没有可恢复的审核通过版本' };
    content.shelfStatus = 'ONLINE';
    content.auditReason = '';
    touch(content);
    recordOperation('运营后台', '重新上架', content.contentType, content.id, '恢复原有上架状态、关系和付费配置');
    recordEvent('运营后台', '重新上架', content.contentType, content.id, `${content.title} → ${SHELF.ONLINE}，不重新发起审核`, 'success');
    refreshDerived({ recordActivation: true });
    return { ok: true };
  }

  function resetDemo() {
    state = createSeed();
    refreshDerived();
    render();
  }

  function runScenario(name) {
    state = createSeed();
    state.activeScenario = name;
    const v102 = getVideo('v-102');
    const c102 = getCollection('c-102');
    const v101 = getVideo('v-101');
    const v104 = getVideo('v-104');
    const v105 = getVideo('v-105');
    const c101 = getCollection('c-101');
    let result;
    switch (name) {
      case 'ugc-bind':
        state.activeRole = 'ugc';
        state.selected = { type: 'RELATION', id: 'r-102' };
        recordEvent('演示场景', '恢复 UGC 上传后加入合集', 'RELATION', 'r-102', '视频审核中仍可加入合集并设置目标付费', 'info');
        break;
      case 'approve-both':
        state.activeRole = 'review';
        reviewPass('task-c102-first');
        state.selectedTaskId = 'task-c102-first';
        state.selected = { type: 'RELATION', id: 'r-103' };
        break;
      case 'empty-collection':
        state.activeRole = 'consumer';
        state.selected = { type: 'COLLECTION', id: 'c-103' };
        recordEvent('演示场景', '检查无有效视频合集', 'COLLECTION', 'c-103', '合集审核通过且已上架，但没有生效关系，C端隐藏', 'warn');
        break;
      case 'first-reject':
        state.activeRole = 'review';
        reviewReject('task-v102-first', '视频画面存在外部平台水印');
        submitCorrection('v-102', { title: '为什么月亮有时候圆有时候不圆？（整改版）', cover: 'blue' });
        state.selected = { type: 'VIDEO', id: 'v-102' };
        break;
      case 'first-rejudge-reject':
        state.activeRole = 'review';
        rejudgeFirstReview('task-v104-first-done', 'REJECTED', '补充发现素材版权授权材料不完整');
        break;
      case 'first-rejudge-pass':
        state.activeRole = 'review';
        reviewReject('task-v102-first', '标题与内容不一致');
        rejudgeFirstReview('task-v102-first', 'APPROVED', '复核后确认内容符合规范');
        break;
      case 'edit-pending':
        state.activeRole = 'consumer';
        result = submitEdit('v-101', { title: '为什么鸟能飞起来？（新图文）', cover: 'green' });
        state.selected = { type: 'VIDEO', id: 'v-101' };
        if (!result.ok) recordEvent('演示场景', '修改提交失败', 'VIDEO', 'v-101', result.message, 'danger');
        break;
      case 'collection-edit-pending':
        state.activeRole = 'consumer';
        result = submitEdit('c-101', { contentType: 'COLLECTION', title: '小学科学启蒙（新图文）', cover: 'green', description: '合集图文修改审核中，C端继续使用旧版本。' });
        state.selected = { type: 'COLLECTION', id: 'c-101' };
        if (!result.ok) recordEvent('演示场景', '合集图文修改提交失败', 'COLLECTION', 'c-101', result.message, 'danger');
        break;
      case 'edit-rejudge-reject':
        state.activeRole = 'review';
        result = submitEdit('v-105', { title: '生活里的力（修改图文）', cover: 'green' });
        if (result.ok) { reviewPass(result.task.id); rejudgeEditReview(result.task.id, 'REJECTED', '修改后的封面元素不合规，恢复原线上版本'); }
        break;
      case 'edit-rejudge-pass':
        state.activeRole = 'review';
        result = submitEdit('v-105', { title: '生活里的力（修改图文）', cover: 'green' });
        if (result.ok) { reviewReject(result.task.id, '新图文需要补充授权说明'); rejudgeEditReview(result.task.id, 'APPROVED', '补充材料后改判通过'); }
        break;
      case 'concurrent-lock':
        state.activeRole = 'review';
        state.locks['v-104'] = { type: 'REJUDGE', targetVersionId: 'v-104-1' };
        result = submitEdit('v-104', { title: '恐龙真的会灭绝吗？（作者同时修改）' }, v104.contentRevision);
        if (!result.ok) recordEvent('演示场景', '并发修改被锁阻断', 'VIDEO', 'v-104', '审核改判锁已占用，修改版本必须在刷新后重新提交并独立审核', 'danger');
        delete state.locks['v-104'];
        rejudgeFirstReview('task-v104-first-done', 'REJECTED', '改判操作完成，作者需要重新提交整改版本');
        break;
      case 'ops-relist':
        state.activeRole = 'ops';
        opsTakedown('v-101', 'VIDEO');
        opsRelist('v-101', 'VIDEO');
        state.selected = { type: 'VIDEO', id: 'v-101' };
        break;
      case 'delete-dissolve':
        state.activeRole = 'ugc';
        deleteVideo('v-101');
        dissolveCollection('c-101');
        state.selected = { type: 'COLLECTION', id: 'c-101' };
        break;
      case 'aigc-flow':
        state.activeRole = 'aigc';
        state.relations = state.relations.filter((relation) => relation.id !== 'r-103');
        result = addVideoToCollection('c-102', 'v-103', true);
        reviewPass('task-c102-first');
        state.selected = { type: 'COLLECTION', id: 'c-102' };
        if (!result.ok) recordEvent('演示场景', 'AIGC关系创建失败', 'COLLECTION', 'c-102', result.message, 'danger');
        break;
      case 'partial-collection':
        state.activeRole = 'consumer';
        state.selected = { type: 'COLLECTION', id: 'c-101' };
        recordEvent('演示场景', '检查合集部分有效', 'COLLECTION', 'c-101', '视频 v-101 有效，视频 v-102 审核中，C端只展示 v-101', 'info');
        break;
      default:
        state.activeRole = 'overview';
        break;
    }
    refreshDerived({ recordActivation: true });
    render();
  }

  function currentSelection() {
    if (state.selected.type === 'RELATION') return getRelation(state.selected.id);
    return getContent(state.selected.type, state.selected.id);
  }

  function renderTopbar() {
    return `<header class="topbar">
      <div class="brand"><span class="brand-mark">T</span><div><strong>天天学 · 1229 状态机</strong><small>FIVE-SURFACE LINKED WORKBENCH</small></div></div>
      <div class="topbar-context"><span class="live-dot"></span>五端同屏联动<span class="topbar-divider"></span><span>审核 / 上架 / 关系状态实时同步</span></div>
      <div class="topbar-actions">${btn('重置 Demo', 'reset-demo', 'ghost')}</div>
    </header>`;
  }

  function renderScenarioControls() {
    return `<section class="control-strip"><div class="control-main"><div class="control-heading"><span class="eyebrow">SCENARIO PLAYER</span><strong>场景快捷演示</strong><small>选择一个场景后，五个页面区块会同时刷新到对应状态。</small></div><div class="control-actions"><select class="scenario-select" data-scenario-select><option value="seed" ${state.activeScenario === 'seed' ? 'selected' : ''}>当前初始状态</option>${SCENARIOS.map(([key, title]) => `<option value="${key}" ${state.activeScenario === key ? 'selected' : ''}>${title}</option>`).join('')}</select>${btn('执行场景', 'run-selected-scenario', 'primary')}${btn('刷新派生状态', 'refresh-derived', 'ghost')}</div></div><div class="control-note"><span class="live-dot"></span><div><strong>当前视图：单屏工作台</strong><small>点击任意卡片，底部 Inspector 会显示版本、关系和 C 端生效条件。</small></div></div></section>`;
  }

  function renderRoleBlock(role) {
    if (role === 'ugc' || role === 'aigc') return renderAuthorBlock(role);
    if (role === 'review') return renderReviewBlock();
    if (role === 'ops') return renderOpsBlock();
    return renderConsumerBlock();
  }

  function renderAuthorBlock(role) {
    const sourceType = role === 'aigc' ? 'AIGC' : 'UGC';
    const sourceVideos = state.videos.filter((video) => video.sourceType === sourceType);
    const sourceCollections = state.collections.filter((collection) => collection.sourceType === sourceType);
    const createVideoAction = role === 'aigc' ? 'aigc-create-video' : 'ugc-create-video';
    const createCollectionAction = role === 'aigc' ? 'aigc-create-collection' : 'ugc-create-collection';
    return `<article class="role-block ${role}-block"><div class="block-head"><div><div class="block-kicker">${role === 'aigc' ? 'INTERNAL PRODUCTION' : 'CREATOR STUDIO'}</div><h2>${ROLES[role]}</h2><p>${ROLE_DESC[role]}</p></div><div class="block-icon">${role === 'aigc' ? '✦' : '◉'}</div></div><div class="block-actions">${btn(role === 'aigc' ? '生产视频' : '上传视频', createVideoAction, 'primary')}${btn('新建合集', createCollectionAction, 'ghost')}</div><div class="block-section-title"><strong>视频作品</strong><span>${sourceVideos.length} 个</span></div><div class="compact-list">${sourceVideos.slice(0, 3).map((video) => renderVideoCard(video, { allowDelete: true })).join('') || '<div class="empty">暂无视频。</div>'}</div><div class="block-section-title"><strong>作品合集</strong><span>${sourceCollections.length} 个</span></div><div class="compact-list">${sourceCollections.slice(0, 2).map((collection) => renderCollectionCard(collection, { allowDissolve: true })).join('') || '<div class="empty">暂无合集。</div>'}</div><div class="block-section-title"><strong>合集内容管理</strong><span>添加 / 移出 / 付费</span></div><div class="compact-list collection-manage-list">${sourceCollections.slice(0, 2).map((collection) => renderCollectionManager(collection, sourceVideos)).join('') || '<div class="empty">暂无可管理的合集。</div>'}</div></article>`;
  }

  function renderCollectionManager(collection, sourceVideos) {
    const relations = relationsForCollection(collection.id).sort((a, b) => a.sortOrder - b.sortOrder);
    const availableVideos = sourceVideos.filter((video) => {
      const relation = activeRelationForVideo(video.id);
      return !relation && video.shelfStatus !== 'DELETED';
    });
    const canAdd = collection.shelfStatus !== 'DISSOLVED' && availableVideos.length > 0;
    const options = availableVideos.map((video) => `<option value="${esc(video.id)}">${esc(versionTitle(video))} · ${esc(video.shelfStatus === 'OFFLINE_OPS' ? '运营下架，恢复后生效' : (AUDIT[video.auditStatus] || video.auditStatus))}</option>`).join('');
    return `<article class="collection-manager"><div class="collection-manager-head"><div><strong>${esc(versionTitle(collection))}</strong><small>${esc(collection.id)} · ${relations.length} 条关系 · ${isCollectionConsumable(collection) ? 'C端展示' : 'C端暂不展示'}</small></div>${badge(AUDIT[collection.auditStatus])}</div><div class="collection-add-form">${canAdd ? `<select class="video-picker" data-add-video-select="${esc(collection.id)}"><option value="">选择要加入的视频</option>${options}</select><label class="paid-check"><input type="checkbox" data-add-paid="${esc(collection.id)}" />付费</label>${btn('加入合集', 'author-add-video', 'primary', `data-collection-id="${esc(collection.id)}"`)}` : `<span class="collection-form-note">${collection.shelfStatus === 'DISSOLVED' ? '合集已解散，不能继续加入' : '暂无可加入的视频'}</span>`}</div><div class="collection-relation-list">${relations.length ? relations.map((relation) => renderManagedRelation(relation)).join('') : '<div class="collection-form-note">合集内暂无视频，可从上方选择视频加入。</div>'}</div></article>`;
  }

  function renderManagedRelation(relation) {
    const video = getVideo(relation.videoId);
    const opsOffline = video?.shelfStatus === 'OFFLINE_OPS';
    return `<div class="managed-relation"><div class="managed-relation-copy"><strong>${esc(video?.title || relation.videoId)}</strong><small>${esc(relation.videoId)} · ${badge(RELATION[relation.relationStatus])} ${badge(relation.paidConfig ? '目标付费' : '目标免费', relation.paidConfig ? 'orange' : 'blue')} ${opsOffline ? badge('视频下架，可移出', 'red') : ''}</small></div><div class="managed-relation-actions">${btn(relation.paidConfig ? '设为免费' : '设为付费', 'author-toggle-paid', relation.paidConfig ? 'warning' : 'ghost', `data-relation-id="${esc(relation.id)}" data-paid-value="${relation.paidConfig ? 'false' : 'true'}"`)}${btn('移出合集', 'author-remove-video', 'danger', `data-relation-id="${esc(relation.id)}"`)}</div></div>`;
  }

  function renderReviewBlock() {
    const pending = state.reviewTasks.filter((task) => task.status === 'PENDING');
    const completed = state.reviewTasks.filter((task) => task.status !== 'PENDING');
    return `<article class="role-block review-block"><div class="block-head"><div><div class="block-kicker">REVIEW CONSOLE</div><h2>审核后台</h2><p>通过、驳回和审核改判都绑定具体版本。</p></div><div class="block-icon">✓</div></div><div class="review-queue-summary"><span>${badge(`${pending.length} 条待处理`, 'orange')}</span><span>${badge(`${completed.length} 条已完成`, 'blue')}</span></div><div class="block-section-title"><strong>待审核队列</strong><span>先处理当前任务</span></div><div class="compact-list">${pending.slice(0, 3).map(renderTaskCard).join('') || '<div class="empty">当前没有待审核任务。</div>'}</div><div class="block-section-title"><strong>最近审核 / 可改判</strong><span>保留历史记录</span></div><div class="compact-list">${completed.slice(0, 2).map(renderTaskCard).join('') || '<div class="empty">暂无审核历史。</div>'}</div></article>`;
  }

  function renderOpsBlock() {
    const contents = [...state.videos, ...state.collections];
    return `<article class="role-block ops-block"><div class="block-head"><div><div class="block-kicker">GOVERNANCE CENTER</div><h2>运营后台</h2><p>只能强制下架和重新上架，不能绕过审核。</p></div><div class="block-icon">⌁</div></div><div class="ops-rule"><strong>运营动作边界</strong><span>审核改判 / 待上架内容不可直接恢复</span></div><div class="block-section-title"><strong>内容治理列表</strong><span>${contents.length} 个内容对象</span></div><div class="compact-list">${contents.slice(0, 5).map((content) => renderOpsCard(content)).join('')}</div><div class="block-section-title"><strong>操作记录</strong><span>${state.operationLogs.length} 条</span></div><div class="ops-log-mini">${state.operationLogs.slice(0, 3).map((log) => `<div><b>${esc(log.action)}</b><span>${esc(log.targetId)} · ${esc(log.at)}</span></div>`).join('') || '<span>暂无运营操作记录。</span>'}</div></article>`;
  }

  function renderConsumerBlock() {
    const visibleCollections = cVisibleCollections();
    const visibleVideos = cVisibleVideos();
    return `<article class="role-block consumer-block"><div class="block-head"><div><div class="block-kicker">CONSUMER APP</div><h2>C端消费 App</h2><p>只展示有效视频和有有效内容的合集。</p></div><div class="block-icon">▶</div></div><div class="consumer-kpis"><div><strong>${visibleCollections.length}</strong><span>可见合集</span></div><div><strong>${visibleVideos.length}</strong><span>可见视频</span></div><div><strong>${state.collections.length - visibleCollections.length}</strong><span>隐藏合集</span></div></div><div class="block-section-title"><strong>合集频道</strong><span>空合集自动隐藏</span></div><div class="compact-list">${visibleCollections.slice(0, 3).map((collection) => renderConsumerCollection(collection)).join('') || '<div class="empty">没有可展示的合集。无有效视频的合集不会显示空状态。</div>'}</div><div class="block-section-title"><strong>视频流</strong><span>可独立消费</span></div><div class="compact-list">${visibleVideos.slice(0, 4).map((video) => renderConsumerVideo(video)).join('') || '<div class="empty">没有可消费的视频。</div>'}</div></article>`;
  }

  function renderSidebar() {
    const selected = currentSelection();
    const task = state.selectedTaskId ? getTask(state.selectedTaskId) : null;
    return `<aside class="sidebar">
      <section class="sidebar-card">
        <div class="sidebar-title"><strong>场景快捷演示</strong><span>${SCENARIOS.length} 个</span></div>
        <div class="scenario-list">${SCENARIOS.map(([key, title, desc]) => `<button class="scenario-btn ${state.activeScenario === key ? 'active' : ''}" data-action="run-scenario" data-scenario="${key}">${title}<small>${desc}</small></button>`).join('')}</div>
      </section>
      <section class="sidebar-card">
        <div class="sidebar-title"><strong>当前选中</strong><span>Inspector</span></div>
        ${selected ? `<div class="mini-state"><div class="mini-state-row"><span>对象</span><span>${iconFor(state.selected.type)} ${typeLabel(state.selected.type)}</span></div><div class="mini-state-row"><span>名称</span><span>${esc(selected.title || selected.id)}</span></div><div class="mini-state-row"><span>来源</span><span>${esc(selected.sourceType || '关系计算')}</span></div></div>` : '<div class="empty">点击卡片查看详细状态。</div>'}
      </section>
      ${task ? `<section class="sidebar-card"><div class="sidebar-title"><strong>最近审核任务</strong><span>${taskTypeLabel(task.type)}</span></div><div class="mini-state"><div class="mini-state-row"><span>对象</span><span>${esc(task.targetId)}</span></div><div class="mini-state-row"><span>结果</span><span>${esc(task.result || '待处理')}</span></div><div class="mini-state-row"><span>版本</span><span>${esc(task.versionId)}</span></div></div></section>` : ''}
    </aside>`;
  }

  function renderPageHead(title, desc, actions = '') {
    return `<div class="page-head"><div><h1>${title}</h1><p>${desc}</p></div><div class="page-actions">${actions}</div></div>`;
  }

  function renderStats() {
    const pending = state.reviewTasks.filter((task) => task.status === 'PENDING').length;
    const visibleCollections = cVisibleCollections().length;
    const effectiveRelations = state.relations.filter((relation) => relation.relationStatus === 'EFFECTIVE').length;
    const blocked = state.relations.filter((relation) => relation.relationStatus !== 'DELETED' && relationVisibility(relation) !== 'VISIBLE').length;
    return `<div class="stats-grid"><div class="stat-card"><small>内容总量</small><strong>${state.videos.length + state.collections.length}</strong><span>${state.videos.length} 个视频 · ${state.collections.length} 个合集</span></div><div class="stat-card"><small>C端可见合集</small><strong>${visibleCollections}</strong><span>无有效视频的合集已隐藏</span></div><div class="stat-card"><small>生效关系</small><strong>${effectiveRelations}</strong><span>${blocked} 条关系当前不可见</span></div><div class="stat-card"><small>待审核任务</small><strong>${pending}</strong><span>视频、合集和修改任务</span></div></div>`;
  }

  function renderStateLanes() {
    return `<section class="section"><div class="section-head"><div><h2>三层状态机</h2><p>审核、上架、关系状态独立维护，C端可见性由条件计算。</p></div></div><div class="state-lanes">
      <div class="state-lane video"><div class="lane-title"><strong>视频</strong><span>audit + shelf</span></div><div class="lane-flow"><div class="flow-node"><strong>生产/上传</strong><small>首次审核中 · 待上架</small></div><div class="flow-node"><strong>审核通过</strong><small>已通过 · 已上架</small></div><div class="flow-node"><strong>修改审核</strong><small>线上旧版本继续展示</small></div><div class="flow-node"><strong>审核改判</strong><small>首次改判影响上架，修改改判只切版本</small></div></div></div>
      <div class="state-lane collection"><div class="lane-title"><strong>合集</strong><span>图文审核</span></div><div class="lane-flow"><div class="flow-node"><strong>创建合集</strong><small>标题、简介、封面进入审核</small></div><div class="flow-node"><strong>审核通过</strong><small>合集已上架，等待有效视频</small></div><div class="flow-node"><strong>修改图文</strong><small>旧图文继续在线</small></div><div class="flow-node"><strong>无有效视频</strong><small>C端隐藏，作者端保留</small></div></div></div>
      <div class="state-lane relation"><div class="lane-title"><strong>合集-视频关系</strong><span>3 states</span></div><div class="lane-flow"><div class="flow-node"><strong>草稿</strong><small>允许提前加入和配置目标付费</small></div><div class="flow-node"><strong>生效</strong><small>两端均可分发时自动激活</small></div><div class="flow-node"><strong>运营下架联动</strong><small>视频关系转草稿，恢复上架后自动生效</small></div><div class="flow-node"><strong>删除</strong><small>移出、删除视频或解散合集</small></div></div></div>
    </div></section>`;
  }

  function renderVideoCard(video, options = {}) {
    const selected = state.selected.type === 'VIDEO' && state.selected.id === video.id;
    const relation = activeRelationForVideo(video.id);
    const canEdit = canSubmitEdit(video);
    const actions = options.actions === false ? '' : `<div class="entity-actions">${canEdit ? btn('提交图文修改', 'author-edit-video', '', `data-content-id="${video.id}"`) : ''}${video.auditStatus === 'REVIEW_REVOKED' || video.auditStatus === 'REJECTED_FIRST' || video.auditStatus === 'REJECTED_REMEDIATION' ? btn('整改重提', 'author-correct', 'warning', `data-content-id="${video.id}"`) : ''}${options.allowDelete ? btn('删除视频', 'author-delete-video', 'danger', `data-content-id="${video.id}"`) : ''}</div>`;
    const opsOfflineNote = video.shelfStatus === 'OFFLINE_OPS' && options.allowDelete ? '<div class="review-note">视频已被运营强制下架，可删除；合集内关系已转为草稿。</div>' : '';
    return `<article class="entity-card ${selected ? 'selected' : ''}" data-action="select-entity" data-entity-type="VIDEO" data-entity-id="${video.id}"><div class="entity-head"><div class="entity-title"><strong>${esc(versionTitle(video))}</strong><small>${esc(video.id)} · ${esc(video.sourceType)} · 当前版本 ${esc(video.currentVersionId)}</small></div><div class="entity-badges">${badge(AUDIT[video.auditStatus])}${badge(SHELF[video.shelfStatus])}</div></div><div class="entity-meta"><span>审核结果 <b>${esc(AUDIT[video.lastAuditResult] || '—')}</b></span><span>关系 <b>${relation ? RELATION[relation.relationStatus] : '未加入'}</b></span><span>C端 <b>${isVideoConsumable(video) ? '可见' : '隐藏'}</b></span></div>${video.auditReason ? `<div class="review-note">${esc(video.auditReason)}</div>` : ''}${opsOfflineNote}${relation ? `<div class="entity-meta"><span>所属合集 <b>${esc(getCollection(relation.collectionId)?.title || relation.collectionId)}</b></span><span>付费 <b>${relation.paidConfig ? '目标付费' : '目标免费'}</b></span></div>` : ''}${actions}</article>`;
  }

  function renderCollectionCard(collection, options = {}) {
    const selected = state.selected.type === 'COLLECTION' && state.selected.id === collection.id;
    const rels = relationsForCollection(collection.id);
    const validCount = collectionVisibleVideos(collection.id).length;
    const actions = options.actions === false ? '' : `<div class="entity-actions">${options.allowDissolve ? btn('解散合集', 'author-dissolve-collection', 'danger', `data-content-id="${collection.id}"`) : ''}${canSubmitEdit(collection) ? btn('编辑合集图文', 'author-edit-collection', '', `data-content-id="${collection.id}"`) : ''}</div>`;
    return `<article class="entity-card ${selected ? 'selected' : ''}" data-action="select-entity" data-entity-type="COLLECTION" data-entity-id="${collection.id}"><div class="entity-head"><div class="entity-title"><strong>${esc(versionTitle(collection))}</strong><small>${esc(collection.id)} · ${esc(collection.sourceType)} · 当前版本 ${esc(collection.currentVersionId)}</small></div><div class="entity-badges">${badge(AUDIT[collection.auditStatus])}${badge(SHELF[collection.shelfStatus])}</div></div><div class="entity-meta"><span>关系 <b>${rels.length}</b></span><span>有效视频 <b>${validCount}</b></span><span>C端 <b>${isCollectionConsumable(collection) ? '展示' : '隐藏'}</b></span></div>${collection.auditReason ? `<div class="review-note">${esc(collection.auditReason)}</div>` : ''}${actions}</article>`;
  }

  function renderRelationCard(relation) {
    const collection = getCollection(relation.collectionId);
    const video = getVideo(relation.videoId);
    const selected = state.selected.type === 'RELATION' && state.selected.id === relation.id;
    return `<article class="entity-card ${selected ? 'selected' : ''}" data-action="select-entity" data-entity-type="RELATION" data-entity-id="${relation.id}"><div class="entity-head"><div class="entity-title"><strong>${esc(video?.title || relation.videoId)} → ${esc(collection?.title || relation.collectionId)}</strong><small>${esc(relation.id)} · 排序 ${relation.sortOrder}</small></div><div class="entity-badges">${badge(RELATION[relation.relationStatus])}${badge(VISIBILITY[relation.visibilityStatus] || relation.visibilityStatus)}</div></div><div class="entity-meta"><span>目标付费 <b>${relation.paidConfig ? '开启' : '关闭'}</b></span><span>C端付费 <b>${relation.effectivePaid ? '生效' : '未生效'}</b></span><span>原因 <b>${esc(relationBlocker(relation))}</b></span></div></article>`;
  }

  function renderOverview() {
    const recent = state.eventLogs.slice(0, 5);
    return `${renderPageHead('状态机总览', '用一个共享状态仓库观察五个角色端的状态变化。', btn('刷新派生状态', 'refresh-derived', 'ghost'))}${renderStats()}${renderStateLanes()}<section class="section"><div class="section-head"><div><h2>当前实体状态</h2><p>点击卡片，在右侧 Inspector 查看版本、关系和生效条件。</p></div></div><div class="entity-grid">${state.videos.slice(0, 4).map((video) => renderVideoCard(video, { actions: false })).join('')}</div></section><section class="section"><div class="section-head"><div><h2>合集与关系</h2><p>关系是独立状态，不会因为单端审核结果不同步而丢失。</p></div></div><div class="entity-grid">${state.collections.map((collection) => renderCollectionCard(collection, { actions: false })).join('')}${state.relations.map(renderRelationCard).join('')}</div></section><section class="section"><div class="section-head"><div><h2>C 端结果快照</h2><p>只看当前可消费结果，不泄露内部审核原因。</p></div></div>${renderConsumerPreview()}</section><section class="section"><div class="section-head"><div><h2>最近事件</h2><p>${recent.length} 条</p></div></div>${renderTimeline(5)}</section>`;
  }

  function renderConsumerPreview() {
    const collections = cVisibleCollections();
    const videos = cVisibleVideos();
    const hiddenCollections = state.collections.filter((collection) => !isCollectionConsumable(collection));
    return `<div class="preview-grid"><div class="preview-card"><small>CONSUMER APP · 可见结果</small><h3>${collections.length} 个合集 · ${videos.length} 个视频</h3><p>只有存在已发布版本、已上架并且关系生效的内容进入消费链路；修改审核中继续使用旧版本。</p><div class="preview-list">${collections.slice(0, 3).map((collection) => `<div class="preview-item"><span>${esc(collection.title)}</span><b>${collectionVisibleVideos(collection.id).length} 集</b></div>`).join('') || '<div class="preview-item"><span>暂无可见合集</span><b>隐藏</b></div>'}</div></div><div class="preview-card muted-preview"><small>HIDDEN · 内部状态</small><h3>${hiddenCollections.length} 个合集当前隐藏</h3><p>无有效视频的合集不会以空状态展示在 C 端。</p><div class="preview-list">${hiddenCollections.slice(0, 3).map((collection) => `<div class="preview-item"><span>${esc(collection.title)}</span><b>${esc(collectionVisibleVideos(collection.id).length)} 个有效视频</b></div>`).join('') || '<div class="preview-item"><span>没有隐藏合集</span><b>—</b></div>'}</div></div></div>`;
  }

  function renderAuthor(role) {
    const sourceType = role === 'aigc' ? 'AIGC' : 'UGC';
    const sourceVideos = state.videos.filter((video) => video.sourceType === sourceType);
    const sourceCollections = state.collections.filter((collection) => collection.sourceType === sourceType);
    const createActions = role === 'aigc' ? `${btn('生产一个视频', 'aigc-create-video', 'primary')}${btn('创建一个合集', 'aigc-create-collection')}` : `${btn('上传视频', 'ugc-create-video', 'primary')}${btn('新建合集', 'ugc-create-collection')}`;
    return `${renderPageHead(ROLES[role], ROLE_DESC[role], createActions)}<div class="role-panel"><section class="card"><div class="section-head"><div><h2>${sourceType} 视频</h2><p>审核和上架状态分开显示；已上架修改使用版本切换。</p></div><span class="code">sourceType=${sourceType}</span></div><div class="role-card-grid">${sourceVideos.length ? sourceVideos.map((video) => renderVideoCard(video, { allowDelete: true })).join('') : '<div class="empty">暂无该来源的视频。</div>'}</div></section><section class="card"><div class="section-head"><div><h2>${sourceType} 合集</h2><p>合集只审核标题、简介和封面，视频关系单独管理。</p></div><span class="code">collection audit = image-text</span></div><div class="role-card-grid">${sourceCollections.length ? sourceCollections.map((collection) => renderCollectionCard(collection, { allowDissolve: true })).join('') : '<div class="empty">暂无该来源的合集。</div>'}</div></section><section class="card"><div class="section-head"><div><h2>我的合集关系</h2><p>审核中也可以先加入并设置目标付费，满足条件后自动生效。</p></div></div><div class="role-card-grid">${state.relations.filter((relation) => getCollection(relation.collectionId)?.sourceType === sourceType).map(renderRelationCard).join('') || '<div class="empty">暂无关系。</div>'}</div></section></div>`;
  }

  function renderTaskCard(task) {
    const content = getContent(task.targetType, task.targetId);
    const version = getVersion(task.versionId);
    const pending = task.status === 'PENDING';
    const rejudgeable = task.canRejudge && !task.rejudgeResult;
    const taskClass = pending ? 'pending' : task.result === 'REJECTED' || task.rejudgeResult === 'REJECTED' ? 'rejected' : 'done';
    let actions = '';
    if (pending) actions = `${btn('通过', 'review-pass', 'success', `data-task-id="${task.id}"`)}${btn('驳回', 'review-reject', 'danger', `data-task-id="${task.id}"`)}`;
    if (rejudgeable) {
      const passLabel = task.type === 'EDIT_REVIEW' ? '改判通过（发布修改）' : '改判通过（自动上架）';
      const rejectLabel = task.type === 'EDIT_REVIEW' ? '改判驳回（保留上架）' : '改判驳回（转待上架）';
      actions = `${btn(passLabel, 'rejudge-pass', 'success', `data-task-id="${task.id}"`)}${btn(rejectLabel, 'rejudge-reject', 'danger', `data-task-id="${task.id}"`)}`;
    }
    return `<article class="task-card ${taskClass}" data-action="select-task" data-task-id="${task.id}"><div class="task-top"><div><strong>${esc(content?.title || task.targetId)}</strong><small>${taskTypeLabel(task.type)} · ${typeLabel(task.targetType)} · ${esc(task.targetId)}</small></div><div class="entity-badges">${badge(pending ? '待处理' : task.result === 'APPROVED' ? '审核通过' : '审核驳回')}${task.rejudgeResult ? badge(`改判${task.rejudgeResult === 'APPROVED' ? '通过' : '驳回'}`) : ''}</div></div><div class="task-detail"><div><span>审核版本</span><b>${esc(task.versionId)}</b></div><div><span>原线上版本</span><b>${esc(task.baseVersionId || '无')}</b></div><div><span>当前上架</span><b>${esc(SHELF[content?.shelfStatus] || '—')}</b></div></div>${task.reason || task.rejudgeReason ? `<div class="review-note">${esc(task.rejudgeReason || task.reason)}</div>` : ''}<div class="task-actions">${actions}${btn('查看详情', 'select-task', 'ghost', `data-task-id="${task.id}"`)}</div></article>`;
  }

  function renderReview() {
    const pending = state.reviewTasks.filter((task) => task.status === 'PENDING');
    const completed = state.reviewTasks.filter((task) => task.status !== 'PENDING');
    return `${renderPageHead('审核后台', '审核对象绑定具体版本；首次改判影响上架，修改改判只处理修改版本。', btn('刷新队列', 'refresh-derived', 'ghost'))}<div class="role-panel"><section class="card"><div class="section-head"><div><h2>待审核队列</h2><p>视频审核和合集图文审核统一进入任务队列。</p></div>${badge(`${pending.length} 条待处理`, 'orange')}</div><div class="role-card-grid">${pending.length ? pending.map(renderTaskCard).join('') : '<div class="empty">当前没有待处理审核任务。</div>'}</div></section><section class="card"><div class="section-head"><div><h2>已完成审核与可改判</h2><p>通过或驳回后的任务可以演示二次改判，改判必须填写理由。</p></div>${badge(`${completed.length} 条历史任务`, 'blue')}</div><div class="role-card-grid">${completed.length ? completed.map(renderTaskCard).join('') : '<div class="empty">暂无审核历史。</div>'}</div></section></div>`;
  }

  function renderOps() {
    const contents = [...state.collections, ...state.videos];
    return `${renderPageHead('运营后台', '只处理强制下架和重新上架，不修改内容、不改变审核结论。', btn('查看操作记录', 'show-ops-log', 'ghost'))}<div class="role-panel"><section class="card"><div class="section-head"><div><h2>内容治理列表</h2><p>审核改判下架不允许运营直接恢复，必须整改审核通过。</p></div></div><div class="role-card-grid">${contents.map((content) => renderOpsCard(content)).join('')}</div></section><section class="card"><div class="section-head"><div><h2>运营操作记录</h2><p>${state.operationLogs.length} 条</p></div></div>${state.operationLogs.length ? `<div class="timeline">${state.operationLogs.slice(0, 8).map((log) => `<div class="timeline-item"><span class="timeline-dot"></span><div class="timeline-copy"><strong>${esc(log.action)} · ${esc(log.targetId)}</strong><small>${esc(log.at)} · ${esc(log.detail)}</small></div></div>`).join('')}</div>` : '<div class="empty">还没有运营操作记录。</div>'}</section></div>`;
  }

  function renderOpsCard(content) {
    const type = content.contentType;
    const isOpsOffline = content.shelfStatus === 'OFFLINE_OPS';
    const canTakedown = content.shelfStatus === 'ONLINE';
    const canRelist = isOpsOffline;
    const relistButton = canRelist ? btn('重新上架', 'ops-relist', 'success', `data-content-type="${type}" data-content-id="${content.id}"`) : '';
    const takedownButton = canTakedown ? btn('强制下架', 'ops-takedown', 'danger', `data-content-type="${type}" data-content-id="${content.id}"`) : '';
    const disabledReason = content.shelfStatus === 'PENDING_ONLINE' || content.auditStatus === 'REVIEW_REVOKED' ? '<div class="review-note">当前内容需由生产方整改并审核通过，运营不能绕过审核重新上架。</div>' : '';
    return `<article class="entity-card" data-action="select-entity" data-entity-type="${type}" data-entity-id="${content.id}"><div class="entity-head"><div class="entity-title"><strong>${iconFor(type)} ${esc(versionTitle(content))}</strong><small>${esc(content.id)} · ${esc(content.sourceType)} · ${typeLabel(type)}</small></div><div class="entity-badges">${badge(AUDIT[content.auditStatus])}${badge(SHELF[content.shelfStatus])}</div></div><div class="entity-meta"><span>当前版本 <b>${esc(content.currentVersionId)}</b></span><span>C端 <b>${type === 'VIDEO' ? (isVideoConsumable(content) ? '可见' : '隐藏') : (isCollectionConsumable(content) ? '展示' : '隐藏')}</b></span></div>${disabledReason}<div class="entity-actions">${takedownButton}${relistButton}${!takedownButton && !relistButton ? badge('当前无可用运营动作', 'blue') : ''}</div></article>`;
  }

  function renderConsumer() {
    const visibleCollections = cVisibleCollections();
    const visibleVideos = cVisibleVideos();
    return `${renderPageHead('C端消费 App', '此处只呈现用户能看到和消费的结果，不暴露内部审核原因。', btn('刷新消费结果', 'refresh-derived', 'ghost'))}<div class="role-panel"><section class="card"><div class="section-head"><div><h2>合集频道</h2><p>无生效关系或无有效视频的合集直接隐藏。</p></div>${badge(`${visibleCollections.length} 个可见合集`, 'green')}</div><div class="role-card-grid">${visibleCollections.length ? visibleCollections.map((collection) => renderConsumerCollection(collection)).join('') : '<div class="empty">当前没有可展示的合集。无有效视频的合集不会展示空状态。</div>'}</div></section><section class="card"><div class="section-head"><div><h2>视频流 / 单独消费</h2><p>修改审核中和修改审核驳回仍使用已发布旧版本。</p></div>${badge(`${visibleVideos.length} 个可见视频`, 'green')}</div><div class="role-card-grid">${visibleVideos.length ? visibleVideos.map((video) => renderConsumerVideo(video)).join('') : '<div class="empty">当前没有可消费的视频。</div>'}</div></section></div>`;
  }

  function renderConsumerCollection(collection) {
    const videos = collectionVisibleVideos(collection.id);
    return `<article class="preview-card muted-preview"><small>合集 · ${esc(collection.id)}</small><h3>${esc(versionTitle(collection))}</h3><p>${esc(currentVersion(collection)?.description || '暂无简介')}</p><div class="preview-list">${videos.map((video) => { const relation = activeRelationForVideo(video.id); return `<div class="preview-item"><span>${esc(versionTitle(video))}</span><b>${relation?.effectivePaid ? '付费' : '免费'}</b></div>`; }).join('')}</div></article>`;
  }

  function renderConsumerVideo(video) {
    const relation = activeRelationForVideo(video.id);
    return `<article class="entity-card" data-action="select-entity" data-entity-type="VIDEO" data-entity-id="${video.id}"><div class="entity-head"><div class="entity-title"><strong>▶ ${esc(versionTitle(video))}</strong><small>${esc(video.id)} · ${esc(video.sourceType)}</small></div><div class="entity-badges">${relation?.effectivePaid ? badge('付费', 'orange') : badge('免费', 'green')}${badge('可播放', 'green')}</div></div><div class="entity-meta"><span>播放权限 <b>${relation?.effectivePaid ? '需要购买' : '免费播放'}</b></span><span>当前版本 <b>${esc(video.currentVersionId)}</b></span><span>修改审核 <b>${video.auditStatus === 'PENDING_EDIT' ? '旧版本在线' : '无'}</b></span></div></article>`;
  }

  function renderTimeline(limit = 8) {
    const items = state.eventLogs.slice(0, limit);
    if (!items.length) return '<div class="empty">暂无事件记录。</div>';
    return `<div class="timeline-card card"><div class="timeline">${items.map((event) => `<div class="timeline-item ${event.tone || ''}"><span class="timeline-dot"></span><div class="timeline-copy"><strong>${esc(event.action)} · ${esc(event.targetId)}</strong><small>${esc(event.at)} · ${esc(event.actor)} · ${esc(event.detail)}</small></div></div>`).join('')}</div></div>`;
  }

  function renderInspector() {
    const selected = currentSelection();
    const task = state.selectedTaskId ? getTask(state.selectedTaskId) : null;
    let detail = '';
    if (state.selected.type === 'RELATION' && selected) detail = renderRelationInspector(selected);
    else if (selected) detail = renderContentInspector(selected);
    else detail = '<div class="empty">选择一个视频、合集、关系或审核任务。</div>';
    const taskDetail = task ? `<section class="inspector-card"><div class="card-title"><strong>审核任务</strong><span>${taskTypeLabel(task.type)}</span></div><div class="detail-list"><div class="detail-row"><span>任务 ID</span><span>${esc(task.id)}</span></div><div class="detail-row"><span>目标版本</span><span>${esc(task.versionId)}</span></div><div class="detail-row"><span>当前结果</span><span>${esc(task.result || '待处理')}</span></div><div class="detail-row"><span>改判结果</span><span>${esc(task.rejudgeResult || '未改判')}</span></div></div>${task.reason || task.rejudgeReason ? `<div class="review-note">${esc(task.rejudgeReason || task.reason)}</div>` : ''}</section>` : '';
    return `<aside class="inspector">${detail}${taskDetail}<section class="inspector-card timeline-card"><div class="card-title"><strong>事件时间线</strong><span>共享状态</span></div>${renderTimeline(6)}</section></aside>`;
  }

  function renderContentInspector(content) {
    const version = currentVersion(content);
    const draft = draftVersion(content);
    const isCollection = content.contentType === 'COLLECTION';
    const relations = isCollection ? relationsForCollection(content.id) : relationsForVideo(content.id);
    const visible = isCollection ? isCollectionConsumable(content) : isVideoConsumable(content);
    const conditions = isCollection ? [
      ['合集存在已发布版本', content.publishedVersionApproved],
      ['合集当前已上架', content.shelfStatus === 'ONLINE'],
      ['至少一条生效关系', relations.some((relation) => relation.relationStatus === 'EFFECTIVE')],
      ['至少一个有效视频', relations.some((relation) => relation.relationStatus === 'EFFECTIVE' && isVideoConsumable(getVideo(relation.videoId)))]
    ] : [
      ['审核版本有效', content.publishedVersionApproved],
      ['当前已上架', content.shelfStatus === 'ONLINE'],
      ['没有被删除', content.shelfStatus !== 'DELETED'],
      ['C端可消费', visible]
    ];
    return `<section class="inspector-card"><div class="card-title"><strong>${iconFor(content.contentType)} ${esc(versionTitle(content))}</strong><span>${esc(content.id)}</span></div><p class="inspector-sub">${esc(content.sourceType)} · revision ${content.contentRevision} · ${isCollection ? '合集只审核图文' : '首次可修改视频，已通过后只修改图文'}</p><div class="entity-badges" style="margin-top:12px">${badge(AUDIT[content.auditStatus])}${badge(SHELF[content.shelfStatus])}${badge(visible ? 'C端可见' : 'C端隐藏', visible ? 'green' : 'red')}</div><div class="detail-list"><div class="detail-row"><span>当前版本</span><span>${esc(content.currentVersionId)}</span></div><div class="detail-row"><span>待审版本</span><span>${esc(content.draftVersionId || '无')}</span></div><div class="detail-row"><span>最后结果</span><span>${esc(AUDIT[content.lastAuditResult] || content.lastAuditResult || '—')}</span></div><div class="detail-row"><span>驳回/治理原因</span><span>${esc(content.auditReason || '—')}</span></div></div><div class="subheading">版本关系</div><div class="version-stack"><div class="version-item current"><strong>线上版本 · ${esc(version?.id || '—')}</strong><small>${esc(version?.title || '—')} · C端${visible ? '继续使用' : '当前不可见'}</small></div>${draft ? `<div class="version-item"><strong>待审核版本 · ${esc(draft.id)}</strong><small>${esc(draft.title)} · 不会自动覆盖线上版本</small></div>` : ''}</div><div class="subheading">C端生效条件</div><div class="check-list">${conditions.map(([label, ok]) => `<div class="check ${ok ? 'ok' : 'blocked'}"><i>${ok ? '✓' : '!'}</i><span>${label}</span></div>`).join('')}</div>${relations.length ? `<div class="subheading">关联关系</div><div class="detail-list">${relations.map((relation) => `<div class="detail-row"><span>${esc(relation.id)}</span><span>${RELATION[relation.relationStatus]} · ${esc(relationBlocker(relation))}</span></div>`).join('')}</div>` : ''}</section>`;
  }

  function renderRelationInspector(relation) {
    const collection = getCollection(relation.collectionId);
    const video = getVideo(relation.videoId);
    const visible = relationVisibility(relation) === 'VISIBLE';
    return `<section class="inspector-card"><div class="card-title"><strong>↔ 合集-视频关系</strong><span>${esc(relation.id)}</span></div><p class="inspector-sub">关系状态独立于两端审核结果，端点异常时保留关系并阻断 C 端可见。</p><div class="entity-badges" style="margin-top:12px">${badge(RELATION[relation.relationStatus])}${badge(VISIBILITY[relation.visibilityStatus] || relation.visibilityStatus, visible ? 'green' : 'orange')}</div><div class="detail-list"><div class="detail-row"><span>合集</span><span>${esc(collection?.title || relation.collectionId)}</span></div><div class="detail-row"><span>视频</span><span>${esc(video?.title || relation.videoId)}</span></div><div class="detail-row"><span>排序</span><span>${relation.sortOrder}</span></div><div class="detail-row"><span>目标付费</span><span>${relation.paidConfig ? '开启' : '关闭'}</span></div><div class="detail-row"><span>C端付费</span><span>${relation.effectivePaid ? '已生效' : '未生效'}</span></div><div class="detail-row"><span>阻断原因</span><span>${esc(relationBlocker(relation))}</span></div></div><div class="subheading">自动生效条件</div><div class="check-list"><div class="check ${isCollectionBaseEligible(collection) ? 'ok' : 'blocked'}"><i>${isCollectionBaseEligible(collection) ? '✓' : '!'}</i><span>合集存在已发布版本且已上架</span></div><div class="check ${isVideoConsumable(video) ? 'ok' : 'blocked'}"><i>${isVideoConsumable(video) ? '✓' : '!'}</i><span>视频审核通过且已上架</span></div><div class="check ${relation.relationStatus !== 'DELETED' ? 'ok' : 'blocked'}"><i>${relation.relationStatus !== 'DELETED' ? '✓' : '!'}</i><span>关系没有被删除</span></div></div></section>`;
  }

  function renderMain() {
    if (state.activeRole === 'overview') return renderOverview();
    if (state.activeRole === 'ugc' || state.activeRole === 'aigc') return renderAuthor(state.activeRole);
    if (state.activeRole === 'review') return renderReview();
    if (state.activeRole === 'ops') return renderOps();
    return renderConsumer();
  }

  function render() {
    refreshDerived();
    const toast = state.toast ? `<div class="toast ${state.toast.tone}"><strong>${esc(state.toast.message)}</strong><small>五端同屏工作台 · 状态已同步到所有端</small></div>` : '';
    $('#app').innerHTML = `<div class="app-shell">${renderTopbar()}<main class="dashboard">${renderScenarioControls()}${renderStats()}<section class="section dashboard-state"><div class="section-head"><div><h2>状态机总览</h2><p>五个页面区块共享同一份本地状态，操作后即时联动。</p></div>${badge('AIGC 底部展示', 'purple')}</div>${renderStateLanes()}</section><section class="role-grid" aria-label="五端同屏工作区">${renderRoleBlock('ugc')}${renderRoleBlock('consumer')}${renderRoleBlock('review')}${renderRoleBlock('ops')}${renderRoleBlock('aigc')}</section><section class="dashboard-bottom"><div><div class="section-head"><div><h2>当前选中对象</h2><p>点击五个区块中的任意卡片查看详情。</p></div></div>${renderInspector()}</div><div><div class="section-head"><div><h2>最近事件</h2><p>所有端共享时间线</p></div></div>${renderTimeline(10)}</div></section></main>${toast}</div>`;
  }

  function selectedContentByAction(action) {
    const type = action.dataset.contentType || action.dataset.entityType || (getVideo(action.dataset.contentId) ? 'VIDEO' : 'COLLECTION');
    return { type, content: getContent(type, action.dataset.contentId) };
  }

  function handleAction(action) {
    const name = action.dataset.action;
    let result;
    switch (name) {
      case 'set-role': state.activeRole = action.dataset.role; break;
      case 'run-scenario': runScenario(action.dataset.scenario); return;
      case 'run-selected-scenario': if (state.activeScenario === 'seed') { showToast('请选择一个场景后再执行', 'info'); return; } runScenario(state.activeScenario); return;
      case 'reset-demo': resetDemo(); return;
      case 'refresh-derived': refreshDerived({ recordActivation: true }); showToast('派生状态已刷新', 'success'); return;
      case 'select-entity': state.selected = { type: action.dataset.entityType, id: action.dataset.entityId }; break;
      case 'select-task': state.selectedTaskId = action.dataset.taskId; { const task = getTask(action.dataset.taskId); if (task) { state.selected = { type: task.targetType, id: task.targetId }; state.activeRole = 'review'; } } break;
      case 'ugc-create-video': submitVideo({ sourceType: 'UGC', title: '新上传的自然科学短视频', cover: 'blue' }); state.activeRole = 'ugc'; break;
      case 'ugc-create-collection': createCollection({ sourceType: 'UGC', title: '新建科学知识合集', cover: 'green' }); state.activeRole = 'ugc'; break;
      case 'aigc-create-video': submitVideo({ sourceType: 'AIGC', title: 'AIGC 新生产科学视频', cover: 'purple' }); state.activeRole = 'aigc'; break;
      case 'aigc-create-collection': createCollection({ sourceType: 'AIGC', title: 'AIGC 新生产专题合集', cover: 'purple' }); state.activeRole = 'aigc'; break;
      case 'author-add-video': {
        const collectionId = action.dataset.collectionId;
        const select = document.querySelector(`[data-add-video-select="${collectionId}"]`);
        const paidInput = document.querySelector(`[data-add-paid="${collectionId}"]`);
        if (!select?.value) { showToast('请先选择要加入合集的视频', 'error'); return; }
        result = addVideoToCollection(collectionId, select.value, Boolean(paidInput?.checked));
        if (!result.ok) showToast(result.message, 'error');
        break;
      }
      case 'author-remove-video':
        result = removeVideoFromCollection(action.dataset.relationId);
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-toggle-paid':
        result = setRelationPaidConfig(action.dataset.relationId, action.dataset.paidValue === 'true');
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-edit-video':
        result = submitEdit(action.dataset.contentId, { title: `${getVideo(action.dataset.contentId)?.title || '视频'}（图文修改版）`, cover: 'green' });
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-edit-collection':
        result = submitEdit(action.dataset.contentId, { contentType: 'COLLECTION', title: `${getCollection(action.dataset.contentId)?.title || '合集'}（图文修改版）`, cover: 'green' });
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-correct':
        result = submitCorrection(action.dataset.contentId);
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-delete-video':
        result = deleteVideo(action.dataset.contentId);
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'author-dissolve-collection':
        result = dissolveCollection(action.dataset.contentId);
        if (!result.ok) showToast(result.message, 'error');
        break;
      case 'review-pass': result = reviewPass(action.dataset.taskId); if (!result.ok) showToast(result.message, 'error'); break;
      case 'review-reject': result = reviewReject(action.dataset.taskId, window.prompt('请输入驳回原因', '内容与标题/封面不一致') || '审核未通过'); if (!result.ok) showToast(result.message, 'error'); break;
      case 'rejudge-pass': result = state.reviewTasks.find((task) => task.id === action.dataset.taskId)?.type === 'EDIT_REVIEW' ? rejudgeEditReview(action.dataset.taskId, 'APPROVED', window.prompt('请输入改判通过说明', '复核后确认内容符合规范') || '复核后确认内容符合规范') : rejudgeFirstReview(action.dataset.taskId, 'APPROVED', window.prompt('请输入改判通过说明', '复核后确认内容符合规范') || '复核后确认内容符合规范'); if (!result.ok) showToast(result.message, 'error'); break;
      case 'rejudge-reject': result = state.reviewTasks.find((task) => task.id === action.dataset.taskId)?.type === 'EDIT_REVIEW' ? rejudgeEditReview(action.dataset.taskId, 'REJECTED', window.prompt('请输入改判驳回原因', '补充发现内容不符合平台规范') || '补充发现内容不符合平台规范') : rejudgeFirstReview(action.dataset.taskId, 'REJECTED', window.prompt('请输入改判驳回原因', '补充发现内容不符合平台规范') || '补充发现内容不符合平台规范'); if (!result.ok) showToast(result.message, 'error'); break;
      case 'ops-takedown': result = opsTakedown(action.dataset.contentId, action.dataset.contentType); if (!result.ok) showToast(result.message, 'error'); break;
      case 'ops-relist': result = opsRelist(action.dataset.contentId, action.dataset.contentType); if (!result.ok) showToast(result.message, 'error'); break;
      case 'show-ops-log': state.activeRole = 'ops'; showToast(`${state.operationLogs.length} 条运营操作记录`, 'info'); return;
      default: break;
    }
    refreshDerived({ recordActivation: true });
    render();
  }

  document.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]');
    if (!action) return;
    event.preventDefault();
    handleAction(action);
  });

  document.addEventListener('change', (event) => {
    const select = event.target.closest('[data-scenario-select]');
    if (!select) return;
    state.activeScenario = select.value;
    render();
  });

  refreshDerived();
  render();

  window.TTXStateMachineDemo = {
    getState: () => clone(state),
    resetDemo,
    runScenario,
    transitions: { submitVideo, createCollection, addVideoToCollection, setRelationPaidConfig, removeVideoFromCollection, submitEdit, submitCorrection, reviewPass, reviewReject, rejudgeFirstReview, rejudgeEditReview, opsTakedown, opsRelist, deleteVideo, dissolveCollection }
  };
})();
