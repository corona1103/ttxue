const collections = [
  { id: "COL-202610-018", title: "小小发明家：科学实验课", author: "周老师的奇妙课", authorId: "AUTH-10018", source: "PGC", paid: true, episodes: 18, plays: 128430, completion: 72, revenue: 28460, status: "on", updated: "2026-10-28 09:18", cover: "发", coverClass: "cover-1", summary: "从生活现象出发，带孩子做 18 个有趣实验。", episodesData: ["会跳舞的葡萄干", "纸桥承重挑战", "自制彩虹雨", "空气炮小实验"] },
  { id: "COL-202610-021", title: "给孩子的情绪小课", author: "林间心理屋", authorId: "AUTH-10021", source: "UGC", paid: true, episodes: 12, plays: 96420, completion: 68, revenue: 17690, status: "on", updated: "2026-10-27 16:42", cover: "情", coverClass: "cover-2", summary: "用故事和练习，帮助孩子识别并表达情绪。", episodesData: ["我为什么会生气", "和紧张相处", "今天我很开心", "给情绪起个名字"] },
  { id: "COL-202610-024", title: "绘本里的中国故事", author: "朵朵讲故事", authorId: "AUTH-10024", source: "UGC", paid: false, episodes: 24, plays: 205670, completion: 81, revenue: 12540, status: "on", updated: "2026-10-27 14:08", cover: "绘", coverClass: "cover-3", summary: "从经典绘本认识中国节气、风物和人物。", episodesData: ["夸父追日", "年兽的传说", "神农尝百草", "愚公移山"] },
  { id: "COL-202610-031", title: "AI 时代的创意写作", author: "墨水工作室", authorId: "AUTH-10031", source: "PGC", paid: true, episodes: 9, plays: 73880, completion: 59, revenue: 21320, status: "on", updated: "2026-10-26 11:36", cover: "写", coverClass: "cover-4", summary: "把灵感变成故事，掌握 AI 辅助创作的方法。", episodesData: ["灵感从哪里来", "人物弧光练习", "AI 不是代笔", "完成你的第一篇小说"] },
  { id: "COL-202610-035", title: "小小建筑师", author: "大象叔叔", authorId: "AUTH-10035", source: "UGC", paid: false, episodes: 15, plays: 112090, completion: 74, revenue: 8420, status: "on", updated: "2026-10-25 18:12", cover: "筑", coverClass: "cover-5", summary: "观察身边的建筑，动手搭建自己的城市。", episodesData: ["房子为什么站得住", "桥梁的秘密", "我的未来城市", "城市里的光"] },
  { id: "COL-202610-041", title: "小小音乐家：节奏启蒙", author: "橙子老师", authorId: "AUTH-10041", source: "PGC", paid: true, episodes: 16, plays: 88760, completion: 74, revenue: 16280, status: "on", updated: "2026-10-22 10:21", cover: "乐", coverClass: "cover-3", summary: "从拍手和身体律动开始，认识节奏与旋律。", episodesData: ["身体是乐器", "认识四分音符", "一起做节拍器", "给故事配音乐"] },
  { id: "COL-202610-042", title: "自然观察站：四季植物", author: "小鹿科学社", authorId: "AUTH-10042", source: "PGC", paid: false, episodes: 10, plays: 67240, completion: 78, revenue: 9680, status: "on", updated: "2026-10-29 11:12", cover: "植", coverClass: "cover-2", summary: "认识四季植物，建立孩子的自然观察习惯。", episodesData: ["一粒种子的旅行", "叶子为什么会变色", "寻找城市里的果实", "做一份自然观察日记"] },
  { id: "COL-202610-043", title: "英语小剧场：日常表达", author: "麦麦英语屋", authorId: "AUTH-10043", source: "UGC", paid: true, episodes: 14, plays: 58320, completion: 71, revenue: 12400, status: "on", updated: "2026-10-29 09:36", cover: "英", coverClass: "cover-4", summary: "用连续小剧场练习高频生活表达。", episodesData: ["Hello, new friend", "At the breakfast table", "Let's go outside", "My little weekend"] }
];

const MICRO_GRADES = ["学龄前", "一年级", "二年级", "三年级", "四年级", "五年级", "六年级", "七年级", "八年级", "九年级", "高一", "高二", "高三"];
const MICRO_CATEGORY_GRADES = ["通用", "学龄前", "一年级", "二年级", "三年级", "四年级", "五年级", "六年级", "七年级", "八年级", "九年级", "高一", "高二", "高三"];

const microCategoryRows = [
  { id: "MICRO-CAT-001", name: "热门", type: "系统分类", enabled: true, order: 1 },
  { id: "MICRO-CAT-002", name: "语文阅读", type: "运营分类", enabled: true, order: 2, titleImage: "语文阅读" },
  { id: "MICRO-CAT-003", name: "数理逻辑", type: "运营分类", enabled: true, order: 3 },
  { id: "MICRO-CAT-004", name: "英语表达", type: "运营分类", enabled: true, order: 4 },
  { id: "MICRO-CAT-005", name: "科学探究", type: "运营分类", enabled: true, order: 5, titleImage: "科学探究" },
  { id: "MICRO-CAT-006", name: "人文历史", type: "运营分类", enabled: true, order: 6 },
  { id: "MICRO-CAT-007", name: "AI科技", type: "运营分类", enabled: true, order: 7, titleImage: "AI科技" },
  { id: "MICRO-CAT-008", name: "成长素养", type: "运营分类", enabled: true, order: 8 },
  { id: "MICRO-CAT-009", name: "艺术美育", type: "运营分类", enabled: true, order: 9 },
  { id: "MICRO-CAT-010", name: "科学启蒙", type: "运营分类", enabled: true, order: 10, gradeScopes: ["学龄前", "一年级", "二年级"], titleImage: "科学启蒙" },
  { id: "MICRO-CAT-011", name: "成长心理", type: "运营分类", enabled: true, order: 11, gradeScopes: ["三年级", "四年级", "五年级"], titleImage: "成长心理" },
  { id: "MICRO-CAT-012", name: "人文故事", type: "运营分类", enabled: true, order: 12, gradeScopes: ["六年级", "七年级", "八年级"] },
  { id: "MICRO-CAT-013", name: "创意表达", type: "运营分类", enabled: true, order: 13, gradeScopes: ["九年级", "高一", "高二", "高三"] }
];

microCategoryRows.forEach((row) => { row.gradeScopes = row.gradeScopes?.length ? row.gradeScopes : ["通用"]; });

const microAutomationRules = [
  { id: "MICRO-RULE-001", name: "高完播率内容自动补位", enabled: true, conditions: { status: "在架", paidType: "不限", category: "全部分类", minCompletion: 70 }, limit: 6, sortBy: "近7日播放量", sortDirection: "desc", updatedAt: "2026-10-28 10:20", lastRunAt: "2026-10-28 10:30" },
  { id: "MICRO-RULE-002", name: "免费内容低位补充", enabled: false, conditions: { status: "在架", paidType: "免费", category: "成长素养", minCompletion: 50 }, limit: 3, sortBy: "完播率", sortDirection: "desc", updatedAt: "2026-10-26 16:40", lastRunAt: "尚未执行" }
];

const microImportPreviewRows = [
  { collectionId: "COL-202610-042", category: "科学探究、科学启蒙", customTags: "自然观察、植物认知", grade: "三年级", order: 5, effective: "2026-11-01", syncBigScreen: false },
  { collectionId: "COL-202610-042", category: "科学探究、科学启蒙", customTags: "自然观察、植物认知", grade: "四年级", order: 2, effective: "2026-11-01", syncBigScreen: false },
  { collectionId: "COL-202610-043", category: "英语表达", customTags: "日常口语、情景对话", grade: "四年级", order: 6, effective: "2026-11-03", syncBigScreen: false },
  { collectionId: "COL-202610-043", category: "英语表达", customTags: "日常口语、情景对话", grade: "五年级", order: 3, effective: "2026-11-03", syncBigScreen: false }
];

const microCourseItems = [
  { collectionId: "COL-202610-018", subject: "科学", category: "科学启蒙", order: 1, gradePlacements: { "三年级": 1, "四年级": 4 }, effective: "2026-10-01", exposure: 248600, clicks: 17240, status: "on" },
  { collectionId: "COL-202610-021", subject: "心理", category: "成长心理", order: 2, gradePlacements: { "三年级": 3, "四年级": 1, "五年级": 2 }, effective: "2026-10-06", exposure: 201450, clicks: 12870, status: "on" },
  { collectionId: "COL-202610-024", subject: "语文", category: "人文故事", order: 3, gradePlacements: { 通用: 2 }, effective: "2026-10-13", exposure: 185390, clicks: 11940, status: "on" },
  { collectionId: "COL-202610-031", subject: "艺术", category: "创意表达", order: 4, gradePlacements: { 通用: 3 }, effective: "2026-10-20", exposure: 130220, clicks: 7480, status: "on" },
  { collectionId: "COL-202610-041", subject: "艺术", category: "艺术美育", order: 5, gradePlacements: {}, effective: "2026-10-28", exposure: 0, clicks: 0, status: "off" }
];

const microResourceConfigSeeds = {
  "COL-202610-018": { categories: ["科学启蒙", "科学探究"], customTags: ["VIP", "实验观察"] },
  "COL-202610-021": { categories: ["成长心理", "成长素养"], customTags: ["精选", "情绪管理"] },
  "COL-202610-024": { categories: ["人文故事", "语文阅读"], customTags: ["精选", "传统文化"] },
  "COL-202610-031": { categories: ["创意表达", "AI科技"], customTags: ["精选", "AI写作"] }
};
microCourseItems.forEach((item) => {
  const seed = microResourceConfigSeeds[item.collectionId];
  const knowledgeSystems = seed?.categories || item.knowledgeSystems || item.categories || [item.category].filter(Boolean);
  item.knowledgeSystems = [...new Set(knowledgeSystems)];
  item.categories = [...new Set(["热门", ...item.knowledgeSystems.filter((name) => microCategoryRows.some((row) => row.name === name))])];
  item.customTags = seed?.customTags || item.customTags || [item.badge].filter(Boolean);
  item.category = item.categories[0] || item.category;
  item.badge = item.customTags[0] || item.badge;
});

const incomeRows = [
  { date: "10-28", author: "周老师的奇妙课", collection: "小小发明家：科学实验课", orders: 86, gross: 5160, share: 2846, fee: 2314, status: "待结算" },
  { date: "10-27", author: "林间心理屋", collection: "给孩子的情绪小课", orders: 61, gross: 3660, share: 2013, fee: 1647, status: "待结算" },
  { date: "10-27", author: "朵朵讲故事", collection: "绘本里的中国故事", orders: 48, gross: 2880, share: 1584, fee: 1296, status: "已结算" },
  { date: "10-26", author: "墨水工作室", collection: "AI 时代的创意写作", orders: 41, gross: 2460, share: 1353, fee: 1107, status: "已结算" },
  { date: "10-25", author: "大象叔叔", collection: "小小建筑师", orders: 33, gross: 1980, share: 1089, fee: 891, status: "已结算" },
  { date: "10-24", author: "橙子老师", collection: "小小音乐家：节奏启蒙", orders: 28, gross: 1680, share: 924, fee: 756, status: "已结算" },
  { date: "10-23", author: "周老师的奇妙课", collection: "小小发明家：科学实验课", orders: 72, gross: 4320, share: 2376, fee: 1944, status: "已结算" },
  { date: "10-22", author: "林间心理屋", collection: "给孩子的情绪小课", orders: 36, gross: 2160, share: 1188, fee: 972, status: "已结算" },
  { date: "09-28", author: "周老师的奇妙课", collection: "小小发明家：科学实验课", orders: 64, gross: 3840, share: 2112, fee: 1728, status: "已结算" },
  { date: "09-23", author: "林间心理屋", collection: "给孩子的情绪小课", orders: 42, gross: 2520, share: 1386, fee: 1134, status: "已结算" },
  { date: "09-18", author: "朵朵讲故事", collection: "绘本里的中国故事", orders: 35, gross: 2100, share: 1155, fee: 945, status: "已结算" }
];

incomeRows.forEach((row, index) => {
  const collection = collections.find((item) => item.title === row.collection);
  row.month = `2026-${row.date.slice(0, 2)}`;
  row.authorId = collection?.authorId || `AUTH-${10000 + index}`;
  row.refund = [120, 80, 0, 60, 0, 40, 100, 30][index] || 0;
});

const currentOperator = { employeeId: "OPS-1001", name: "林晓" };

const creatorAccounts = [
  { author: "周老师的奇妙课", realName: "周敏", authorId: "AUTH-10018", phone: "13800001018", verified: "done", contract: "done", bank: "done", enterprise: "天天学教研工作室", risk: "normal", riskText: "正常", riskDetail: "未发现异常" },
  { author: "林间心理屋", realName: "林晓雯", authorId: "AUTH-10021", phone: "13800001021", verified: "done", contract: "done", bank: "done", enterprise: "林间心理屋工作室", risk: "watch", riskText: "需关注", riskDetail: "疑似恶意洗稿 · 相似度命中 2 次" },
  { author: "朵朵讲故事", realName: "陈朵", authorId: "AUTH-10024", phone: "13800001024", verified: "done", contract: "pending", bank: "pending", enterprise: "个人主体", risk: "normal", riskText: "正常", riskDetail: "未发现异常" },
  { author: "墨水工作室", realName: "许墨", authorId: "AUTH-10031", phone: "13800001031", verified: "done", contract: "done", bank: "done", enterprise: "墨水内容工作室", risk: "review", riskText: "需复核", riskDetail: "疑似刷单作弊 · 订单行为异常" },
  { author: "大象叔叔", realName: "王浩", authorId: "AUTH-10035", phone: "13800001035", verified: "done", contract: "done", bank: "done", enterprise: "北京星河教育科技有限公司", risk: "normal", riskText: "正常", riskDetail: "未发现异常" },
  { author: "橙子老师", realName: "赵橙", authorId: "AUTH-10041", phone: "13800001041", verified: "pending", contract: "pending", bank: "pending", enterprise: "个人主体", risk: "profile", riskText: "需补资料", riskDetail: "实名认证资料未齐全" }
];

const bdOwners = [
  currentOperator,
  { employeeId: "BD-1024", name: "陈思远" },
  { employeeId: "BD-1038", name: "许安然" },
  { employeeId: "BD-1066", name: "沈知行" }
];
creatorAccounts.forEach((account) => {
  account.bdOwnerId = account.enterprise === "个人主体" ? "" : currentOperator.employeeId;
  account.bdOwnerName = account.enterprise === "个人主体" ? "" : currentOperator.name;
  account.creatorType = account.enterprise === "个人主体" ? "private" : "public";
  account.personalVerified = account.enterprise === "个人主体" && account.verified === "done";
  account.personalBank = account.enterprise === "个人主体" && account.bank === "done";
  account.personalBalance = account.enterprise === "个人主体" ? 12800 : 18600;
  account.balanceAdjustments = [];
  if (account.creatorType === "public") {
    account.publicContractStatus = "已签署";
    account.publicContractType = "template";
    account.publicContractNumber = "模板合同";
    account.publicContractConfig = { transferShare: 25, watchShare: 25, entrySubsidy: 0, authorizedWorks: [] };
    account.bank = "dash";
  }
});

const publicCreatorSuppliers = [
  { id: "SUP-0001", companyName: "北京星河教育科技有限公司", enterpriseCode: "91110108MA01XH8P6Q", centralBankAccount: "6222 **** **** 3819", bankAccounts: [{ id: "SUP-0001-BANK-001", label: "6222 **** **** 3819" }], platformStatus: "已入驻", associatedAuthors: ["周老师的奇妙课（AUTH-10018）", "大象叔叔（AUTH-10035）"], primaryAuthorId: "AUTH-10018", publicContractStatus: "已签署" },
  { id: "SUP-0002", companyName: "上海知行内容有限公司", enterpriseCode: "91310115MA1K4M7D2W", centralBankAccount: "6217 **** **** 9026", bankAccounts: [{ id: "SUP-0002-BANK-001", label: "6217 **** **** 9026" }, { id: "SUP-0002-BANK-002", label: "6217 **** **** 1843" }], platformStatus: "已入驻", associatedAuthors: ["林间心理屋（AUTH-10021）"], primaryAuthorId: "AUTH-10021", publicContractStatus: "已签署" },
  { id: "SUP-0003", companyName: "杭州新声数字传媒有限公司", enterpriseCode: "91330106MA2B7N3L5R", centralBankAccount: "6228 **** **** 1174", bankAccounts: [{ id: "SUP-0003-BANK-001", label: "6228 **** **** 1174" }, { id: "SUP-0003-BANK-002", label: "6228 **** **** 5621" }], platformStatus: "尚未入驻", associatedAuthors: [], primaryAuthorId: "", publicContractStatus: "待签署" }
];
creatorAccounts.find((account) => account.authorId === "AUTH-10018").publicSupplierId = "SUP-0001";
creatorAccounts.find((account) => account.authorId === "AUTH-10035").publicSupplierId = "SUP-0001";
creatorAccounts.find((account) => account.authorId === "AUTH-10021").publicSupplierId = "SUP-0002";

const publicSettlementRows = [
  {
    supplierId: "SUP-0001",
    no: "PS-2026-11-0001",
    period: "2026 年 11 月",
    status: "pending",
    statusText: "待主账号确认",
    initiatedAt: "2026-12-03 10:28",
    beneficiary: { companyName: "北京星河教育科技有限公司", enterpriseCode: "91110108MA01XH8P6Q" },
    contractNumber: "待确认",
    conversionRate: "待确认",
    watchRate: "待确认",
    initiatedBy: { name: "林晓（OPS-1001）", phone: "010-6888-1201", time: "2026-12-03 10:28" },
    confirmedBy: null,
    invoice: { title: "北京星河教育科技有限公司", taxNo: "91110108MA01XH8P6Q", amount: 48620, code: "INV-MOCK-202612-001" },
    authors: [
      { authorId: "AUTH-10018", author: "周老师的奇妙课", validGmv: 42800, conversionShare: 10700, watchShare: 18300, refund: 380, total: 28620, daily: [{ date: "11-28", orders: 34, gmv: 20400, share: 5100 }, { date: "11-29", orders: 28, gmv: 16800, share: 4200 }, { date: "11-30", orders: 26, gmv: 15600, share: 3900 }] },
      { authorId: "AUTH-10035", author: "大象叔叔", validGmv: 31800, conversionShare: 7950, watchShare: 12650, refund: 600, total: 20000, daily: [{ date: "11-28", orders: 23, gmv: 13800, share: 3450 }, { date: "11-29", orders: 21, gmv: 12600, share: 3150 }, { date: "11-30", orders: 18, gmv: 10800, share: 2700 }] }
    ]
  },
  {
    supplierId: "SUP-0001",
    no: "PS-2026-10-0008",
    period: "2026 年 10 月",
    status: "done",
    statusText: "已确认 · 待打款",
    initiatedAt: "2026-11-03 09:16",
    beneficiary: { companyName: "北京星河教育科技有限公司", enterpriseCode: "91110108MA01XH8P6Q" },
    contractNumber: "HT-2026-10-0008",
    conversionRate: "25%",
    watchRate: "50%",
    initiatedBy: { name: "林晓（OPS-1001）", phone: "010-6888-1201", time: "2026-11-03 09:16" },
    confirmedBy: { name: "周老师的奇妙课（AUTH-10018）", phone: "13800001018", time: "2026-11-03 14:42" },
    invoice: { title: "北京星河教育科技有限公司", taxNo: "91110108MA01XH8P6Q", amount: 58460, code: "INV-MOCK-202611-008" },
    authors: [
      { authorId: "AUTH-10042", author: "账号A", validGmv: 56200, conversionShare: 14050, watchShare: 24990, refund: 580, total: 38460, daily: [{ date: "10-26", orders: 42, gmv: 25200, share: 6300 }, { date: "10-27", orders: 38, gmv: 22800, share: 5700 }, { date: "10-28", orders: 31, gmv: 18600, share: 4650 }] },
      { authorId: "AUTH-10043", author: "账号B", validGmv: 31800, conversionShare: 7950, watchShare: 12650, refund: 600, total: 20000, daily: [{ date: "10-26", orders: 23, gmv: 13800, share: 3450 }, { date: "10-27", orders: 21, gmv: 12600, share: 3150 }, { date: "10-28", orders: 18, gmv: 10800, share: 2700 }] }
    ]
  },
  {
    supplierId: "SUP-0002",
    no: "PS-2026-11-0002",
    period: "2026 年 11 月",
    status: "confirmed",
    statusText: "已确认 · 已打款",
    initiatedAt: "2026-12-03 11:06",
    beneficiary: { companyName: "上海知行内容有限公司", enterpriseCode: "91310115MA1K4M7D2W" },
    contractNumber: "待确认",
    conversionRate: "待确认",
    watchRate: "待确认",
    initiatedBy: { name: "林晓（OPS-1001）", phone: "010-6888-1201", time: "2026-12-03 11:06" },
    confirmedBy: { name: "林间心理屋（AUTH-10021）", phone: "13800001021", time: "2026-12-03 15:18" },
    invoice: { title: "上海知行内容有限公司", taxNo: "91310115MA1K4M7D2W", amount: 21980, code: "INV-MOCK-202612-002" },
    authors: [
      { authorId: "AUTH-10021", author: "林间心理屋", validGmv: 31800, conversionShare: 7950, watchShare: 14550, refund: 520, total: 21980, daily: [{ date: "11-27", orders: 29, gmv: 17400, share: 4350 }, { date: "11-28", orders: 26, gmv: 15600, share: 3900 }, { date: "11-29", orders: 23, gmv: 13800, share: 3450 }] }
    ]
  }
];

const publicPhoneJoinDates = { "AUTH-10018": "2026-03-12", "AUTH-10021": "2026-05-08", "AUTH-10035": "2026-07-21" };
const publicPhoneDirectory = Object.fromEntries(creatorAccounts.map((account) => [account.phone, { authorId: account.authorId, author: account.author, joinDate: publicPhoneJoinDates[account.authorId] || "2026-10-28", videoCount: collections.filter((item) => item.authorId === account.authorId).reduce((sum, item) => sum + item.episodes, 0) }]));
publicPhoneDirectory["13800001066"] = { authorId: "", author: "", joinDate: "—", videoCount: 0 };
const PUBLIC_SMS_CODE = "123456";

const publicContractCandidates = [
  { id: "CONTRACT-001", name: "标准对公分成合同", number: "HT-2026-001" },
  { id: "CONTRACT-002", name: "教育内容合作协议", number: "HT-2026-008" },
  { id: "CONTRACT-003", name: "企业作者定制合同", number: "HT-2026-012" }
];

const incentiveRuleRows = [
  { id: "RULE-1230-001", name: "周老师专属分成", scope: "周老师的奇妙课", baseConversion: 32, baseWatch: 30, bonusConversion: 0, bonusWatch: 0, period: "长期生效", startDate: "2026-01-01", endDate: "", status: "已生效", tone: "success" },
  { id: "RULE-1230-002", name: "中腰部 12 月增长加成", scope: "成长作者圈层 · 3 位", baseConversion: 25, baseWatch: 25, bonusConversion: 5, bonusWatch: 3, period: "2026/12/01 - 12/31", startDate: "2026-12-01", endDate: "2026-12-31", status: "进行中", tone: "blue" },
  { id: "RULE-1230-003", name: "基础分成规则", scope: "未配置专属规则的作者", baseConversion: 25, baseWatch: 25, bonusConversion: 0, bonusWatch: 0, period: "长期生效", startDate: "2026-01-01", endDate: "", status: "已生效", tone: "success" },
  { id: "RULE-1230-004", name: "新作者观察期规则", scope: "观察作者 · 1 位", baseConversion: 22, baseWatch: 22, bonusConversion: 0, bonusWatch: 0, period: "2026/12/15 - 12/31", startDate: "2026-12-15", endDate: "2026-12-31", status: "待生效", tone: "blue" }
];

const incentiveTaskRows = [
  { id: "TASK-1230-001", name: "12 月付费内容增长任务", scope: "成长作者圈层", target: "退款后有效付费 GMV ≥ ¥10,000", progress: "¥7,860 / ¥10,000", progressValue: 78.6, reward: 800, period: "12/01 - 12/31", status: "进行中", tone: "blue" },
  { id: "TASK-1230-002", name: "高质量连播任务", scope: "林间心理屋、朵朵讲故事", target: "付费视频 80% 完播率 ≥ 65%", progress: "61.7% / 65%", progressValue: 94.9, reward: 500, period: "12/01 - 12/31", status: "进行中", tone: "blue" },
  { id: "TASK-1230-003", name: "首批 18 集完结奖励", scope: "周老师的奇妙课", target: "完成 2 个 18 集结构作品", progress: "已完成", progressValue: 100, reward: 1200, period: "11/01 - 11/30", status: "已发放", tone: "success" },
  { id: "TASK-1230-004", name: "新作者首发激励", scope: "观察作者", target: "完成首个作品并通过审核", progress: "待启动", progressValue: 0, reward: 300, period: "12/15 - 12/31", status: "已暂停", tone: "" }
];

const incentiveAuthorRuleMap = {
  "AUTH-10018": "RULE-1230-001",
  "AUTH-10021": "RULE-1230-002",
  "AUTH-10024": "RULE-1230-002",
  "AUTH-10035": "RULE-1230-002",
  "AUTH-10031": "RULE-1230-003",
  "AUTH-10041": "RULE-1230-003"
};

function incentiveRuleForAuthor(authorId) {
  const ruleId = incentiveAuthorRuleMap[authorId] || "RULE-1230-003";
  return incentiveRuleRows.find((row) => row.id === ruleId) || incentiveRuleRows[incentiveRuleRows.length - 1];
}

function incentiveTasksForAuthor(account) {
  const isGrowthAuthor = incentiveAuthorRuleMap[account.authorId] === "RULE-1230-002";
  return incentiveTaskRows.filter((task) => task.scope.includes(account.author) || task.scope.includes("全体作者") || (isGrowthAuthor && task.scope.includes("成长作者圈层")));
}

const creatorObservationRows = [
  { author: "周老师的奇妙课", authorId: "AUTH-10018", level: "重点作者", works: 18, episodeStructure: "2个18集结构", cadence: "4.5 集 / 月", views: 286400, completion: 58.2, conversion: 6.8, income: 12600, conversionIncome: 7600, watchTimeIncome: 5000, platform: 31800, cost: 4200, retention: 91, joinedDays: 428, firstPublishDate: "2025-09-24", potential: "高潜作者", status: "on" },
  { author: "林间心理屋", authorId: "AUTH-10021", level: "稳定作者", works: 12, cadence: "3.8 集 / 月", views: 174600, completion: 46.7, conversion: 4.2, income: 6800, conversionIncome: 4200, watchTimeIncome: 2600, platform: 18200, cost: 3100, retention: 78, joinedDays: 286, firstPublishDate: "2026-02-13", potential: "成长作者", status: "processing" },
  { author: "朵朵讲故事", authorId: "AUTH-10024", level: "成长作者", works: 8, cadence: "3.0 集 / 月", views: 121800, completion: 42.1, conversion: 3.5, income: 4200, conversionIncome: 2700, watchTimeIncome: 1500, platform: 11500, cost: 2700, retention: 71, joinedDays: 198, firstPublishDate: "2026-05-12", potential: "成长作者", status: "processing" },
  { author: "墨水工作室", authorId: "AUTH-10031", level: "稳定作者", works: 15, cadence: "2.6 集 / 月", views: 98400, completion: 51.3, conversion: 2.8, income: 3900, conversionIncome: 2400, watchTimeIncome: 1500, platform: 9600, cost: 4500, retention: 69, joinedDays: 365, firstPublishDate: "2025-11-26", potential: "稳定作者", status: "pending" },
  { author: "大象叔叔", authorId: "AUTH-10035", level: "稳定作者", works: 11, cadence: "2.4 集 / 月", views: 88400, completion: 48.9, conversion: 2.4, income: 3100, conversionIncome: 1900, watchTimeIncome: 1200, platform: 7900, cost: 3200, retention: 66, joinedDays: 156, firstPublishDate: "2026-06-23", potential: "稳定作者", status: "pending" },
  { author: "橙子老师", authorId: "AUTH-10041", level: "新芽作者", works: 3, cadence: "1.4 集 / 月", views: 46200, completion: 31.5, conversion: 1.1, income: 800, conversionIncome: 500, watchTimeIncome: 300, platform: 2100, cost: 1900, retention: 42, joinedDays: 64, firstPublishDate: "2026-09-23", potential: "观察对象", status: "rejected" }
];

const workObservationRows = [
  { title: "小小发明家：科学实验课", author: "周老师的奇妙课", type: "科学启蒙", episodes: 18, views: 486200, completion: 64.8, interaction: 9.6, conversion: 8.2, income: 18600, refund: 1.4, growth: 42, cost: 2100, potential: "高潜作品", status: "on" },
  { title: "给孩子的情绪小课", author: "林间心理屋", type: "成长心理", episodes: 12, views: 352700, completion: 56.2, interaction: 7.8, conversion: 6.1, income: 13400, refund: 1.8, growth: 31, cost: 3200, potential: "高潜作品", status: "on" },
  { title: "绘本里的中国故事", author: "朵朵讲故事", type: "人文故事", episodes: 24, views: 228400, completion: 49.6, interaction: 8.1, conversion: 4.8, income: 8200, refund: 2.1, growth: 24, cost: 2800, potential: "成长作品", status: "processing" },
  { title: "AI 时代的创意写作", author: "墨水工作室", type: "创意表达", episodes: 9, views: 168200, completion: 44.7, interaction: 6.3, conversion: 3.7, income: 5600, refund: 2.7, growth: 18, cost: 2400, potential: "成长作品", status: "processing" },
  { title: "小小建筑师", author: "大象叔叔", type: "科学启蒙", episodes: 15, views: 92600, completion: 52.4, interaction: 5.1, conversion: 2.2, income: 2100, refund: 1.6, growth: 6, cost: 1900, potential: "稳定作品", status: "pending" },
  { title: "小小音乐家：节奏启蒙", author: "橙子老师", type: "艺术启蒙", episodes: 16, views: 38400, completion: 29.8, interaction: 3.2, conversion: 0.8, income: 400, refund: 4.8, growth: -8, cost: 1300, potential: "待优化", status: "rejected" }
];

const authorMetricSeed = [
  { adExposure: 1280000, adCtr: 7.2, bounce2s: 18.4, completion30: 72.6, completion80: 74.2, serialRate: 63.8, likeRate: 6.8, commentRate: 1.9, collectRate: 3.4, danmakuRate: 0.8, purchaseCtr: 10.8, attributedOrders: 158, gmvPerThousand: 33.1, paidCompletion80: 54.6, paidInteractionRate: 9.8, refundRate: 1.2, freeVideos: 14, followers7d: 12800, followersTotal: 128000, boosted: true },
  { adExposure: 964000, adCtr: 6.4, bounce2s: 21.7, completion30: 66.2, completion80: 46.7, serialRate: 37.5, likeRate: 5.9, commentRate: 1.5, collectRate: 2.8, danmakuRate: 0.5, purchaseCtr: 6.4, attributedOrders: 97, gmvPerThousand: 28.8, paidCompletion80: 43.2, paidInteractionRate: 8.1, refundRate: 1.8, freeVideos: 9, followers7d: 8600, followersTotal: 86000 },
  { adExposure: 728000, adCtr: 5.8, bounce2s: 24.3, completion30: 61.8, completion80: 42.1, serialRate: 31.6, likeRate: 5.2, commentRate: 1.2, collectRate: 2.5, danmakuRate: 0.4, purchaseCtr: 5.1, attributedOrders: 48, gmvPerThousand: 23.7, paidCompletion80: 39.8, paidInteractionRate: 7.4, refundRate: 2.1, freeVideos: 7, followers7d: 5400, followersTotal: 54000 },
  { adExposure: 612000, adCtr: 4.9, bounce2s: 26.8, completion30: 59.4, completion80: 51.3, serialRate: 28.2, likeRate: 4.6, commentRate: 1.1, collectRate: 2.1, danmakuRate: 0.3, purchaseCtr: 4.7, attributedOrders: 41, gmvPerThousand: 22.5, paidCompletion80: 47.6, paidInteractionRate: 6.3, refundRate: 2.7, freeVideos: 11, followers7d: 3100, followersTotal: 31000, boosted: true },
  { adExposure: 486000, adCtr: 4.3, bounce2s: 28.9, completion30: 57.1, completion80: 48.9, serialRate: 25.6, likeRate: 4.1, commentRate: 0.9, collectRate: 1.8, danmakuRate: 0.2, purchaseCtr: 3.8, attributedOrders: 33, gmvPerThousand: 20.1, paidCompletion80: 45.1, paidInteractionRate: 5.8, refundRate: 1.6, freeVideos: 8, followers7d: 1800, followersTotal: 18000 },
  { adExposure: 208000, adCtr: 3.6, bounce2s: 54.5, completion30: 43.6, completion80: 31.5, serialRate: 16.4, likeRate: 2.8, commentRate: 0.6, collectRate: 1.1, danmakuRate: 0.1, purchaseCtr: 1.7, attributedOrders: 28, gmvPerThousand: 10.4, paidCompletion80: 28.7, paidInteractionRate: 3.9, refundRate: 5.8, freeVideos: 3, followers7d: -420, followersTotal: 4200 }
];

const workMetricSeed = [
  { adExposure: 860000, adCtr: 8.4, bounce2s: 15.8, completion30: 76.2, completion80: 74.8, serialRate: 63.6, likeRate: 8.9, commentRate: 2.6, collectRate: 4.8, danmakuRate: 1.2, purchaseCtr: 11.4, attributedOrders: 186, gmvPerThousand: 38.3, paidCompletion80: 61.7, paidInteractionRate: 11.4, refundRate: 1.4 },
  { adExposure: 704000, adCtr: 7.6, bounce2s: 18.1, completion30: 69.8, completion80: 56.2, serialRate: 46.3, likeRate: 7.5, commentRate: 2.1, collectRate: 3.9, danmakuRate: 0.9, purchaseCtr: 8.2, attributedOrders: 134, gmvPerThousand: 35.7, paidCompletion80: 53.6, paidInteractionRate: 10.2, refundRate: 1.8 },
  { adExposure: 492000, adCtr: 6.5, bounce2s: 22.7, completion30: 63.4, completion80: 49.6, serialRate: 38.9, likeRate: 6.6, commentRate: 1.7, collectRate: 3.1, danmakuRate: 0.6, purchaseCtr: 6.7, attributedOrders: 82, gmvPerThousand: 31.5, paidCompletion80: 46.2, paidInteractionRate: 8.7, refundRate: 2.1 },
  { adExposure: 356000, adCtr: 5.7, bounce2s: 24.9, completion30: 58.8, completion80: 44.7, serialRate: 34.5, likeRate: 5.4, commentRate: 1.3, collectRate: 2.6, danmakuRate: 0.4, purchaseCtr: 5.3, attributedOrders: 56, gmvPerThousand: 27.8, paidCompletion80: 41.9, paidInteractionRate: 7.4, refundRate: 2.7 },
  { adExposure: 218000, adCtr: 4.8, bounce2s: 27.6, completion30: 62.1, completion80: 52.4, serialRate: 29.8, likeRate: 4.8, commentRate: 1.1, collectRate: 2.2, danmakuRate: 0.3, purchaseCtr: 3.6, attributedOrders: 21, gmvPerThousand: 22.7, paidCompletion80: 49.5, paidInteractionRate: 6.1, refundRate: 1.6 },
  { adExposure: 96000, adCtr: 3.1, bounce2s: 54.8, completion30: 41.5, completion80: 29.8, serialRate: 14.2, likeRate: 2.6, commentRate: 0.5, collectRate: 0.9, danmakuRate: 0.1, purchaseCtr: 1.2, attributedOrders: 5, gmvPerThousand: 8.6, paidCompletion80: 26.4, paidInteractionRate: 3.2, refundRate: 5.8 }
];

const aigcVideoRows = [
  { videoId: "VID-AIGC-1001", title: "三年级科学：空气有重量吗", projectId: "AIGC-P-001", projectName: "小学科学实验批量生产", pipelineId: "LINE-SCI-01", pipelineName: "科学启蒙产线", pipelineOwner: "陈妍", taskId: "TASK-2401", owner: "王然", creatorId: "UP-1021", creatorName: "周老师的奇妙课", submittedAt: "2026-12-01", reviewedAt: "2026-12-01 10:24", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1002", title: "三年级科学：光的折射实验", projectId: "AIGC-P-001", projectName: "小学科学实验批量生产", pipelineId: "LINE-SCI-01", pipelineName: "科学启蒙产线", pipelineOwner: "陈妍", taskId: "TASK-2401", owner: "王然", creatorId: "UP-1021", creatorName: "周老师的奇妙课", submittedAt: "2026-12-01", reviewedAt: "2026-12-01 11:06", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1003", title: "三年级科学：会跳舞的葡萄干", projectId: "AIGC-P-001", projectName: "小学科学实验批量生产", pipelineId: "LINE-SCI-01", pipelineName: "科学启蒙产线", pipelineOwner: "陈妍", taskId: "TASK-2402", owner: "王然", creatorId: "UP-1021", creatorName: "周老师的奇妙课", submittedAt: "2026-11-28", reviewedAt: "2026-11-29 09:42", reviewResult: "驳回", rejectionReason: "口播与画面步骤不一致" },
  { videoId: "VID-AIGC-1004", title: "三年级科学：自制小火山", projectId: "AIGC-P-001", projectName: "小学科学实验批量生产", pipelineId: "LINE-SCI-01", pipelineName: "科学启蒙产线", pipelineOwner: "陈妍", taskId: "TASK-2402", owner: "王然", creatorId: "UP-1034", creatorName: "大象叔叔", submittedAt: "2026-11-27", reviewedAt: "2026-11-28 16:10", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1013", title: "三年级科学：水循环小实验", projectId: "AIGC-P-001", projectName: "小学科学实验批量生产", pipelineId: "LINE-SCI-01", pipelineName: "科学启蒙产线", pipelineOwner: "陈妍", taskId: "TASK-2403", owner: "王然", creatorId: "UP-1034", creatorName: "大象叔叔", submittedAt: "2026-11-26", reviewedAt: "—", reviewResult: "待审核", rejectionReason: "—" },
  { videoId: "VID-AIGC-1005", title: "情绪管理：我为什么会生气", projectId: "AIGC-P-002", projectName: "儿童情绪陪伴内容", pipelineId: "LINE-GROW-02", pipelineName: "成长心理产线", pipelineOwner: "赵一宁", taskId: "TASK-2410", owner: "林晓", creatorId: "UP-1021", creatorName: "周老师的奇妙课", submittedAt: "2026-12-02", reviewedAt: "2026-12-02 14:20", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1006", title: "情绪管理：和朋友吵架后怎么办", projectId: "AIGC-P-002", projectName: "儿童情绪陪伴内容", pipelineId: "LINE-GROW-02", pipelineName: "成长心理产线", pipelineOwner: "赵一宁", taskId: "TASK-2410", owner: "林晓", creatorId: "UP-1008", creatorName: "林间心理屋", submittedAt: "2026-11-30", reviewedAt: "2026-12-01 15:12", reviewResult: "驳回", rejectionReason: "结尾缺少风险提示" },
  { videoId: "VID-AIGC-1007", title: "情绪管理：给难过的自己写一封信", projectId: "AIGC-P-002", projectName: "儿童情绪陪伴内容", pipelineId: "LINE-GROW-02", pipelineName: "成长心理产线", pipelineOwner: "赵一宁", taskId: "TASK-2411", owner: "林晓", creatorId: "UP-1008", creatorName: "林间心理屋", submittedAt: "2026-11-26", reviewedAt: "—", reviewResult: "待审核", rejectionReason: "—" },
  { videoId: "VID-AIGC-1008", title: "中国传统节日：元宵节的来历", projectId: "AIGC-P-003", projectName: "人文故事节日专题", pipelineId: "LINE-HUM-03", pipelineName: "人文故事产线", pipelineOwner: "沈知行", taskId: "TASK-2422", owner: "沈知行", creatorId: "UP-1024", creatorName: "朵朵讲故事", submittedAt: "2026-11-25", reviewedAt: "2026-11-26 09:30", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1009", title: "中国传统节日：端午节的习俗", projectId: "AIGC-P-003", projectName: "人文故事节日专题", pipelineId: "LINE-HUM-03", pipelineName: "人文故事产线", pipelineOwner: "沈知行", taskId: "TASK-2422", owner: "沈知行", creatorId: "UP-1024", creatorName: "朵朵讲故事", submittedAt: "2026-11-23", reviewedAt: "2026-11-24 11:18", reviewResult: "通过", rejectionReason: "—" },
  { videoId: "VID-AIGC-1010", title: "中国传统节日：重阳节敬老", projectId: "AIGC-P-003", projectName: "人文故事节日专题", pipelineId: "LINE-HUM-03", pipelineName: "人文故事产线", pipelineOwner: "沈知行", taskId: "TASK-2423", owner: "沈知行", creatorId: "UP-1034", creatorName: "大象叔叔", submittedAt: "2026-11-21", reviewedAt: "—", reviewResult: "待审核", rejectionReason: "—" },
  { videoId: "VID-AIGC-1011", title: "AI写作：把一个想法变成故事", projectId: "AIGC-P-004", projectName: "创意表达入门专题", pipelineId: "LINE-CRE-04", pipelineName: "创意表达产线", pipelineOwner: "韩梅", taskId: "TASK-2430", owner: "韩梅", creatorId: "UP-1031", creatorName: "墨水工作室", submittedAt: "2026-11-20", reviewedAt: "2026-11-21 10:05", reviewResult: "驳回", rejectionReason: "示例素材存在版权风险" },
  { videoId: "VID-AIGC-1012", title: "AI写作：三幕结构怎么用", projectId: "AIGC-P-004", projectName: "创意表达入门专题", pipelineId: "LINE-CRE-04", pipelineName: "创意表达产线", pipelineOwner: "韩梅", taskId: "TASK-2430", owner: "韩梅", creatorId: "UP-1031", creatorName: "墨水工作室", submittedAt: "2026-11-18", reviewedAt: "—", reviewResult: "待审核", rejectionReason: "—" }
];

const aigcLineOptions = [
  { id: "LINE-SCI-01", name: "科学启蒙产线", color: "#5b5ce2", base: 6, rate: 78, offset: 1 },
  { id: "LINE-GROW-02", name: "成长心理产线", color: "#28b5a7", base: 5, rate: 68, offset: 3 },
  { id: "LINE-HUM-03", name: "人文故事产线", color: "#e49a52", base: 4, rate: 84, offset: 5 },
  { id: "LINE-CRE-04", name: "创意表达产线", color: "#e4779a", base: 3, rate: 58, offset: 7 }
];

creatorObservationRows.forEach((row, index) => Object.assign(row, authorMetricSeed[index]));
workObservationRows.forEach((row, index) => Object.assign(row, workMetricSeed[index]));

const settlementRows = [
  { no: "ST-202610-0098", authors: [{ author: "周老师的奇妙课", authorId: "AUTH-10018", orders: 18, due: 28620, paid: 28620, share: 28620, refund: 120 }, { author: "大象叔叔", authorId: "AUTH-10035", orders: 9, due: 20000, paid: 20000, share: 20000, refund: 80 }], period: "10/01 - 10/15", created: "2026-10-17 14:20", due: 48620, paid: 48620, status: "done", statusText: "已完成", items: 27 },
  { no: "ST-202610-0101", authors: [{ author: "林间心理屋", authorId: "AUTH-10021", orders: 12, due: 32780, paid: 0, share: 32780, refund: 60 }], period: "10/01 - 10/15", created: "2026-10-18 11:06", due: 32780, paid: 0, status: "processing", statusText: "处理中", items: 12 },
  { no: "ST-202610-0105", authors: [{ author: "朵朵讲故事", authorId: "AUTH-10024", orders: 16, due: 28140, paid: 28140, share: 28140, refund: 0 }], period: "10/01 - 10/15", created: "2026-10-19 16:42", due: 28140, paid: 28140, status: "done", statusText: "已完成", items: 16 },
  { no: "ST-202610-0108", authors: [{ author: "墨水工作室", authorId: "AUTH-10031", orders: 9, due: 21320, paid: 0, share: 21320, refund: 40 }], period: "10/16 - 10/25", created: "2026-10-26 09:35", due: 21320, paid: 0, status: "pending", statusText: "待审核", items: 9 },
  { no: "ST-202610-0091", authors: [{ author: "橙子老师", authorId: "AUTH-10041", orders: 11, due: 16860, paid: 16860, share: 16860, refund: 30 }], period: "09/16 - 09/30", created: "2026-10-03 10:11", due: 16860, paid: 16860, status: "done", statusText: "已完成", items: 11 }
];

collections.forEach((item) => { item.removedEpisodes = []; item.freeEpisodes = []; });

const knowledgeGraphRows = [
  { collectionId: "COL-202610-018", tags: [{ level1: "科学启蒙", level2: "科学探究", level3: "实验观察" }, { level1: "科学启蒙", level2: "科学探究", level3: "动手实践" }] },
  { collectionId: "COL-202610-021", tags: [{ level1: "成长素养", level2: "成长心理", level3: "情绪管理" }] },
  { collectionId: "COL-202610-024", tags: [{ level1: "人文故事", level2: "阅读理解", level3: "中国故事" }, { level1: "人文故事", level2: "传统文化", level3: "节日习俗" }] }
];
const knowledgeGraphMockCollections = [
  { id: "COL-202610-044", title: "国学启蒙：成语故事", author: "朵朵讲故事" },
  { id: "COL-202610-045", title: "小小地理家：认识地图", author: "小鹿科学社" }
];
const knowledgeGraphMockIds = ["COL-202610-018", "COL-202610-021", "COL-202610-024", "COL-202610-031", "COL-202610-035", "COL-202610-041", "COL-202610-042", "COL-202610-043", "COL-202610-044", "COL-202610-045"];
const knowledgeGraphTaxonomy = [
  { name: "科学启蒙", children: [{ name: "科学探究", children: ["实验观察", "动手实践", "自然现象"] }, { name: "地理认知", children: ["地图启蒙", "空间认知"] }] },
  { name: "成长素养", children: [{ name: "成长心理", children: ["情绪管理", "自我认知", "人际交往"] }, { name: "生活能力", children: ["习惯养成", "安全教育"] }] },
  { name: "人文故事", children: [{ name: "阅读理解", children: ["故事阅读", "中国故事", "信息提取"] }, { name: "传统文化", children: ["节日习俗", "成语典故", "历史人物", "文化认知"] }] },
  { name: "英语表达", children: [{ name: "日常表达", children: ["口语启蒙", "情景对话"] }, { name: "词汇积累", children: ["生活词汇", "主题词汇"] }] },
  { name: "AI科技", children: [{ name: "创意表达", children: ["AI写作", "创意构思"] }, { name: "数字素养", children: ["人工智能", "信息安全"] }] },
  { name: "艺术美育", children: [{ name: "音乐启蒙", children: ["节奏感知", "旋律欣赏"] }, { name: "视觉艺术", children: ["色彩认知", "艺术创作"] }] },
  { name: "语文阅读", children: [{ name: "基础知识", children: ["拼音", "词汇", "句式表达"] }, { name: "阅读理解", children: ["信息提取", "主旨概括"] }] },
  { name: "数理逻辑", children: [{ name: "数学思维", children: ["数感启蒙", "图形空间"] }, { name: "逻辑推理", children: ["规律发现", "问题解决"] }] }
];

const state = {
  route: "collections",
  filters: { collectionStatus: "on" },
  confirmCallback: null,
  selectedCollection: null,
  selectedAuthorId: null,
  bdEditingAuthorId: null,
  bdQuery: "",
  bdDraftOwnerId: "",
  bdDraftOwnerName: "",
  incomeSortKey: "",
  incomeSortDirection: "desc",
  aigcLineMenuOpen: false
};

const routeMeta = {
  dashboard: { title: "工作台", crumb: "总览", description: "今天的运营工作，从这里开始。" },
  collections: { title: "合集管理", crumb: "视频管理 / 合集管理", description: "管理平台上架合集，查看内容表现并配置产品曝光。" },
  "aigc-analysis": { title: "数据分析", crumb: "AIGC量产管理 / 数据分析", description: "从产线、博主和作品多个维度分析审核通过率，定位生产质量问题。" },
  "aigc-videos": { title: "视频管理", crumb: "AIGC量产管理 / 视频管理", description: "查看 AIGC 量产视频的审核状态、归属项目和责任人。" },
  "micro-course": { title: "微课 Tab 运营", crumb: "产品运营 / 微课 Tab 运营", description: "用好每一个精选资源位，让好内容被更多用户看见。" },
  "knowledge-graph": { title: "知识图谱运营", crumb: "产品运营 / 知识图谱运营", description: "配置知识图谱中的合集资源和知识点标签路径。" },
  "creator-income": { title: "创作者跟进", crumb: "创作者运营 / 创作者跟进", description: "按创作者和周期查看收入分成、账号状态与企业合作进展。" },
  "creator-incentives": { title: "分成与激励", crumb: "创作者运营 / 分成与激励", description: "配置作者分成比例、临时加成和可叠加的激励任务。" },
  "creator-workboard": { title: "作者作品看板", crumb: "创作者运营 / 作者作品看板", description: "追踪作者与作品的潜力状态、内容表现和投入产出。" },
  "creator-diagnosis": { title: "创作者诊断", crumb: "创作者运营 / 创作者诊断", description: "查看创作者的收入表现、账号状态和运营诊断信息。" },
  settlements: { title: "结算对账", crumb: "创作者运营 / 结算对账", description: "跟进结算单状态，核对每一笔应付与实付金额。" }
};

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
const formatNumber = (value) => Number(value || 0).toLocaleString("zh-CN");
const formatMoney = (value) => `¥${Number(value || 0).toLocaleString("zh-CN", { minimumFractionDigits: 0 })}`;
const gradePlacementSummary = (item) => {
  const placements = Object.entries(item.gradePlacements || {}).sort((a, b) => a[1] - b[1]);
  return placements.length ? placements.map(([grade, order]) => `${grade} · 第${order}位`).join("、") : "未配置年级";
};
const percent = (value) => `${Number(value || 0).toFixed(value % 1 ? 1 : 0)}%`;
const collectionById = (id) => collections.find((item) => item.id === id);
const episodeDurations = ["08:42", "06:15", "09:18", "07:36", "05:54"];
const activeEpisodes = (item) => {
  const totalEpisodes = Math.max(item.episodes + item.removedEpisodes.length, 1);
  return item.episodesData.map((title, index) => ({
    title,
    index,
    paid: item.paid,
    videoId: `${item.id.replace("COL-", "VID-")}-${String(index + 1).padStart(2, "0")}`,
    duration: episodeDurations[index % episodeDurations.length],
    plays30: Math.round(item.plays / totalEpisodes * (1 - index * 0.03))
  })).filter((episode) => !item.removedEpisodes.includes(episode.index));
};
const collectionPeriodScale = { "7": 0.24, "30": 0.68, "90": 0.88, all: 1 };
function metricsForPeriod(item) {
  const period = state.filters.collectionPeriod || "30";
  const scale = collectionPeriodScale[period] ?? collectionPeriodScale["30"];
  const completionDelta = period === "7" ? 2 : period === "30" ? 1 : period === "90" ? 0.5 : 0;
  return {
    plays: Math.round(item.plays * scale),
    completion: Math.min(99, Math.round((item.completion + completionDelta) * 10) / 10),
    revenue: Math.round(item.revenue * scale)
  };
}
const statusTag = (status, label) => `<span class="status-tag ${status === "on" ? "status-on" : status === "off" ? "status-off" : status === "pending" ? "status-pending" : status === "processing" ? "status-processing" : status === "rejected" ? "status-rejected" : "status-on"}">${escapeHtml(label || (status === "on" ? "已上架" : "已下架"))}</span>`;

function init() {
  const initial = parseHashRoute();
  state.route = routeMeta[initial.route] ? initial.route : "collections";
  state.selectedAuthorId = initial.param || null;
  state.filters = defaultFilters(state.route);
  state.microSelectedIds = [];
  if (!location.hash) history.replaceState(null, "", "#/collections");
  window.addEventListener("hashchange", () => {
    const next = parseHashRoute();
    state.route = routeMeta[next.route] ? next.route : "collections";
    state.selectedAuthorId = next.param || null;
    state.filters = defaultFilters(state.route);
    state.microSelectedIds = [];
    state.bdEditingAuthorId = null;
    closeAllOverlays();
    render();
  });
  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("dragstart", handleMicroDragStart);
  document.addEventListener("dragover", handleMicroDragOver);
  document.addEventListener("drop", handleMicroDrop);
  document.addEventListener("dragend", handleMicroDragEnd);
  document.addEventListener("focusin", handleFocusIn);
  document.addEventListener("mouseover", handleTrendMouseOver);
  document.addEventListener("mouseout", handleTrendMouseOut);
  document.addEventListener("focusin", handleTrendMouseOver);
  document.addEventListener("focusout", handleTrendMouseOut);
  render();
}

function parseHashRoute() {
  const parts = location.hash.replace(/^#\//, "").split("/");
  return { route: parts[0] || "collections", param: parts[1] || "" };
}

function defaultFilters(route) {
  if (route === "collections") return { collectionStatus: "on", collectionPeriod: "30" };
  if (route === "micro-course") return { microView: "resources", microKeyword: "", microAuthor: "", microCategory: "", microGrade: "" };
  if (route === "knowledge-graph") return { knowledgeGraphTitleKeyword: "", knowledgeGraphTagKeyword: "" };
  if (route === "aigc-analysis") return { aigcView: "pipeline", aigcPeriod: "30", aigcKeyword: "", aigcResult: "", aigcLines: aigcLineOptions.map((line) => line.id) };
  if (route === "aigc-videos") return { aigcVideoKeyword: "", aigcVideoResult: "" };
  if (route === "creator-income") return { incomeView: "authors", incomeMonth: "2026-10", incomeContract: "", incomeBank: "", incomeCreatorType: "", incomeBdOwner: "", incomeTrendRange: "30", incomeDashboardExpanded: false };
  if (route === "creator-incentives") return { incentiveView: "rules", incentiveRuleKeyword: "", incentiveRuleStatus: "", incentiveRuleAuthor: "", incentiveRuleStartDate: "", incentiveRuleEndDate: "", incentiveTaskKeyword: "", incentiveTaskStatus: "", incentiveTaskSort: "", incentiveTaskSortDirection: "desc", incentiveAmountRange: "30", incentiveAmountSeries: "all" };
  if (route === "creator-workboard") return { workboardView: "authors", workboardAuthorPotential: "", workboardWorkPotential: "" };
  return {};
}

function render() {
  const meta = routeMeta[state.route];
  $("#breadcrumb").innerHTML = state.route === "dashboard" ? "工作台 <span>/</span> 总览" : `工作台 <span>/</span> <strong>${escapeHtml(meta.title)}</strong>`;
  document.querySelectorAll(".nav-item[data-route]").forEach((item) => item.classList.toggle("active", item.dataset.route === state.route));
  const views = {
    dashboard: renderDashboard,
    collections: renderCollections,
    "aigc-analysis": renderAigcAnalysis,
    "aigc-videos": renderAigcVideos,
    "micro-course": renderMicroCourse,
    "knowledge-graph": renderKnowledgeGraph,
    "creator-income": renderCreatorIncome,
    "creator-incentives": renderCreatorIncentives,
    "creator-workboard": renderCreatorWorkboard,
    "creator-diagnosis": renderCreatorDiagnosis,
    settlements: renderSettlements
  };
  $("#app").dataset.route = state.route;
  $("#app").innerHTML = views[state.route]();
}

function pageHead(eyebrow, title, description, action = "") {
  if (eyebrow === "财务管理") eyebrow = "创作者运营";
  return `<div class="page-head"><div><div class="eyebrow">${escapeHtml(eyebrow)}</div><h1 class="page-title">${escapeHtml(title)}</h1><p class="page-description">${escapeHtml(description)}</p></div>${action ? `<div class="head-actions">${action}</div>` : ""}</div>`;
}

function metricCard(label, value, trend, icon, trendClass = "") {
  const metricClass = label === "风险待处理" ? " risk-metric" : "";
  return `<div class="metric-card${metricClass}"><div class="metric-label">${escapeHtml(label)}</div><div class="metric-value">${value}</div><div class="metric-trend ${trendClass}">${escapeHtml(trend)}</div><div class="metric-icon">${icon}</div></div>`;
}

function accountStatusTag(status, customLabel = "") {
  const map = { done: ["status-on", "已完成"], pending: ["status-pending", "待完成"], dash: ["status-muted", "—"] };
  const [tone, label] = map[status] || ["status-off", "未完成"];
  return `<span class="status-tag ${tone}">${escapeHtml(customLabel || label)}</span>`;
}

function contractStatusCell(account) {
  if (isPublicCreator(account)) return accountStatusTag("dash");
  if (account.publicContractStatus) return accountStatusTag(account.publicContractStatus === "已签署" ? "done" : "pending", `对公合同${account.publicContractStatus}`);
  const tag = accountStatusTag(account.contract);
  return account.contract === "pending" ? `${tag}<button type="button" class="btn-text contract-copy-btn" data-action="copy-contract-link" data-author-id="${account.authorId}">复制合同链接</button>` : tag;
}

function isPublicCreator(account) {
  return account.creatorType === "public" || Boolean(account.publicContractStatus) || (account.enterprise && account.enterprise !== "个人主体");
}

function publicSupplierForAccount(account) {
  return publicCreatorSuppliers.find((supplier) => supplier.id === account.publicSupplierId || supplier.companyName === account.enterprise);
}

function publicAccountsForSupplier(supplier) {
  return creatorAccounts.filter((account) => isPublicCreator(account) && (account.publicSupplierId === supplier.id || account.enterprise === supplier.companyName));
}

function primaryAccountForSupplier(supplier) {
  if (!supplier?.primaryAuthorId) return null;
  return publicAccountsForSupplier(supplier).find((account) => account.authorId === supplier.primaryAuthorId) || null;
}

function publicPrimaryAccountLabel(account) {
  if (!account) return "未设置主账号";
  return `${account.phone} · ${account.realName || account.author} · ${account.authorId}`;
}

function publicSettlementsForSupplier(supplierId) {
  return publicSettlementRows.filter((row) => row.supplierId === supplierId);
}

function publicSettlementTotal(row) {
  if (Number.isFinite(Number(row.manualAmount))) return Number(row.manualAmount);
  return row.authors.reduce((sum, author) => sum + Number(author.total || 0), 0);
}

function personalIdentityStatus(account) {
  return {
    verified: account.personalVerified ?? (account.enterprise === "个人主体" && account.verified === "done"),
    bank: account.personalBank ?? (account.enterprise === "个人主体" && account.bank === "done")
  };
}

function companySettlementAdjustment(account) {
  const settledRows = incomeRows.filter((row) => row.authorId === account.authorId && ["已结算", "已完成"].includes(row.status));
  const periodMap = new Map();
  settledRows.forEach((row) => {
    const period = row.month || `2026-${row.date.slice(0, 2)}`;
    periodMap.set(period, (periodMap.get(period) || 0) + Number(row.share || 0));
  });
  return { amount: settledRows.reduce((sum, row) => sum + Number(row.share || 0), 0), periods: [...periodMap.entries()].map(([period, amount]) => ({ period, amount })), rows: settledRows };
}

function publicPhoneStatusHtml(phone) {
  const normalized = String(phone || "").replace(/\s/g, "");
  if (!normalized) return "请输入手机号查询";
  if (!/^1\d{10}$/.test(normalized)) return `<span class="text-warning">请输入 11 位手机号</span>`;
  const match = publicPhoneDirectory[normalized];
  if (!match?.authorId) return `<span class="public-match-pending">尚未注册 · 暂无作者账号</span>`;
  const account = creatorAccounts.find((item) => item.authorId === match.authorId);
  if (!account) return `<span class="public-match-pending">已匹配账号，但暂未同步作者资料</span>`;
  const identity = personalIdentityStatus(account);
  const identityLabel = identity.verified ? "已实名" : "需实名";
  const bankLabel = identity.bank ? "已绑卡" : "需绑卡";
  const bindingLabel = isPublicCreator(account) ? `已绑定企业：${escapeHtml(account.enterprise)}` : "个人作者";
  return `<div class="public-account-match"><span class="public-match-success">账号昵称：${escapeHtml(account.author)} · 账号 ID：${escapeHtml(account.authorId)}</span><div class="public-account-meta"><span>入驻时间：${escapeHtml(match.joinDate || "—")}</span><span>已上传视频：${match.videoCount} 个</span></div><span class="public-phone-status-detail">账号状态：${bindingLabel} · ${identityLabel} · ${bankLabel}</span></div>`;
}

function publicCompanyGroups(filteredAccounts, rows) {
  return publicCreatorSuppliers.map((supplier) => {
    const accounts = filteredAccounts.filter((account) => isPublicCreator(account) && (account.publicSupplierId === supplier.id || account.enterprise === supplier.companyName));
    const authorIds = new Set(accounts.map((account) => account.authorId));
    const group = { supplier, accounts, collections: new Set(), orders: 0, gross: 0, share: 0 };
    rows.filter((row) => authorIds.has(row.authorId)).forEach((row) => {
      group.collections.add(row.collection);
      group.orders += row.orders;
      group.gross += row.gross;
      group.share += row.share;
    });
    return group;
  }).filter((group) => group.accounts.length);
}

function copyText(value, successMessage) {
  const notifySuccess = () => toast(successMessage);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(value).then(notifySuccess).catch(() => fallbackCopyText(value, notifySuccess));
    return;
  }
  fallbackCopyText(value, notifySuccess);
}

function fallbackCopyText(value, notifySuccess) {
  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
  input.remove();
  if (copied) notifySuccess();
  else toast(`合同链接：${value}`, "error");
}

function riskStatusTag(status, label) {
  const tone = status === "normal" ? "status-on" : status === "review" ? "status-rejected" : "status-pending";
  return `<span class="status-tag ${tone}">${escapeHtml(label)}</span>`;
}

function renderDashboard() {
  const onShelf = collections.filter((item) => item.status === "on").length;
  const microOn = microCourseItems.filter((item) => item.status === "on").length;
  return `${pageHead("运营概览", "工作台", "掌握内容资源、曝光位和财务节奏。", `<a class="btn btn-primary" href="#/collections">进入合集管理 <span>→</span></a>`)}
    <div class="metric-grid">${metricCard("在架合集", onShelf, "较上周 +2", "▤")}${metricCard("微课 Tab 在架", microOn, "资源位使用率 80%", "◈")}${metricCard("本月内容流水", "¥18.6<small>万</small>", "较上月 +14.8%", "↗")}${metricCard("待处理结算", "¥8.1<small>万</small>", "4 张结算单", "◎", "down")}</div>
    <div class="micro-grid"><div class="card insight-card"><div class="insight-head"><div><div class="insight-title">内容资源表现</div><div class="insight-sub">近 7 日微课 Tab 关键数据</div></div><span class="status-tag status-on">数据正常</span></div><div class="bars">${[52, 68, 61, 84, 72, 92, 78].map((v, i) => `<div class="bar-col"><div class="bar" style="height:${v}%"></div><small>${["周三", "周四", "周五", "周六", "周日", "周一", "今天"][i]}</small></div>`).join("")}</div><div class="legend-row"><span><i class="legend-dot"></i>曝光量</span><span><i class="legend-dot cyan"></i>点击率 8.6%</span></div></div><div class="card pulse-card"><div class="insight-title">本周运营目标</div><div class="insight-sub">微课 Tab 点击转化率</div><div class="pulse-number">8.6<small>%</small></div><div class="pulse-progress"><span style="width:72%"></span></div><div class="pulse-foot"><span>目标 12%</span><strong>完成 72%</strong></div><div class="quick-list"><div class="quick-item"><div class="quick-rank">1</div><div><strong>小小发明家</strong><span>点击 17,240</span></div><div class="quick-value">6.9%</div></div><div class="quick-item"><div class="quick-rank">2</div><div><strong>情绪小课</strong><span>点击 12,870</span></div><div class="quick-value">6.4%</div></div></div></div></div>
    <div class="card table-card"><div class="table-head"><div><span class="table-title">最近更新</span><span class="table-caption">内容与结算动态</span></div><a class="btn btn-small" href="#/micro-course">查看资源位</a></div><div class="table-wrap"><table><thead><tr><th>时间</th><th>动态</th><th>对象</th><th>状态</th></tr></thead><tbody><tr><td class="muted">10:24</td><td>微课 Tab 新增精选</td><td class="strong">绘本里的中国故事</td><td>${statusTag("on", "已生效")}</td></tr><tr><td class="muted">09:50</td><td>创作者收入已更新</td><td class="strong">周老师的奇妙课</td><td>${statusTag("processing", "待结算")}</td></tr><tr><td class="muted">昨天</td><td>结算单已完成</td><td class="strong">ST-202610-0098</td><td>${statusTag("on", "已完成")}</td></tr></tbody></table></div></div>`;
}

function renderCollections() {
  const filtered = collections.filter((item) => {
    const keyword = (state.filters.collectionKeyword || "").toLowerCase();
    const author = (state.filters.collectionAuthor || "").toLowerCase();
    return (!keyword || [item.id, item.title].some((v) => v.toLowerCase().includes(keyword))) && (!author || [item.author, item.authorId].some((v) => v.toLowerCase().includes(author))) && (!state.filters.collectionSource || item.source === state.filters.collectionSource) && (!state.filters.collectionPaid || String(item.paid) === state.filters.collectionPaid) && (!state.filters.collectionStatus || item.status === state.filters.collectionStatus);
  });
  const onShelf = collections.filter((item) => item.status === "on").length;
  const paid = collections.filter((item) => item.paid).length;
  const micro = microCourseItems.filter((item) => item.status === "on").length;
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">快速筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="collectionKeyword" value="${escapeHtml(state.filters.collectionKeyword || "")}" placeholder="搜索合集 ID / 标题" /></div><input class="field" data-filter="collectionAuthor" value="${escapeHtml(state.filters.collectionAuthor || "")}" placeholder="作者 / 作者 ID" style="width:145px" /><select class="field select-field" data-filter="collectionPeriod"><option value="7" ${state.filters.collectionPeriod === "7" ? "selected" : ""}>近 7 天</option><option value="30" ${state.filters.collectionPeriod === "30" || !state.filters.collectionPeriod ? "selected" : ""}>近 30 天</option><option value="90" ${state.filters.collectionPeriod === "90" ? "selected" : ""}>近 90 天</option><option value="all" ${state.filters.collectionPeriod === "all" ? "selected" : ""}>全部时间</option></select><select class="field select-field" data-filter="collectionSource"><option value="">全部来源</option><option value="PGC" ${state.filters.collectionSource === "PGC" ? "selected" : ""}>PGC</option><option value="UGC" ${state.filters.collectionSource === "UGC" ? "selected" : ""}>UGC</option></select><select class="field select-field" data-filter="collectionPaid"><option value="">付费属性</option><option value="true" ${state.filters.collectionPaid === "true" ? "selected" : ""}>含付费</option><option value="false" ${state.filters.collectionPaid === "false" ? "selected" : ""}>免费</option></select><select class="field select-field" data-filter="collectionStatus"><option value="">全部状态</option><option value="on" ${state.filters.collectionStatus === "on" ? "selected" : ""}>已上架</option><option value="off" ${state.filters.collectionStatus === "off" ? "selected" : ""}>已下架</option></select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div>`;
  const rows = filtered.map((item) => { const metrics = metricsForPeriod(item); const micro = microCourseItems.find((microItem) => microItem.collectionId === item.id && microItem.status === "on"); return `<tr><td><span class="link-id" data-action="view-collection" data-id="${item.id}">${item.id}</span></td><td><div class="title-cell"><div class="cover ${item.coverClass}">${escapeHtml(item.cover)}</div><div><strong>${escapeHtml(item.title)}</strong></div></div></td><td><div class="author-cell"><strong>${escapeHtml(item.author)}</strong><span>${escapeHtml(item.authorId)}</span></div></td><td><span class="source-tag ${item.source === "PGC" ? "source-pgc" : "source-ugc"}">${item.source}</span></td><td>${item.paid ? '<span class="type-tag paid">含付费</span>' : '<span class="type-tag free">免费</span>'}</td><td class="mono">${item.episodes} 集</td><td class="mono">${formatNumber(metrics.plays)}</td><td class="mono">${metrics.completion}%</td><td class="mono">${formatMoney(metrics.revenue)}</td><td>${statusTag(item.status)}</td><td class="muted">${item.updated.slice(5)}</td><td class="action-col"><div class="row-actions"><button class="btn-text" data-action="view-collection" data-id="${item.id}">查看详情</button><button class="btn-text ${micro ? "is-added" : ""}" data-action="toggle-micro" data-id="${item.id}">${micro ? "已加微课" : "加微课"}</button>${item.status === "on" ? `<button class="btn-text danger" data-action="off-collection" data-id="${item.id}">下架</button>` : `<button class="btn-text" data-action="republish-collection" data-id="${item.id}">重新上架</button>`}</div></td></tr>`; }).join("");
  return `${pageHead("视频管理", "合集管理", "所有上架合集的内容、数据和产品曝光管理。", `<button class="btn" data-action="export-collections">↓ 导出列表</button>`)}<div class="metric-grid">${metricCard("合集总数", collections.length, "本周新增 3 个", "▤")}${metricCard("已上架", onShelf, `占比 ${Math.round(onShelf / collections.length * 100)}%`, "✓")}${metricCard("含付费内容", paid, "收入贡献 82%", "¥")}${metricCard("微课 Tab 中", micro, "资源位使用率 80%", "◈")}</div>${filter}<div class="card table-card"><div class="table-head"><div><span class="table-title">合集列表</span><span class="table-caption">共 ${filtered.length} 个结果</span></div><div class="table-actions"><span class="sortable-hint">默认按更新时间倒序</span></div></div><div class="table-wrap">${filtered.length ? `<table><thead><tr><th>合集 ID</th><th>合集信息</th><th>作者</th><th>来源</th><th>付费</th><th>剧集数</th><th>播放量</th><th>完播率</th><th>累计收入</th><th>状态</th><th>更新时间</th><th class="action-col">操作</th></tr></thead><tbody>${rows}</tbody></table>` : emptyState("没有找到符合条件的合集", "试试清空筛选或换一个关键词")}</div></div>`;
}

const aigcAnchorDate = new Date("2026-12-04T23:59:59");
const aigcResultTag = (result) => `<span class="aigc-result aigc-result-${result === "通过" ? "pass" : result === "驳回" ? "reject" : "pending"}">${escapeHtml(result)}</span>`;
const aigcProjectWorkbenchIds = { "AIGC-P-001": "899", "AIGC-P-002": "900", "AIGC-P-003": "901", "AIGC-P-004": "902" };
const aigcProjectUrl = (projectId) => `https://product-demo.abctime.com/web/clawstudio-web/index.html#/projects/${encodeURIComponent(aigcProjectWorkbenchIds[projectId] || projectId)}`;
const aigcDateInPeriod = (date, period) => {
  if (!period || period === "all") return true;
  const days = Number(period);
  const submitted = new Date(`${date}T23:59:59`);
  return (aigcAnchorDate - submitted) / 86400000 < days;
};
const aigcPeriodLabel = (period) => period === "all" ? "全部时间" : `近 ${period || "30"} 天`;
function aigcFilteredRows(period, keyword, result, selectedLines) {
  const normalized = String(keyword || "").trim().toLowerCase();
  return aigcVideoRows.filter((row) => aigcDateInPeriod(row.submittedAt, period) && (!result || row.reviewResult === result) && (!selectedLines?.length || selectedLines.includes(row.pipelineId)) && (!normalized || [row.videoId, row.title, row.projectId, row.projectName, row.pipelineId, row.pipelineName, row.taskId, row.owner, row.creatorId, row.creatorName].some((value) => value.toLowerCase().includes(normalized))));
}
function aigcGroupRows(rows, dimension) {
  const groups = new Map();
  rows.forEach((row) => {
    const key = dimension === "blogger" ? row.creatorId : row.projectId;
    if (!groups.has(key)) groups.set(key, { key, name: dimension === "blogger" ? row.creatorName : row.projectName, id: dimension === "blogger" ? row.creatorId : row.projectId, owner: dimension === "blogger" ? row.owner : row.pipelineOwner, pipelines: new Set(), rows: [] });
    const group = groups.get(key);
    group.rows.push(row);
    group.pipelines.add(row.pipelineName);
  });
  return [...groups.values()].map((group) => {
    const submitted = group.rows.length;
    const reviewed = group.rows.filter((row) => row.reviewResult !== "待审核").length;
    const approved = group.rows.filter((row) => row.reviewResult === "通过").length;
    const rejected = group.rows.filter((row) => row.reviewResult === "驳回").length;
    return { ...group, submitted, reviewed, approved, rejected, pending: submitted - reviewed, passRate: reviewed ? approved / reviewed * 100 : 0, completionRate: submitted ? reviewed / submitted * 100 : 0 };
  });
}
function aigcWorkListRows(rows) {
  return rows.map((row) => `<tr><td><button class="aigc-work-link" data-action="play-aigc-video" data-video-id="${escapeHtml(row.videoId)}"><strong>${escapeHtml(row.title)}</strong></button><span class="table-subtext">${escapeHtml(row.videoId)}</span></td><td><strong>${escapeHtml(row.projectName)}</strong><span class="table-subtext">项目 ID ${escapeHtml(row.projectId)}</span><span class="table-subtext">任务 ID ${escapeHtml(row.taskId)}</span></td><td>${escapeHtml(row.owner)}</td><td><strong>${escapeHtml(row.creatorName)}</strong><span class="table-subtext">${escapeHtml(row.creatorId)}</span></td><td>${aigcResultTag(row.reviewResult)}</td><td class="muted">${escapeHtml(row.rejectionReason)}</td><td class="muted">${escapeHtml(row.submittedAt)}</td><td class="action-col"><button class="btn-text" data-action="view-aigc-video" data-video-id="${escapeHtml(row.videoId)}">查看详情</button></td></tr>`).join("");
}
function aigcSelectedLines() {
  const selected = state.filters.aigcLines;
  return selected?.length ? selected : aigcLineOptions.map((line) => line.id);
}
function aigcTrendData(period, selectedLines) {
  const pointCount = period === "7" ? 7 : 30;
  const endDate = new Date(aigcAnchorDate);
  return aigcLineOptions.filter((line) => selectedLines.includes(line.id)).map((line) => ({ ...line, points: Array.from({ length: pointCount }, (_, index) => {
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - (pointCount - 1 - index));
    const wave = Math.sin((index + line.offset) / 2.6) * 1.4 + Math.cos((index + line.offset) / 5.2) * .8;
    const approved = Math.max(0, Math.round(line.base + wave + index * .06));
    const rate = Math.max(0, Math.min(100, Math.round((line.rate + wave * 2.2 + index * .12) * 10) / 10));
    return { label: `${date.getMonth() + 1}/${String(date.getDate()).padStart(2, "0")}`, approved, rate };
  }) }));
}
function renderAigcTrendChart(metric, title, period, selectedLines) {
  const series = aigcTrendData(period, selectedLines);
  const pointCount = series[0]?.points.length || 1;
  const maxValue = metric === "approved" ? Math.max(10, ...series.flatMap((item) => item.points.map((point) => point.approved))) : 100;
  const points = (values) => values.map((value, index) => `${(index / Math.max(pointCount - 1, 1) * 100).toFixed(2)},${(92 - value / maxValue * 76).toFixed(2)}`).join(" ");
  const svgLines = series.map((item) => `<polyline points="${points(item.points.map((point) => point[metric]))}" fill="none" stroke="${item.color}" stroke-width="1.7" vector-effect="non-scaling-stroke"></polyline>`).join("");
  const labels = series[0]?.points || [];
  const labelIndexes = [...new Set([0, Math.floor((labels.length - 1) / 2), labels.length - 1])];
  const chartLabels = labelIndexes.map((index) => `<span>${labels[index]?.label || ""}</span>`).join("");
  const legends = aigcLineOptions.map((line) => `<button type="button" class="aigc-legend-item ${selectedLines.includes(line.id) ? "is-selected" : "is-muted"}" data-action="toggle-aigc-line" data-line-id="${line.id}" aria-pressed="${selectedLines.includes(line.id)}"><i style="background:${line.color}"></i>${escapeHtml(line.name)}</button>`).join("");
  return `<div class="card aigc-chart-card"><div class="table-head"><div><span class="table-title">${title}</span><span class="table-caption">每日节点 · ${metric === "approved" ? "数量" : "百分比"}</span></div></div><div class="aigc-chart-wrap"><div class="aigc-y-axis"><span>${metric === "approved" ? maxValue : "100%"}</span><span>${metric === "approved" ? Math.round(maxValue / 2) : "50%"}</span><span>0${metric === "approved" ? "" : "%"}</span></div><svg class="aigc-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="0" y1="16" x2="100" y2="16" class="aigc-grid-line"></line><line x1="0" y1="54" x2="100" y2="54" class="aigc-grid-line"></line><line x1="0" y1="92" x2="100" y2="92" class="aigc-grid-line"></line>${svgLines}</svg></div><div class="chart-labels aigc-chart-labels">${chartLabels}</div><div class="aigc-legend">${legends}</div></div>`;
}
function renderAigcLineMultiSelect(selectedLines) {
  const allSelected = selectedLines.length === aigcLineOptions.length;
  const label = allSelected ? "全部产线" : `${selectedLines.length} 条产线已选`;
  const options = aigcLineOptions.map((line) => `<label><input type="checkbox" data-aigc-line-filter="${line.id}" ${selectedLines.includes(line.id) ? "checked" : ""}><i style="background:${line.color}"></i><span>${escapeHtml(line.name)}</span></label>`).join("");
  return `<div class="aigc-multi-select"><button type="button" class="field aigc-multi-trigger" data-action="toggle-aigc-line-menu"><span>${label}</span><b>⌄</b></button>${state.aigcLineMenuOpen ? `<div class="aigc-multi-menu"><strong>选择产线（可多选）</strong>${options}</div>` : ""}</div>`;
}
function renderAigcAnalysis() {
  const view = state.filters.aigcView || "pipeline";
  const period = state.filters.aigcPeriod || "30";
  const selectedLines = aigcSelectedLines();
  const rows = aigcFilteredRows(period, state.filters.aigcKeyword, state.filters.aigcResult, selectedLines);
  const submitted = rows.length;
  const reviewed = rows.filter((row) => row.reviewResult !== "待审核").length;
  const approved = rows.filter((row) => row.reviewResult === "通过").length;
  const rejected = rows.filter((row) => row.reviewResult === "驳回").length;
  const passRate = reviewed ? (approved / reviewed * 100).toFixed(1) : "0.0";
  const completionRate = submitted ? (reviewed / submitted * 100).toFixed(1) : "0.0";
  const reasonCounts = rows.filter((row) => row.reviewResult === "驳回").reduce((counts, row) => { counts[row.rejectionReason] = (counts[row.rejectionReason] || 0) + 1; return counts; }, {});
  const topReason = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])[0];
  const tabs = [{ key: "pipeline", label: "产线" }, { key: "blogger", label: "博主" }, { key: "work", label: "作品" }].map((tab) => `<button class="observe-tab ${view === tab.key ? "active" : ""}" data-action="set-aigc-view" data-view="${tab.key}">${tab.label}</button>`).join("");
  const pipelineRows = aigcGroupRows(rows, "pipeline").map((group) => `<tr><td><strong>${escapeHtml(group.name)}</strong><span class="table-subtext"><a class="link-id" href="${aigcProjectUrl(group.id)}" target="_blank" rel="noopener">${escapeHtml(group.id)}</a></span></td><td>${escapeHtml(group.owner)}</td><td class="mono">${group.submitted}</td><td class="mono">${group.reviewed}</td><td class="mono strong">${group.approved}</td><td class="mono">${group.rejected}</td><td class="mono">${group.pending}</td><td class="mono ${group.passRate < 70 ? "metric-alert-red" : "metric-alert-green"}">${group.passRate.toFixed(1)}%</td><td class="mono">${group.completionRate.toFixed(1)}%</td><td class="action-col"><button class="btn-text" data-action="view-aigc-group" data-group-type="pipeline" data-group-id="${escapeHtml(group.id)}">查看作品清单</button></td></tr>`).join("");
  const bloggerRows = aigcGroupRows(rows, "blogger").map((group) => `<tr><td>${escapeHtml(group.id)}</td><td><button class="creator-link" data-action="view-aigc-group" data-group-type="blogger" data-group-id="${escapeHtml(group.id)}">${escapeHtml(group.name)}</button></td><td>${escapeHtml([...group.pipelines].join("、"))}</td><td class="mono">${group.submitted}</td><td class="mono">${group.reviewed}</td><td class="mono strong">${group.approved}</td><td class="mono">${group.rejected}</td><td class="mono">${group.pending}</td><td class="mono ${group.passRate < 70 ? "metric-alert-red" : "metric-alert-green"}">${group.passRate.toFixed(1)}%</td><td class="mono">${group.completionRate.toFixed(1)}%</td><td class="action-col"><button class="btn-text" data-action="view-aigc-group" data-group-type="blogger" data-group-id="${escapeHtml(group.id)}">查看作品清单</button></td></tr>`).join("");
  const workRows = aigcWorkListRows(rows);
  const table = view === "pipeline" ? `<table class="aigc-table"><thead><tr><th>项目</th><th>产线负责人</th><th>产出量</th><th>已审量</th><th>通过量</th><th>驳回量</th><th>待审量</th><th>通过率</th><th>审完率</th><th class="action-col">操作</th></tr></thead><tbody>${pipelineRows || `<tr><td colspan="10">${emptyState("暂无产线数据", "调整时间或筛选条件试试")}</td></tr>`}</tbody></table>` : view === "blogger" ? `<table class="aigc-table"><thead><tr><th>博主 ID</th><th>博主</th><th>关联产线</th><th>提交审核数量</th><th>已审核数量</th><th>审核通过数量</th><th>审核驳回数量</th><th>待审核数量</th><th>整体审核通过率</th><th>审核完成率</th><th class="action-col">操作</th></tr></thead><tbody>${bloggerRows || `<tr><td colspan="11">${emptyState("暂无博主数据", "调整时间或筛选条件试试")}</td></tr>`}</tbody></table>` : `<table class="aigc-table"><thead><tr><th>作品</th><th>项目</th><th>责任人</th><th>博主</th><th>审核结果</th><th>驳回理由</th><th>提交日期</th><th class="action-col">操作</th></tr></thead><tbody>${workRows || `<tr><td colspan="8">${emptyState("暂无作品数据", "调整时间或筛选条件试试")}</td></tr>`}</tbody></table>`;
  return `${pageHead("AIGC量产管理", "数据分析", "从产线、博主和作品多个维度分析审核通过率，定位问题并辅助调整后续生产方向。", `<button class="btn btn-primary" data-action="export-aigc-analysis">↓ 导出明细</button>`)}<div class="metric-grid"><div class="metric-card"><div class="metric-label">提交审核数量</div><div class="metric-value">${formatNumber(submitted)}</div><div class="metric-trend">当前时间范围</div><div class="metric-icon">▤</div></div><div class="metric-card"><div class="metric-label">整体通过率</div><div class="metric-value">${passRate}<small>%</small></div><div class="metric-trend ${Number(passRate) < 70 ? "metric-alert-red" : ""}">已审核作品口径</div><div class="metric-icon">✓</div></div><div class="metric-card"><div class="metric-label">审核完成率</div><div class="metric-value">${completionRate}<small>%</small></div><div class="metric-trend">已审核 / 提交</div><div class="metric-icon">◷</div></div><div class="metric-card"><div class="metric-label">主要驳回理由</div><div class="metric-value aigc-reason-value">${escapeHtml(topReason ? topReason[0] : "暂无")}</div><div class="metric-trend">${topReason ? `${topReason[1]} 个作品` : "当前无驳回"}</div><div class="metric-icon">!</div></div></div><div class="card filter-card"><div class="filter-row"><span class="filter-label">审核分析</span><select class="field select-field" data-filter="aigcPeriod"><option value="7" ${period === "7" ? "selected" : ""}>近 7 天</option><option value="30" ${period === "30" ? "selected" : ""}>近 30 天</option><option value="90" ${period === "90" ? "selected" : ""}>近 90 天</option><option value="all" ${period === "all" ? "selected" : ""}>全部时间</option></select>${renderAigcLineMultiSelect(selectedLines)}<select class="field select-field" data-filter="aigcResult"><option value="">全部审核结果</option><option value="通过" ${state.filters.aigcResult === "通过" ? "selected" : ""}>通过</option><option value="驳回" ${state.filters.aigcResult === "驳回" ? "selected" : ""}>驳回</option><option value="待审核" ${state.filters.aigcResult === "待审核" ? "selected" : ""}>待审核</option></select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div><div class="aigc-chart-grid">${renderAigcTrendChart("approved", "每日审核通过数量", period, selectedLines)}${renderAigcTrendChart("rate", "每日审核通过率", period, selectedLines)}</div><div class="card aigc-analysis-card"><div class="table-head observation-head"><div><span class="table-title">审核通过率分析</span><span class="table-caption">按不同维度定位审核瓶颈，点击分组可下钻至作品清单</span></div><div class="observe-tabs">${tabs}</div></div><div class="aigc-analysis-note"><span>数据范围：${period === "all" ? "全部时间" : `近 ${period} 天`}</span><span>通过率 = 审核通过数量 / 已审核数量</span><span>完成率 = 已审核数量 / 提交审核数量</span></div><div class="table-wrap">${table}</div></div>`;
}
function renderAigcVideos() {
  const keyword = (state.filters.aigcVideoKeyword || "").trim().toLowerCase();
  const result = state.filters.aigcVideoResult || "";
  const rows = aigcVideoRows.filter((row) => (!result || row.reviewResult === result) && (!keyword || [row.videoId, row.title, row.projectName, row.pipelineName, row.taskId, row.owner, row.creatorName].some((value) => value.toLowerCase().includes(keyword))));
  return `${pageHead("AIGC量产管理", "视频管理", "查看量产视频的归属项目、责任人和审核结果，支持进入作品详情。", `<a class="btn" href="#/aigc-analysis">去数据分析</a>`)}<div class="metric-grid"><div class="metric-card"><div class="metric-label">视频总数</div><div class="metric-value">${aigcVideoRows.length}</div><div class="metric-trend">当前 Mock 数据</div><div class="metric-icon">▤</div></div><div class="metric-card"><div class="metric-label">已通过</div><div class="metric-value">${aigcVideoRows.filter((row) => row.reviewResult === "通过").length}</div><div class="metric-trend">可进入后续生产</div><div class="metric-icon">✓</div></div><div class="metric-card"><div class="metric-label">待审核</div><div class="metric-value">${aigcVideoRows.filter((row) => row.reviewResult === "待审核").length}</div><div class="metric-trend">需要审核队列处理</div><div class="metric-icon">◷</div></div><div class="metric-card"><div class="metric-label">已驳回</div><div class="metric-value">${aigcVideoRows.filter((row) => row.reviewResult === "驳回").length}</div><div class="metric-trend metric-alert-red">重点关注驳回理由</div><div class="metric-icon">!</div></div></div><div class="card filter-card"><div class="filter-row"><span class="filter-label">视频筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="aigcVideoKeyword" value="${escapeHtml(state.filters.aigcVideoKeyword || "")}" placeholder="搜索视频 / 项目 / 责任人" /></div><select class="field select-field" data-filter="aigcVideoResult"><option value="">全部审核结果</option><option value="通过" ${result === "通过" ? "selected" : ""}>通过</option><option value="驳回" ${result === "驳回" ? "selected" : ""}>驳回</option><option value="待审核" ${result === "待审核" ? "selected" : ""}>待审核</option></select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div><div class="card table-card"><div class="table-head"><div><span class="table-title">AIGC 视频列表</span><span class="table-caption">共 ${rows.length} 条</span></div></div><div class="table-wrap"><table class="aigc-table"><thead><tr><th>作品</th><th>项目</th><th>责任人</th><th>博主</th><th>审核结果</th><th>驳回理由</th><th>提交日期</th><th class="action-col">操作</th></tr></thead><tbody>${aigcWorkListRows(rows) || `<tr><td colspan="8">${emptyState("暂无视频", "换一个关键词或清空筛选试试")}</td></tr>`}</tbody></table></div></div>`;
}

function microCategoryOptions(selected = "", includeAll = false) {
  const rows = microCategoryRows.filter((row) => row.enabled || row.name === selected).sort((a, b) => a.order - b.order);
  return `${includeAll ? '<option value="">全部分类 Tab</option>' : ''}${rows.map((row) => `<option value="${escapeHtml(row.name)}" ${row.name === selected ? "selected" : ""}>${escapeHtml(row.name)}</option>`).join("")}`;
}

function normalizeMicroOrders() {
  microCourseItems.filter((item) => item.status === "on").sort((a, b) => a.order - b.order).forEach((item, index) => { item.order = index + 1; });
}

function microItemCategories(item) {
  return [...new Set((item.categories?.length ? item.categories : ["热门"]).map((value) => String(value || "").trim()).filter(Boolean))];
}

function microItemKnowledgeSystems(item) {
  return [...new Set((item.knowledgeSystems?.length ? item.knowledgeSystems : item.legacyKnowledgeSystems?.length ? item.legacyKnowledgeSystems : [item.category]).map((value) => String(value || "").trim()).filter(Boolean))];
}

function defaultMicroCategories(knowledgeSystems = []) {
  return [...new Set(["热门", ...knowledgeSystems.filter((name) => microCategoryRows.some((row) => row.name === name))])];
}

function microItemCustomTags(item) {
  return [...new Set((item.customTags?.length ? item.customTags : [item.badge]).map((value) => String(value || "").trim()).filter(Boolean))];
}

function microPlacementMap(item) {
  const categories = microItemCategories(item);
  const legacy = item.gradePlacements || {};
  const map = item.categoryGradePlacements || {};
  categories.forEach((category) => {
    if (!map[category] || !Object.keys(map[category]).length) map[category] = { ...legacy };
  });
  item.categoryGradePlacements = map;
  return map;
}

function microPlacement(item, category, grade) {
  return Number(microPlacementMap(item)[category]?.[grade] || 0);
}

function microPlacementSummary(item) {
  const groups = Object.entries(microPlacementMap(item)).flatMap(([category, placements]) => {
    const values = Object.entries(placements || {}).sort((a, b) => a[1] - b[1]);
    return values.length ? `${category}：${values.map(([grade, order]) => `${grade}第${order}位`).join("、")}` : "";
  }).filter(Boolean);
  return groups.length ? groups.join("；") : "未配置知识体系×年级";
}

function microMultiValueHtml(values, className = "") {
  return values.length ? `<div class="micro-multi-values ${className}">${values.map((value) => `<span>${escapeHtml(value)}</span>`).join("")}</div>` : `<span class="muted">未配置</span>`;
}

function microItemPosition(item) { return item.positionType || (item.order === 1 ? "hero" : "card"); }
function microItemBadge(item) { return item.badge || (item.category === "科学启蒙" ? "VIP" : item.status === "on" ? "精选" : "待上架"); }
function microKnowledgeSystemOptions(selected = "") {
  return `<option value="">请选择知识体系</option>${knowledgeGraphTaxonomy.map((item) => `<option value="${escapeHtml(item.name)}" ${item.name === selected ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}`;
}
function microKnowledgeSystemForCollection(collection) {
  const title = String(collection?.title || "").toLowerCase();
  if (title.includes("英语")) return "英语表达";
  if (title.includes("写作") || title.includes("ai")) return "AI科技";
  if (title.includes("音乐")) return "艺术美育";
  if (title.includes("故事") || title.includes("绘本")) return "人文故事";
  if (title.includes("情绪") || title.includes("心理")) return "成长素养";
  if (title.includes("数学") || title.includes("逻辑")) return "数理逻辑";
  if (title.includes("语文") || title.includes("阅读")) return "语文阅读";
  return "科学启蒙";
}
function microGradeCheckboxes(selectedGrades = ["通用"]) {
  const selected = selectedGrades.includes("通用") ? MICRO_GRADES : selectedGrades;
  return ["通用", ...MICRO_GRADES].map((grade) => `<label class="micro-category-grade-option"><input type="checkbox" name="gradeScope" value="${escapeHtml(grade)}" ${selected.includes(grade) ? "checked" : ""} /><span>${escapeHtml(grade)}</span></label>`).join("");
}

function renderMicroCourse() {
  const view = state.filters.microView || "resources";
  const active = microCourseItems.filter((item) => item.status === "on");
  const exposure = active.reduce((sum, item) => sum + item.exposure, 0);
  const clicks = active.reduce((sum, item) => sum + item.clicks, 0);
  const clickRate = exposure ? (clicks / exposure * 100).toFixed(1) : "0.0";
  const tabs = `<div class="micro-config-tabs"><button class="micro-config-tab ${view === "resources" ? "is-active" : ""}" data-action="set-micro-view" data-view="resources">内容管理</button><button class="micro-config-tab ${view === "categories" ? "is-active" : ""}" data-action="set-micro-view" data-view="categories">分类tab配置</button><button class="micro-config-tab ${view === "automation" ? "is-active" : ""}" data-action="set-micro-view" data-view="automation">自动化规则（feature）</button></div>`;
  const body = view === "categories" ? renderMicroCategories() : view === "automation" ? renderMicroAutomation() : renderMicroResources();
  const headAction = view === "resources" ? `<button class="btn" data-action="open-add-micro">＋ 单个新增</button><button class="btn btn-primary" data-action="open-micro-import">↑ 导入批量管理</button>` : view === "automation" ? `<button class="btn btn-primary" data-action="open-micro-automation">＋ 新建规则</button>` : "";
  return `${pageHead("产品运营", "微课 Tab 运营", "从后台配置资源位、动态分类和自动化规则；本 Demo 仅展示运营后台，不包含 C 端预览。", headAction)}${tabs}${body}`;
}

function renderMicroResources() {
  const keyword = (state.filters.microKeyword || "").toLowerCase();
  const author = (state.filters.microAuthor || "").toLowerCase();
  const grade = state.filters.microGrade || "";
  const category = state.filters.microCategory || "";
  const showGradeSort = Boolean(category && grade);
  const filtered = microCourseItems.filter((item) => {
    const collection = collectionById(item.collectionId);
    const placement = category && grade ? microPlacement(item, category, grade) : 0;
    return item.status === "on" && (!keyword || [item.collectionId, collection?.title || ""].some((v) => v.toLowerCase().includes(keyword))) && (!author || (collection?.author || "").toLowerCase().includes(author)) && (!category || microItemCategories(item).includes(category)) && (!grade || (category ? placement > 0 : Object.values(microPlacementMap(item)).some((placements) => Number(placements?.[grade]) > 0)));
  }).sort((a, b) => showGradeSort ? microPlacement(a, category, grade) - microPlacement(b, category, grade) : a.order - b.order);
  const active = microCourseItems.filter((item) => item.status === "on");
  const exposure = active.reduce((sum, item) => sum + item.exposure, 0);
  const clicks = active.reduce((sum, item) => sum + item.clicks, 0);
  const clickRate = exposure ? (clicks / exposure * 100).toFixed(1) : "0.0";
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">资源位筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="microKeyword" value="${escapeHtml(state.filters.microKeyword || "")}" placeholder="搜索合集 ID / 标题" /></div><input class="field" data-filter="microAuthor" value="${escapeHtml(state.filters.microAuthor || "")}" placeholder="归属作者" style="width:130px" /><select class="field select-field" data-filter="microCategory">${microCategoryOptions(state.filters.microCategory || "", true)}</select><select class="field select-field" data-filter="microGrade"><option value="">全部年级</option>${MICRO_GRADES.map((x) => `<option value="${x}" ${grade === x ? "selected" : ""}>${x}</option>`).join("")}</select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div>`;
  const rows = filtered.map((item) => { const collection = collectionById(item.collectionId); const knowledgeSystems = microItemKnowledgeSystems(item); const categories = microItemCategories(item); const customTags = microItemCustomTags(item); const grades = [...new Set(Object.values(microPlacementMap(item)).flatMap((placements) => Object.keys(placements || {})))]; const placement = showGradeSort ? microPlacement(item, category, grade) : 0; const dragAttrs = showGradeSort ? `draggable="true" data-micro-drag-row data-id="${escapeHtml(item.collectionId)}" data-category="${escapeHtml(category)}" data-grade="${escapeHtml(grade)}"` : ""; const sortCell = showGradeSort ? `<span class="micro-drag-handle" title="拖动调整排序" aria-label="拖动调整排序">⠿</span><span class="micro-sort-number">${placement}</span>` : ""; return `<tr ${dragAttrs}><td><div class="title-cell ${showGradeSort ? "micro-sort-title" : ""}">${sortCell}<div class="cover ${collection.coverClass}">${escapeHtml(collection.cover)}</div><div><strong>${escapeHtml(collection.title)}</strong><span>${escapeHtml(collection.id)} · ${escapeHtml(collection.author)} · ${escapeHtml(collection.authorId)}</span></div></div></td><td><div class="micro-grade-placement"><strong>使用年级：${escapeHtml(grades.join("、") || "未配置")}</strong></div></td><td>${microMultiValueHtml(customTags, "micro-custom-tag-values")}</td><td>${microMultiValueHtml(knowledgeSystems, "micro-category-values")}</td><td><div class="micro-resource-config-cell">${microMultiValueHtml(categories, "micro-category-values")}<button class="btn-text" data-action="edit-micro-resource" data-id="${item.collectionId}">编辑分类/标签</button></div></td><td class="mono">${item.effective}</td><td class="mono">${formatNumber(item.exposure)}</td><td class="mono">${formatNumber(item.clicks)} <span class="muted">(${item.exposure ? (item.clicks / item.exposure * 100).toFixed(1) : "0.0"}%)</span></td><td>${statusTag(item.status, "在架")}</td><td class="action-col"><div class="row-actions"><button class="btn-text" data-action="view-collection" data-id="${item.collectionId}">查看详情</button><button class="btn-text danger" data-action="remove-micro" data-id="${item.collectionId}">移出微课</button></div></td></tr>`; }).join("");
  const sortHint = showGradeSort ? `已选「${category} · ${grade}」，拖动资源行可调整排序` : "选定分类 Tab + 年级后，可拖动资源行调整排序";
  return `<div class="micro-grid"><div class="card insight-card"><div class="insight-head"><div><div class="insight-title">近 7 日曝光趋势</div><div class="insight-sub">单位：千次</div></div><span class="status-tag status-on">持续增长</span></div><div class="bars">${[44, 55, 49, 70, 64, 88, 77].map((v, i) => `<div class="bar-col"><div class="bar" style="height:${v}%"></div><small>${["10/22", "10/23", "10/24", "10/25", "10/26", "10/27", "今天"][i]}</small></div>`).join("")}</div><div class="legend-row"><span><i class="legend-dot"></i>微课 Tab 曝光</span><span><i class="legend-dot cyan"></i>点击率 ${clickRate}%</span></div></div><div class="card pulse-card"><div class="insight-title">资源位健康度</div><div class="insight-sub">基于近 7 日点击与收入</div><div class="pulse-number">良好</div><div class="pulse-progress"><span style="width:84%; background:linear-gradient(90deg,#28b5a7,#73d7bd)"></span></div><div class="pulse-foot"><span>点击率目标 12%</span><strong style="color:var(--green)">当前 ${clickRate}%</strong></div><div class="quick-list"><div class="quick-item"><div class="quick-rank">01</div><div><strong>小小发明家</strong><span>轮换 8 秒 · 科学启蒙</span></div><div class="quick-value">6.9%</div></div><div class="quick-item"><div class="quick-rank">02</div><div><strong>情绪小课</strong><span>轮换 10 秒 · 成长心理</span></div><div class="quick-value">6.4%</div></div></div></div></div>${filter}<div class="card table-card"><div class="table-head"><div><span class="table-title">已上架资源位</span><span class="table-caption">共 ${filtered.length} 条；当前列表内容均已上架</span></div><span class="sortable-hint">${sortHint}</span></div><div class="table-wrap">${filtered.length ? `<table><thead><tr><th>合集信息</th><th>使用年级</th><th>自定义标签</th><th>知识体系</th><th>分类tab投放</th><th>生效时间</th><th>曝光</th><th>点击</th><th>状态</th><th class="action-col">操作</th></tr></thead><tbody>${rows}</tbody></table>` : emptyState("暂无符合条件的已上架资源位", "可通过 Excel 批量覆盖导入全量数据")}</div></div>`;
}

function renderMicroCategories() {
  const keyword = (state.filters.microCategoryKeyword || "").toLowerCase();
  const rows = [...microCategoryRows].filter((row) => !keyword || row.name.toLowerCase().includes(keyword)).sort((a, b) => a.order - b.order);
  const body = rows.map((row) => {
    const count = microCourseItems.filter((item) => item.status === "on" && microItemCategories(item).includes(row.name)).length;
    const protectedCategory = row.id === "MICRO-CAT-001";
    const actions = `<button class="btn-text" data-action="edit-micro-category" data-id="${row.id}">编辑</button>${protectedCategory ? "" : `<button class="btn-text" data-action="toggle-micro-category" data-id="${row.id}">${row.enabled ? "停用" : "启用"}</button>`}<button class="btn-text" data-action="move-micro-category" data-id="${row.id}" data-direction="up">上移</button><button class="btn-text" data-action="move-micro-category" data-id="${row.id}" data-direction="down">下移</button>${protectedCategory ? "" : `<button class="btn-text danger" data-action="delete-micro-category" data-id="${row.id}">删除</button>`}`;
    const titleImage = row.titleImage ? `<div class="micro-title-image"><div class="micro-title-image-preview">${escapeHtml(row.titleImage.slice(0, 2))}</div><span>${escapeHtml(row.titleImage)}</span></div>` : `<span class="muted">未配置</span>`;
    return `<tr><td class="mono">${row.order}</td><td><strong>${escapeHtml(row.name)}</strong></td><td class="mono">${escapeHtml(row.id)}</td><td>${microMultiValueHtml(row.gradeScopes || ["通用"], "micro-category-values")}</td><td>${statusTag(row.enabled ? "on" : "off", row.enabled ? "启用" : "停用")}</td><td>${titleImage}</td><td class="action-col"><div class="row-actions">${actions}</div></td></tr>`;
  }).join("");
  return `<div class="card filter-card"><div class="filter-row"><span class="filter-label">分类 Tab 筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="microCategoryKeyword" value="${escapeHtml(state.filters.microCategoryKeyword || "")}" placeholder="搜索分类 Tab 名称" /></div><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div><div class="card table-card micro-category-list"><div class="table-head"><div><span class="table-title">分类 Tab 列表</span><span class="table-caption">共 ${rows.length} 个分类 Tab</span></div><button class="btn btn-primary btn-small" data-action="open-micro-category">＋ 新建分类 Tab</button></div><div class="table-wrap"><table><thead><tr><th>排序</th><th>分类 Tab 名称</th><th>分类 ID</th><th>应用年级</th><th>状态</th><th>标题图</th><th class="action-col">操作</th></tr></thead><tbody>${body || `<tr><td colspan="7">${emptyState("暂无分类 Tab", "新建一个分类 Tab 试试")}</td></tr>`}</tbody></table></div></div>`;
}

function renderMicroAutomation() {
  const rows = microAutomationRules.map((row) => `<div class="micro-rule-card"><div class="micro-rule-main"><div class="micro-rule-title"><span class="micro-rule-icon">⚙</span><div><strong>${escapeHtml(row.name)}</strong><span>${escapeHtml(row.id)} · 更新于 ${escapeHtml(row.updatedAt)}</span></div></div><span class="micro-switch ${row.enabled ? "is-on" : ""}" data-action="toggle-micro-automation" data-id="${row.id}"><i></i>${row.enabled ? "启用" : "停用"}</span></div><div class="micro-rule-grid"><div><span>触发条件</span><strong>${escapeHtml(row.conditions.status)} · ${escapeHtml(row.conditions.paidType)} · ${escapeHtml(row.conditions.category)} · 完播率 ≥ ${row.conditions.minCompletion}%</strong></div><div><span>资源位上限</span><strong>前 ${row.limit} 个</strong></div><div><span>排序方式</span><strong>${escapeHtml(row.sortBy)} ${row.sortDirection === "desc" ? "↓" : "↑"}</strong></div><div><span>最近执行</span><strong>${escapeHtml(row.lastRunAt || "尚未执行")}</strong></div></div><div class="micro-rule-actions"><button class="btn btn-small btn-primary" data-action="execute-micro-automation" data-id="${row.id}" ${row.enabled ? "" : "disabled"}>立即执行</button><button class="btn btn-small" data-action="edit-micro-automation" data-id="${row.id}">编辑</button><button class="btn-text" data-action="toggle-micro-automation" data-id="${row.id}">${row.enabled ? "停用规则" : "启用规则"}</button></div></div>`).join("");
  return `<div class="card micro-config-note"><strong>自动化上架 / 排序</strong><span>按条件从合集池筛选内容，自动补充到微课资源位并重新编号；立即执行仅为 Demo Mock，不调用真实后端。</span></div><div class="micro-rule-list">${rows || emptyState("暂无自动化规则", "新建一条规则开始自动运营")}</div>`;
}

function knowledgeGraphRow(collectionId) {
  return knowledgeGraphRows.find((row) => row.collectionId === collectionId);
}

function knowledgeGraphCollection(collectionId) {
  return collectionById(collectionId) || knowledgeGraphMockCollections.find((item) => item.id === collectionId) || { id: collectionId, title: "未找到合集" };
}

function knowledgeGraphAutoTags(collection) {
  const title = collection.title.toLowerCase();
  if (collection.id === "COL-202610-044") return [{ level1: "人文故事", level2: "传统文化", level3: "成语典故" }, { level1: "人文故事", level2: "阅读理解", level3: "故事阅读" }, { level1: "成长素养", level2: "成长心理", level3: "自我认知" }, { level1: "英语表达", level2: "词汇积累", level3: "主题词汇" }, { level1: "艺术美育", level2: "视觉艺术", level3: "色彩认知" }];
  if (title.includes("情绪")) return [{ level1: "成长素养", level2: "成长心理", level3: "情绪管理" }];
  if (title.includes("绘本") || title.includes("故事")) return [{ level1: "人文故事", level2: "阅读理解", level3: "故事阅读" }, { level1: "人文故事", level2: "传统文化", level3: "文化认知" }];
  if (title.includes("英语")) return [{ level1: "英语表达", level2: "日常表达", level3: "口语启蒙" }];
  if (title.includes("写作") || title.includes("ai")) return [{ level1: "AI科技", level2: "创意表达", level3: "AI写作" }];
  if (title.includes("音乐")) return [{ level1: "艺术美育", level2: "音乐启蒙", level3: "节奏感知" }];
  return [{ level1: "科学启蒙", level2: "科学探究", level3: "实验观察" }, { level1: "科学启蒙", level2: "科学探究", level3: "动手实践" }];
}

function knowledgeGraphTagPath(tag) {
  return [tag.level1, tag.level2, tag.level3].filter(Boolean).join(" > ");
}

function knowledgeGraphTagsHtml(tags) {
  return tags.length ? `<div class="knowledge-graph-tags">${tags.map((tag) => `<span>${escapeHtml(knowledgeGraphTagPath(tag))}</span>`).join("")}</div>` : `<span class="muted">暂无知识点标签</span>`;
}

function renderKnowledgeGraph() {
  const titleKeyword = String(state.filters.knowledgeGraphTitleKeyword || "").trim().toLowerCase();
  const tagKeyword = String(state.filters.knowledgeGraphTagKeyword || "").trim().toLowerCase();
  const filtered = knowledgeGraphRows.filter((row) => {
    const collection = knowledgeGraphCollection(row.collectionId);
    const titleMatched = !titleKeyword || [collection.title, collection.id].some((value) => String(value).toLowerCase().includes(titleKeyword));
    const tagMatched = !tagKeyword || row.tags.some((tag) => knowledgeGraphTagPath(tag).toLowerCase().includes(tagKeyword));
    return titleMatched && tagMatched;
  });
  const rows = filtered.map((row) => {
    const collection = knowledgeGraphCollection(row.collectionId);
    return `<tr><td><div class="title-cell"><div class="cover cover-2">${escapeHtml(collection.title.slice(0, 1))}</div><div><strong>${escapeHtml(collection.title)}</strong><span>${escapeHtml(collection.author || "—")}</span></div></div></td><td class="mono">${escapeHtml(collection.id)}</td><td>${knowledgeGraphTagsHtml(row.tags)}</td><td class="action-col"><div class="row-actions action-stack"><button class="btn-text" data-action="edit-knowledge-graph-tags" data-collection-id="${escapeHtml(collection.id)}">编辑标签</button><button class="btn-text danger" data-action="remove-knowledge-graph" data-collection-id="${escapeHtml(collection.id)}">移出图谱</button></div></td></tr>`;
  }).join("");
  return `${pageHead("产品运营", "知识图谱运营", "配置知识图谱下展示的合集资源位和知识点标签路径。", `<button class="btn btn-primary" data-action="open-knowledge-graph-add">＋ 新增图谱合集</button>`)}<div class="card filter-card"><div class="filter-row"><span class="filter-label">图谱筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="knowledgeGraphTitleKeyword" value="${escapeHtml(state.filters.knowledgeGraphTitleKeyword || "")}" placeholder="搜索合集标题 / ID" /></div><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="knowledgeGraphTagKeyword" value="${escapeHtml(state.filters.knowledgeGraphTagKeyword || "")}" placeholder="搜索知识点名称" /></div><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div><div class="card table-card knowledge-graph-table-card"><div class="table-head"><div><span class="table-title">已配置图谱合集</span><span class="table-caption">共 ${filtered.length} 个结果</span></div><span class="sortable-hint">标签按完整路径展示，多个知识点分行显示</span></div><div class="table-wrap">${filtered.length ? `<table><thead><tr><th>合集标题</th><th>合集 ID</th><th>知识点标签路径</th><th class="action-col">操作</th></tr></thead><tbody>${rows}</tbody></table>` : emptyState("暂无匹配合集", "可搜索合集标题、ID或知识点名称")}</div></div>`;
}

function knowledgeGraphLevel1Options(selected = "") {
  return `<option value="">请选择一级标签</option>${knowledgeGraphTaxonomy.map((item) => `<option value="${escapeHtml(item.name)}" ${item.name === selected ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}`;
}

function knowledgeGraphLevel2Options(level1 = "", selected = "") {
  const parent = knowledgeGraphTaxonomy.find((item) => item.name === level1);
  return `<option value="">请选择二级标签</option>${(parent?.children || []).map((item) => `<option value="${escapeHtml(item.name)}" ${item.name === selected ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}`;
}

function knowledgeGraphLevel3Options(level1 = "", level2 = "", selected = "") {
  const parent = knowledgeGraphTaxonomy.find((item) => item.name === level1)?.children.find((item) => item.name === level2);
  return `<option value="">请选择三级标签</option>${(parent?.children || []).map((item) => `<option value="${escapeHtml(item)}" ${item === selected ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}`;
}

function knowledgeGraphTagRowHtml(tag = {}) {
  return `<div class="knowledge-tag-edit-row" data-knowledge-tag-row><select class="field" name="tagLevel1" data-knowledge-tag-level="1" required>${knowledgeGraphLevel1Options(tag.level1)}</select><span>›</span><select class="field" name="tagLevel2" data-knowledge-tag-level="2" required>${knowledgeGraphLevel2Options(tag.level1, tag.level2)}</select><span>›</span><select class="field" name="tagLevel3" data-knowledge-tag-level="3" required>${knowledgeGraphLevel3Options(tag.level1, tag.level2, tag.level3)}</select><button type="button" class="btn-text danger" data-action="remove-knowledge-graph-tag-row">移除</button></div>`;
}

function updateKnowledgeGraphCascadeRow(row) {
  if (!row) return;
  const level1 = row.querySelector('[data-knowledge-tag-level="1"]');
  const level2 = row.querySelector('[data-knowledge-tag-level="2"]');
  const level3 = row.querySelector('[data-knowledge-tag-level="3"]');
  if (!level1 || !level2 || !level3) return;
  if (document.activeElement === level1) {
    level2.innerHTML = knowledgeGraphLevel2Options(level1.value);
    level3.innerHTML = knowledgeGraphLevel3Options(level1.value, "");
  } else if (document.activeElement === level2) {
    level3.innerHTML = knowledgeGraphLevel3Options(level1.value, level2.value);
  }
}

function knowledgeGraphPreviewHtml(value) {
  const ids = [...new Set(String(value || "").split(/[、,，\s]+/).map((id) => id.trim()).filter(Boolean))];
  if (!ids.length) return `<div class="knowledge-graph-preview-empty">输入合集 ID 后，确认前会在这里回显自动打标结果。</div>`;
  return `<div class="knowledge-graph-preview-list">${ids.map((id) => { const collection = knowledgeGraphCollection(id); if (collection.title === "未找到合集") return `<div class="knowledge-graph-preview-row knowledge-graph-preview-card is-invalid"><strong>${escapeHtml(id)}</strong><span>未找到对应合集</span></div>`; const existing = knowledgeGraphRow(id); const tags = existing?.tags || knowledgeGraphAutoTags(collection); return `<div class="knowledge-graph-preview-row knowledge-graph-preview-card" data-knowledge-graph-preview-item data-collection-id="${escapeHtml(id)}"><div class="knowledge-graph-preview-card-head"><div><strong>${escapeHtml(collection.title)}</strong><span class="mono">${escapeHtml(collection.id)}</span></div>${existing ? `<b class="knowledge-graph-added">已加入图谱</b>` : `<span class="knowledge-graph-auto-label">自动打标结果</span>`}</div><div class="knowledge-graph-preview-tag-editor" data-knowledge-graph-preview-tags="${escapeHtml(id)}">${tags.map((tag) => knowledgeGraphTagRowHtml(tag)).join("")}</div><button type="button" class="btn btn-small knowledge-graph-preview-add" data-action="add-knowledge-graph-preview-tag-row" data-collection-id="${escapeHtml(id)}">＋ 添加知识点标签</button></div>`; }).join("")}</div>`;
}

function updateKnowledgeGraphPreview(value) {
  const node = $("[data-knowledge-graph-preview]");
  if (node) node.innerHTML = knowledgeGraphPreviewHtml(value);
}

function openKnowledgeGraphAddModal() {
  $("#modal-wrap").innerHTML = `<div class="modal knowledge-graph-add-modal"><div class="modal-head"><div><h2>新增图谱合集</h2><p>输入合集 ID 后，系统会自动回显合集和知识点标签。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="knowledge-graph-add"><div class="modal-body"><div class="form-field"><label>合集 ID<em>*</em></label><div class="knowledge-graph-id-entry"><input class="field" name="collectionIds" data-knowledge-graph-ids placeholder="例如：COL-202610-018, COL-202610-021" autocomplete="off" required /><button class="btn btn-small" type="button" data-action="fill-knowledge-graph-mock-ids">填充 10 个 Mock ID</button></div><span class="form-hint">支持输入多个合集 ID，使用逗号分隔。</span></div><div class="knowledge-graph-preview" data-knowledge-graph-preview>${knowledgeGraphPreviewHtml("")}</div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认加入图谱</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openKnowledgeGraphTagModal(collectionId) {
  const collection = knowledgeGraphCollection(collectionId);
  const row = knowledgeGraphRow(collectionId);
  if (!collection || !row) return;
  const tagRows = row.tags.map((tag) => knowledgeGraphTagRowHtml(tag)).join("");
  $("#modal-wrap").innerHTML = `<div class="modal knowledge-graph-edit-modal"><div class="modal-head"><div><h2>编辑知识点标签</h2><p>${escapeHtml(collection.title)} · ${escapeHtml(collection.id)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="knowledge-graph-edit" data-collection-id="${escapeHtml(collectionId)}"><div class="modal-body"><div class="public-info-note">一级、二级、三级标签均可调整；一个合集可配置多个知识点路径。</div><div class="knowledge-tag-edit-list" data-knowledge-tag-list>${tagRows}</div><button type="button" class="btn btn-small" data-action="add-knowledge-graph-tag-row">＋ 添加三级标签</button></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">保存标签</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function renderCreatorIncomeLegacy() {
  const author = (state.filters.incomeAuthor || "").toLowerCase();
  const incomeView = state.filters.incomeView || "authors";
  const rows = incomeRows.filter((row) => (!author || [row.author, row.authorId].some((value) => value.toLowerCase().includes(author))) && (!state.filters.incomePeriod || (state.filters.incomePeriod === "7" ? Number(row.date.slice(3)) >= 21 : true)));
  const filteredAccounts = creatorAccounts.filter((account) => !author || [account.author, account.authorId, account.enterprise].some((value) => value.toLowerCase().includes(author)));
  const completedRate = (key) => filteredAccounts.length ? Math.round(filteredAccounts.filter((account) => account[key] === "done").length / filteredAccounts.length * 100) : 0;
  const riskCount = filteredAccounts.filter((account) => account.risk !== "normal").length;
  const groupedMap = new Map();
  rows.forEach((row) => {
    const group = groupedMap.get(row.authorId) || { author: row.author, authorId: row.authorId, collections: new Set(), orders: 0, gross: 0, share: 0, refund: 0 };
    group.collections.add(row.collection);
    group.orders += row.orders;
    group.gross += row.gross;
    group.share += row.share;
    group.refund += row.refund;
    groupedMap.set(row.authorId, group);
  });
  const groups = [...groupedMap.values()];
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">收入筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="incomeAuthor" value="${escapeHtml(state.filters.incomeAuthor || "")}" placeholder="搜索创作者" /></div><select class="field select-field" data-filter="incomePeriod"><option value="">全部周期</option><option value="7" ${state.filters.incomePeriod === "7" ? "selected" : ""}>近 7 天</option><option value="30" ${state.filters.incomePeriod === "30" ? "selected" : ""}>近 30 天</option></select><button class="field" style="width:145px; color:#8790a2; text-align:left">2026/10/01 - 10/28 ▾</button><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button><button class="btn btn-small btn-primary" data-action="export-income">↓ 导出明细</button></div></div>`;
  const trend = [40, 54, 48, 63, 57, 76, 68, 83, 72, 92, 78, 96];
  const points = trend.map((v, i) => `${(i / (trend.length - 1) * 100).toFixed(2)},${(100 - v) * .82 + 8}`).join(" ");
  const area = `0,100 ${points} 100,100`;
  const rowsHtml = groups.map((group) => `<tr><td><div class="author-cell"><strong>${escapeHtml(group.author)}</strong><span>${escapeHtml(group.authorId)}</span></div></td><td class="mono">${group.collections.size} 个</td><td class="mono">${formatNumber(group.orders)}</td><td class="mono strong">${formatMoney(group.gross)}</td><td class="mono strong">${formatMoney(group.share)}</td><td class="action-col"><button class="btn-text" data-action="view-income-author" data-author-id="${group.authorId}">查看详情</button></td></tr>`).join("");
  const accountRows = filteredAccounts.map((account) => `<tr><td><div class="author-cell"><strong>${escapeHtml(account.author)}</strong><span>${escapeHtml(account.authorId)}</span></div></td><td>${accountStatusTag(account.verified)}</td><td>${accountStatusTag(account.contract)}</td><td>${accountStatusTag(account.bank)}</td><td><span class="enterprise-cell">${escapeHtml(account.enterprise)}</span></td><td>${riskStatusTag(account.risk, account.riskText)}<span class="risk-detail">${escapeHtml(account.riskDetail)}</span></td></tr>`).join("");
  const accountPanel = `<div class="card account-status-card"><div class="table-head"><div><span class="table-title">创作者账号与风控状态</span><span class="table-caption">共 ${filteredAccounts.length} 位创作者 · 资料状态影响结算资格</span></div><span class="sortable-hint">风险标签仅用于运营排查</span></div><div class="table-wrap">${filteredAccounts.length ? `<table class="account-table"><thead><tr><th>创作者</th><th>实名认证</th><th>合同签约</th><th>银行卡</th><th>关联企业</th><th>安全风险</th></tr></thead><tbody>${accountRows}</tbody></table>` : emptyState("暂无匹配创作者", "换一个作者、作者 ID 或关联企业试试")}</div></div>`;
  const authorRows = creatorObservationRows.filter((row) => !author || [row.author, row.authorId].some((value) => value.toLowerCase().includes(author))).map((row) => `<tr><td><div class="author-cell"><strong>${escapeHtml(row.author)}</strong><span>${escapeHtml(row.authorId)}</span></div></td><td>${escapeHtml(row.level)}</td><td class="mono">${row.works} 个</td><td>${row.cadence}</td><td class="mono">${formatNumber(row.views)}</td><td class="mono">${row.completion}%</td><td class="mono">${row.conversion}%</td><td class="mono strong">${formatMoney(row.income)}</td><td class="mono strong">${formatMoney(row.platform)}</td><td class="mono">${formatMoney(row.cost)}</td><td class="mono">${row.retention}%</td><td>${statusTag(row.status, row.potential)}</td></tr>`).join("");
  const workRows = workObservationRows.filter((row) => !author || [row.title, row.author].some((value) => value.toLowerCase().includes(author))).map((row) => `<tr><td><div class="title-cell"><div class="cover cover-3">${escapeHtml(row.title.slice(0, 1))}</div><div><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.author)}</span></div></div></td><td>${escapeHtml(row.type)}</td><td class="mono">${row.episodes} 集</td><td class="mono">${formatNumber(row.views)}</td><td class="mono">${row.completion}%</td><td class="mono">${row.interaction}%</td><td class="mono">${row.conversion}%</td><td class="mono strong">${formatMoney(row.income)}</td><td class="mono">${row.refund}%</td><td class="mono ${row.growth < 0 ? "refund-value" : ""}">${row.growth > 0 ? "+" : ""}${row.growth}%</td><td class="mono">${formatMoney(row.cost)}</td><td>${statusTag(row.status, row.potential)}</td></tr>`).join("");
  const observationPanel = `<div class="card observation-card"><div class="table-head observation-head"><div><span class="table-title">成长收益观测</span><span class="table-caption">追踪作者 / 作品的潜力状态与投入产出</span></div><div class="observe-tabs"><button class="observe-tab ${incomeView === "authors" ? "active" : ""}" data-action="set-income-view" data-view="authors">作者</button><button class="observe-tab ${incomeView === "works" ? "active" : ""}" data-action="set-income-view" data-view="works">作品</button></div></div><div class="observation-note">${incomeView === "authors" ? "作者维度：稳定产出 × 内容质量 × 商业转化 × 留存效率" : "作品维度：消费质量 × 互动 × 付费转化 × 增长速度 − 退款风险"}</div><div class="table-wrap">${incomeView === "authors" ? `<table class="observation-table"><thead><tr><th>作者</th><th>层级</th><th>有效作品</th><th>更新频次</th><th>有效观看</th><th>完播率</th><th>付费转化</th><th>作者收入</th><th>平台贡献</th><th>单作者成本</th><th>30 日留存</th><th>潜力状态</th></tr></thead><tbody>${authorRows}</tbody></table>` : `<table class="observation-table"><thead><tr><th>作品</th><th>内容类型</th><th>集数</th><th>有效观看</th><th>完播率</th><th>互动率</th><th>付费转化</th><th>作品收入</th><th>退款率</th><th>近 7 日增长</th><th>流量成本</th><th>潜力状态</th></tr></thead><tbody>${workRows}</tbody></table>`}</div></div>`;
  return `${pageHead("财务管理", "创作者收入", "按创作者和时间周期汇总查看订单、收入、分成与账号状态。") }<div class="metric-grid account-metrics">${metricCard("实名完成率", `${completedRate("verified")}<small>%</small>`, `${filteredAccounts.length} 位创作者`, "✓")}${metricCard("合同签约率", `${completedRate("contract")}<small>%</small>`, "影响合作与结算", "▣")}${metricCard("银行卡绑定率", `${completedRate("bank")}<small>%</small>`, "影响打款资格", "¥")}${metricCard("风险待处理", riskCount, riskCount ? "需运营复核" : "暂无风险", "!", riskCount ? "down" : "")}</div><div class="finance-grid"><div class="card chart-card"><div class="insight-head"><div><div class="insight-title">收入趋势</div><div class="insight-sub">近 12 个数据节点 · 单位：元</div></div><select class="duration-select"><option>近 30 天</option><option>近 90 天</option></select></div><div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${area}" fill="rgba(91,92,226,.08)"></polygon><polyline points="${points}" fill="none" stroke="#5b5ce2" stroke-width="1.5" vector-effect="non-scaling-stroke"></polyline>${trend.map((v, i) => `<circle cx="${(i / (trend.length - 1) * 100).toFixed(2)}" cy="${(100 - v) * .82 + 8}" r="1.5" fill="#fff" stroke="#5b5ce2" stroke-width="1" vector-effect="non-scaling-stroke"></circle>`).join("")}</svg></div><div class="chart-labels"><span>10/01</span><span>10/07</span><span>10/14</span><span>10/21</span><span>10/28</span></div><div class="chart-legend"><span><i class="line-dot"></i>平台流水</span><span><i class="line-dot green"></i>创作者分成</span></div></div><div class="card quick-card"><h3>收入贡献 Top 3</h3><div class="quick-list"><div class="quick-item"><div class="quick-rank">1</div><div><strong>周老师的奇妙课</strong><span>6 个合集 · 贡献 28%</span></div><div class="quick-value">¥48,620</div></div><div class="quick-item"><div class="quick-rank">2</div><div><strong>林间心理屋</strong><span>3 个合集 · 贡献 19%</span></div><div class="quick-value">¥32,780</div></div><div class="quick-item"><div class="quick-rank">3</div><div><strong>朵朵讲故事</strong><span>5 个合集 · 贡献 16%</span></div><div class="quick-value">¥28,140</div></div></div><div style="margin-top:20px; padding-top:14px; border-top:1px solid var(--line); color:var(--muted); font-size:11px">本周期共有 <strong style="color:var(--text)">${groups.length}</strong> 位创作者产生收入</div></div></div>${filter}${observationPanel}${accountPanel}<div class="card table-card"><div class="table-head"><div><span class="table-title">创作者收入汇总</span><span class="table-caption">共 ${groups.length} 位创作者</span></div></div><div class="table-wrap">${groups.length ? `<table><thead><tr><th>创作者</th><th>合集数</th><th>总订单</th><th>总收入</th><th>创作者分成</th><th class="action-col">操作</th></tr></thead><tbody>${rowsHtml}</tbody></table>` : emptyState("暂无收入记录", "换一个作者或周期试试")}</div></div>`;
}

function renderObservationPanelPrevious(view, filterKey = "workboardKeyword") {
  const keyword = (state.filters[filterKey] || "").toLowerCase();
  const authorRows = creatorObservationRows.filter((row) => !keyword || [row.author, row.authorId].some((value) => value.toLowerCase().includes(keyword))).map((row) => `<tr><td><div class="author-cell"><strong>${escapeHtml(row.author)}</strong><span>${escapeHtml(row.authorId)}</span></div></td><td>${escapeHtml(row.level)}</td><td class="mono">${row.works} 个</td><td>${row.cadence}</td><td class="mono">${formatNumber(row.views)}</td><td class="mono">${row.completion}%</td><td class="mono">${row.conversion}%</td><td class="mono strong">${formatMoney(row.income)}</td><td class="mono strong">${formatMoney(row.platform)}</td><td class="mono">${formatMoney(row.cost)}</td><td class="mono">${row.retention}%</td><td>${statusTag(row.status, row.potential)}</td></tr>`).join("");
  const workRows = workObservationRows.filter((row) => !keyword || [row.title, row.author].some((value) => value.toLowerCase().includes(keyword))).map((row) => `<tr><td><div class="title-cell"><div class="cover cover-3">${escapeHtml(row.title.slice(0, 1))}</div><div><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.author)}</span></div></div></td><td>${escapeHtml(row.type)}</td><td class="mono">${row.episodes} 集</td><td class="mono">${formatNumber(row.views)}</td><td class="mono">${row.completion}%</td><td class="mono">${row.interaction}%</td><td class="mono">${row.conversion}%</td><td class="mono strong">${formatMoney(row.income)}</td><td class="mono">${row.refund}%</td><td class="mono ${row.growth < 0 ? "refund-value" : ""}">${row.growth > 0 ? "+" : ""}${row.growth}%</td><td class="mono">${formatMoney(row.cost)}</td><td>${statusTag(row.status, row.potential)}</td></tr>`).join("");
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">看板筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="${filterKey}" value="${escapeHtml(state.filters[filterKey] || "")}" placeholder="${view === "authors" ? "搜索作者 / 作者 ID" : "搜索作品 / 作者"}" /></div><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div>`;
  const panel = `<div class="card observation-card"><div class="table-head observation-head"><div><span class="table-title">成长收益观测</span><span class="table-caption">追踪作者 / 作品的潜力状态与投入产出</span></div><div class="observe-tabs"><button class="observe-tab ${view === "authors" ? "active" : ""}" data-action="set-workboard-view" data-view="authors">作者</button><button class="observe-tab ${view === "works" ? "active" : ""}" data-action="set-workboard-view" data-view="works">作品</button></div></div><div class="observation-note">${view === "authors" ? "作者维度：稳定产出 × 内容质量 × 商业转化 × 留存效率" : "作品维度：消费质量 × 互动 × 付费转化 × 增长速度 − 退款风险"}</div><div class="table-wrap">${view === "authors" ? `<table class="observation-table"><thead><tr><th>作者</th><th>层级</th><th>有效作品</th><th>更新频次</th><th>有效观看</th><th>完播率</th><th>付费转化</th><th>作者收入</th><th>平台贡献</th><th>单作者成本</th><th>30 日留存</th><th>潜力状态</th></tr></thead><tbody>${authorRows || `<tr><td colspan="12">${emptyState("暂无匹配作者", "换一个作者或作者 ID 试试")}</td></tr>`}</tbody></table>` : `<table class="observation-table"><thead><tr><th>作品</th><th>内容类型</th><th>集数</th><th>有效观看</th><th>完播率</th><th>互动率</th><th>付费转化</th><th>作品收入</th><th>退款率</th><th>近 7 日增长</th><th>流量成本</th><th>潜力状态</th></tr></thead><tbody>${workRows || `<tr><td colspan="12">${emptyState("暂无匹配作品", "换一个作品标题或作者试试")}</td></tr>`}</tbody></table>`}</div></div>`;
  return `${filter}${panel}`;
}

function renderCreatorIncomePrevious() {
  const author = (state.filters.incomeAuthor || "").toLowerCase();
  const incomeContract = state.filters.incomeContract || "";
  const incomeBank = state.filters.incomeBank || "";
  const accountMatches = (account) => (!author || [account.author, account.authorId, account.enterprise].some((value) => value.toLowerCase().includes(author))) && (!incomeContract || account.contract === incomeContract) && (!incomeBank || account.bank === incomeBank);
  const filteredAccounts = creatorAccounts.filter(accountMatches);
  const eligibleAuthorIds = new Set(filteredAccounts.map((account) => account.authorId));
  const rows = incomeRows.filter((row) => eligibleAuthorIds.has(row.authorId) && (!author || [row.author, row.authorId].some((value) => value.toLowerCase().includes(author)) || eligibleAuthorIds.has(row.authorId)) && (!state.filters.incomePeriod || (state.filters.incomePeriod === "7" ? Number(row.date.slice(3)) >= 21 : true)));
  const completedRate = (key) => filteredAccounts.length ? Math.round(filteredAccounts.filter((account) => account[key] === "done").length / filteredAccounts.length * 100) : 0;
  const riskCount = filteredAccounts.filter((account) => account.risk !== "normal").length;
  const groupedMap = new Map(filteredAccounts.map((account) => [account.authorId, { ...account, collections: new Set(), orders: 0, gross: 0, share: 0, refund: 0 }]));
  rows.forEach((row) => {
    const group = groupedMap.get(row.authorId);
    if (!group) return;
    group.collections.add(row.collection);
    group.orders += row.orders;
    group.gross += row.gross;
    group.share += row.share;
    group.refund += row.refund;
  });
  const groups = [...groupedMap.values()];
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">收入筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="incomeAuthor" value="${escapeHtml(state.filters.incomeAuthor || "")}" placeholder="搜索创作者" /></div><select class="field select-field" data-filter="incomePeriod"><option value="">全部周期</option><option value="7" ${state.filters.incomePeriod === "7" ? "selected" : ""}>近 7 天</option><option value="30" ${state.filters.incomePeriod === "30" ? "selected" : ""}>近 30 天</option></select><select class="field select-field" data-filter="incomeContract"><option value="">全部签约状态</option><option value="done" ${incomeContract === "done" ? "selected" : ""}>已签约</option><option value="pending" ${incomeContract === "pending" ? "selected" : ""}>待签约</option></select><select class="field select-field" data-filter="incomeBank"><option value="">全部绑卡状态</option><option value="done" ${incomeBank === "done" ? "selected" : ""}>已绑卡</option><option value="pending" ${incomeBank === "pending" ? "selected" : ""}>待绑卡</option></select><button class="field date-filter" type="button">2026/10/01 - 10/28 ▾</button><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button><button class="btn btn-small btn-primary" data-action="export-income">↓ 导出明细</button></div></div>`;
  const trend = [40, 54, 48, 63, 57, 76, 68, 83, 72, 92, 78, 96];
  const points = trend.map((v, i) => `${(i / (trend.length - 1) * 100).toFixed(2)},${(100 - v) * .82 + 8}`).join(" ");
  const area = `0,100 ${points} 100,100`;
  const rowsHtml = groups.map((group) => `<tr><td><div class="author-cell"><strong>${escapeHtml(group.author)}</strong><span>${escapeHtml(group.authorId)}</span></div></td><td class="mono">${group.collections.size} 个</td><td class="mono">${formatNumber(group.orders)}</td><td class="mono strong">${formatMoney(group.gross)}</td><td class="mono strong">${formatMoney(group.share)}</td><td>${accountStatusTag(group.verified)}</td><td>${accountStatusTag(group.contract)}</td><td>${accountStatusTag(group.bank)}</td><td><span class="enterprise-cell">${escapeHtml(group.enterprise)}</span></td><td>${riskStatusTag(group.risk, group.riskText)}<span class="risk-detail">${escapeHtml(group.riskDetail)}</span></td><td class="action-col"><button class="btn-text" data-action="view-income-author" data-author-id="${group.authorId}">查看详情</button></td></tr>`).join("");
  const table = groups.length ? `<table class="merged-account-table"><thead><tr class="table-group-row"><th rowspan="2">创作者</th><th colspan="4">收入汇总</th><th colspan="5">账号与风控</th><th rowspan="2" class="action-col">操作</th></tr><tr><th>合集数</th><th>总订单</th><th>总收入</th><th>创作者分成</th><th>实名认证</th><th>合同签约</th><th>银行卡</th><th>关联企业</th><th>安全风险</th></tr></thead><tbody>${rowsHtml}</tbody></table>` : emptyState("暂无匹配创作者", "调整作者、签约或绑卡筛选试试");
  return `${pageHead("创作者运营", "创作者收入", "按创作者和时间周期汇总查看收入分成与账号状态。") }<div class="metric-grid account-metrics">${metricCard("实名完成率", `${completedRate("verified")}<small>%</small>`, `${filteredAccounts.length} 位创作者`, "✓")}${metricCard("合同签约率", `${completedRate("contract")}<small>%</small>`, "影响合作与结算", "▣")}${metricCard("银行卡绑定率", `${completedRate("bank")}<small>%</small>`, "影响打款资格", "¥")}${metricCard("风险待处理", riskCount, riskCount ? "需运营复核" : "暂无风险", "!", riskCount ? "down" : "")}</div><div class="finance-grid"><div class="card chart-card"><div class="insight-head"><div><div class="insight-title">收入趋势</div><div class="insight-sub">近 12 个数据节点 · 单位：元</div></div><select class="duration-select"><option>近 30 天</option><option>近 90 天</option></select></div><div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${area}" fill="rgba(91,92,226,.08)"></polygon><polyline points="${points}" fill="none" stroke="#5b5ce2" stroke-width="1.5" vector-effect="non-scaling-stroke"></polyline>${trend.map((v, i) => `<circle cx="${(i / (trend.length - 1) * 100).toFixed(2)}" cy="${(100 - v) * .82 + 8}" r="1.5" fill="#fff" stroke="#5b5ce2" stroke-width="1" vector-effect="non-scaling-stroke"></circle>`).join("")}</svg></div><div class="chart-labels"><span>10/01</span><span>10/07</span><span>10/14</span><span>10/21</span><span>10/28</span></div><div class="chart-legend"><span><i class="line-dot"></i>平台流水</span><span><i class="line-dot green"></i>创作者分成</span></div></div><div class="card quick-card"><h3>收入贡献 Top 3</h3><div class="quick-list"><div class="quick-item"><div class="quick-rank">1</div><div><strong>周老师的奇妙课</strong><span>6 个合集 · 贡献 28%</span></div><div class="quick-value">¥48,620</div></div><div class="quick-item"><div class="quick-rank">2</div><div><strong>林间心理屋</strong><span>3 个合集 · 贡献 19%</span></div><div class="quick-value">¥32,780</div></div><div class="quick-item"><div class="quick-rank">3</div><div><strong>朵朵讲故事</strong><span>5 个合集 · 贡献 16%</span></div><div class="quick-value">¥28,140</div></div></div><div style="margin-top:20px; padding-top:14px; border-top:1px solid var(--line); color:var(--muted); font-size:11px">当前筛选共有 <strong style="color:var(--text)">${groups.length}</strong> 位创作者</div></div></div>${filter}<div class="card table-card"><div class="table-head"><div><span class="table-title">创作者收入与账号状态</span><span class="table-caption">共 ${groups.length} 位创作者 · 资料状态影响结算资格</span></div><span class="sortable-hint">风险标签仅用于运营排查</span></div><div class="table-wrap">${table}</div></div>`;
}

function renderBdOwnerCell(account) {
  if (state.bdEditingAuthorId !== account.authorId) {
    return `<div class="bd-owner-cell"><span class="bd-owner-name">${account.bdOwnerName ? `${escapeHtml(account.bdOwnerName)}<small>${escapeHtml(account.bdOwnerId)}</small>` : "未分配"}<button type="button" class="bd-edit-icon" data-action="edit-bd" data-author-id="${account.authorId}" aria-label="编辑 BD 责任人" title="编辑 BD 责任人">✎</button></span></div>`;
  }
  const query = state.bdQuery || "";
  const results = bdOwners.filter((owner) => !query || `${owner.employeeId} ${owner.name}`.toLowerCase().includes(query.toLowerCase())).map((owner) => `<button type="button" class="bd-result ${state.bdDraftOwnerId === owner.employeeId ? "selected" : ""}" data-action="select-bd" data-owner-id="${owner.employeeId}" data-owner-name="${owner.name}" data-author-id="${account.authorId}"><strong>${owner.employeeId}</strong><span>${owner.name}</span></button>`).join("");
  return `<div class="bd-editor"><input class="field bd-search" data-bd-search data-author-id="${account.authorId}" value="${escapeHtml(query)}" placeholder="搜索工号 / 姓名" autocomplete="off" />${results ? `<div class="bd-results">${results}</div>` : ""}${state.bdDraftOwnerId ? `<span class="bd-selected">已选 ${escapeHtml(state.bdDraftOwnerId)} · ${escapeHtml(state.bdDraftOwnerName)}</span>` : ""}<div class="bd-editor-actions"><button type="button" class="btn btn-small btn-primary" data-action="confirm-bd" data-author-id="${account.authorId}" ${state.bdDraftOwnerId ? "" : "disabled"}>确认</button><button type="button" class="btn btn-small" data-action="cancel-bd">取消</button></div></div>`;
}

function renderObservationPanel(view, filterKey = "workboardKeyword") {
  const keyword = (state.filters[filterKey] || "").toLowerCase();
  const potentialFilterKey = view === "authors" ? "workboardAuthorPotential" : "workboardWorkPotential";
  const potential = state.filters[potentialFilterKey] || "";
  const pct = (value) => `${Number(value || 0).toFixed(1)}%`;
  const gmv = (value) => `¥${Number(value || 0).toFixed(1)}`;
  const interactionRate = (row) => row.likeRate + row.commentRate + row.collectRate + row.danmakuRate;
  const alertClass = (value, threshold, tone) => Number(value) > threshold ? ` metric-alert-${tone}` : "";
  const metricCell = (value, formatter, threshold, tone) => `<td class="mono${alertClass(value, threshold, tone)}">${formatter(value)}</td>`;
  const signedNumber = (value) => `${Number(value || 0) > 0 ? "+" : ""}${formatNumber(value)}`;
  const episodeCount = (row) => String(row.episodeStructure || `1个${row.works}集`).replace(/结构$/, "");
  const authorRows = creatorObservationRows.filter((row) => (!keyword || [row.author, row.authorId].some((value) => value.toLowerCase().includes(keyword))) && (!potential || row.potential === potential)).map((row) => `<tr><td><div class="author-cell"><div class="author-name-line"><strong>${escapeHtml(row.author)}</strong>${row.boosted ? '<span class="boost-tag">加广</span>' : ""}</div><span>${escapeHtml(row.authorId)}</span></div></td><td><div class="potential-cell">${statusTag(row.status, row.potential)}</div></td><td class="mono">${escapeHtml(episodeCount(row))}</td><td>${escapeHtml(row.cadence)}</td><td class="mono">${row.freeVideos} 个</td><td class="mono">${formatNumber(row.views)}</td><td class="mono">${pct(row.completion)}</td><td class="mono">${pct(interactionRate(row))}</td><td class="mono">${signedNumber(row.followers7d)}</td><td class="mono">${formatNumber(row.followersTotal)}</td><td class="mono">${pct(row.conversion)}</td><td class="mono">${pct(row.paidCompletion80)}</td><td class="mono strong">${formatMoney(row.conversionIncome)}</td><td class="mono strong">${formatMoney(row.watchTimeIncome)}</td><td class="mono">${row.joinedDays} 天</td><td class="mono">${escapeHtml(row.firstPublishDate)}</td></tr>`).join("");
  const workRows = workObservationRows.filter((row) => (!keyword || [row.title, row.author].some((value) => value.toLowerCase().includes(keyword))) && (!potential || row.potential === potential)).map((row) => `<tr><td><div class="title-cell"><div class="cover cover-3">${escapeHtml(row.title.slice(0, 1))}</div><div><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.author)}</span></div></div></td><td>${statusTag(row.status, row.potential)}</td><td>${escapeHtml(row.type)}</td><td class="mono">${formatNumber(row.adExposure)}</td><td class="mono">${pct(row.adCtr)}</td><td class="mono">${row.episodes} 集</td>${metricCell(row.bounce2s, pct, 50, "red")}${metricCell(row.completion80, pct, 70, "green")}${metricCell(row.serialRate, pct, 60, "green")}<td class="mono">${pct(interactionRate(row))}</td>${metricCell(row.purchaseCtr, pct, 10, "green")}<td class="mono">${formatNumber(row.attributedOrders)}</td><td class="mono strong">${gmv(row.gmvPerThousand)}</td><td class="mono">${pct(row.paidCompletion80)}</td><td class="mono">${pct(row.paidInteractionRate)}</td>${metricCell(row.refundRate, pct, 5, "red")}</tr>`).join("");
  const groupHead = `<tr class="metric-group-row"><th rowspan="2">作品</th><th rowspan="2">潜力状态</th><th rowspan="2">内容类型</th><th colspan="2">广告曝光</th><th colspan="5">免费吸引力</th><th colspan="3">付费转化能力</th><th colspan="2">付费观看</th><th rowspan="2">退费率</th></tr>`;
  const subHead = `<tr><th>广告曝光量</th><th>曝光点击率</th><th>${view === "authors" ? "有效作品数" : "集数"}</th><th>2s 跳出率</th><th>80% 完播率</th><th>连播率</th><th>互动率</th><th>购买点击率</th><th>归因订单数</th><th>千次播放 GMV</th><th>付费视频 80% 完播率</th><th>付费互动率</th></tr>`;
  const authorTable = `<table class="observation-table observation-author-table"><thead><tr><th>作者</th><th>潜力层级</th><th>剧集个数</th><th>更新频次</th><th>视频个数</th><th>免费平均播放量</th><th>免费完播率</th><th>互动率</th><th>7日粉丝增长</th><th>累计粉丝量</th><th>付费转化率</th><th>付费完播率</th><th>转化收入</th><th>时长收入</th><th>入驻天数</th><th>首发日期</th></tr></thead><tbody>${authorRows || `<tr><td colspan="16">${emptyState("暂无匹配作者", "换一个作者或作者 ID 试试")}</td></tr>`}</tbody></table>`;
  const workTable = `<table class="observation-table observation-metrics-table"><thead>${groupHead}${subHead}</thead><tbody>${workRows || `<tr><td colspan="16">${emptyState("暂无匹配作品", "换一个作品标题或作者试试")}</td></tr>`}</tbody></table>`;
  const table = view === "authors" ? authorTable : workTable;
  const potentialOptions = (view === "authors" ? ["高潜作者", "成长作者", "稳定作者", "观察对象"] : ["高潜作品", "成长作品", "稳定作品", "待优化"]).map((value) => `<option value="${escapeHtml(value)}" ${potential === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("");
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">看板筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="${filterKey}" value="${escapeHtml(state.filters[filterKey] || "")}" placeholder="${view === "authors" ? "搜索作者 / 作者 ID" : "搜索作品 / 作者"}" /></div><select class="field select-field potential-select" data-filter="${potentialFilterKey}"><option value="">全部潜力</option>${potentialOptions}</select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button><button class="btn btn-small btn-primary" data-action="export-workboard">↓ 导出明细</button></div></div>`;
  const panel = `<div class="card observation-card"><div class="table-head observation-head"><div><span class="table-title">成长收益观测</span><span class="table-caption">广告曝光、免费吸引力、付费转化、付费观看与退费表现</span></div><div class="observe-tabs"><button class="observe-tab ${view === "authors" ? "active" : ""}" data-action="set-workboard-view" data-view="authors">作者</button><button class="observe-tab ${view === "works" ? "active" : ""}" data-action="set-workboard-view" data-view="works">作品</button></div></div><div class="observation-note">指标分为广告曝光、免费吸引力、付费转化能力、付费观看和退费率五组，表格支持横向滚动查看完整字段。</div><div class="table-wrap">${table}</div></div>`;
  return `${filter}${panel}`;
}

function formatTrendDate(date) {
  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

function buildIncomeTrend(groups, range, incomeMonth) {
  const nodeCount = range === "90" ? 90 : 30;
  const [year, month] = (incomeMonth || "2026-10").split("-").map(Number);
  const monthEndDay = new Date(year, month, 0).getDate();
  const endDate = new Date(year, month - 1, Math.min(30, monthEndDay));
  const dates = Array.from({ length: nodeCount }, (_, index) => {
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - (nodeCount - 1 - index));
    return date;
  });
  const grossBase = groups.reduce((sum, group) => sum + group.gross, 0);
  const creatorBase = groups.reduce((sum, group) => sum + group.share, 0);
  if (!grossBase && !creatorBase) return dates.map((date) => ({ date: formatTrendDate(date), platformTotal: 0, ugcRevenue: 0, creatorIncome: 0 }));
  const ugcBase = Math.max(grossBase, creatorBase);
  const platformBase = Math.max(ugcBase + 1, Math.round(ugcBase * 1.22));
  return dates.map((date, index) => {
    const wave = 0.88 + (Math.sin(index * 0.55) + 1) * 0.08 + ((index % 5) - 2) * 0.012;
    const creatorIncome = Math.round(creatorBase * wave);
    const ugcRevenue = Math.max(creatorIncome, Math.round(ugcBase * wave));
    const platformTotal = Math.max(ugcRevenue + 1, Math.round(platformBase * wave));
    return { date: formatTrendDate(date), platformTotal, ugcRevenue, creatorIncome };
  });
}

function showTrendTooltip(target) {
  const chartWrap = target.closest(".chart-wrap");
  const tooltip = chartWrap?.querySelector(".trend-tooltip");
  if (!chartWrap || !tooltip) return;
  tooltip.innerHTML = `<strong>${escapeHtml(target.dataset.trendDate)}</strong><span><i class="tooltip-dot platform"></i>平台总流水 <b>${formatMoney(target.dataset.platformTotal)}</b></span><span><i class="tooltip-dot ugc"></i>UGC来源营收 <b>${formatMoney(target.dataset.ugcRevenue)}</b></span><span><i class="tooltip-dot creator"></i>创作者收入 <b>${formatMoney(target.dataset.creatorIncome)}</b></span>`;
  tooltip.classList.add("is-visible");
  const wrapRect = chartWrap.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const left = Math.min(Math.max(targetRect.left - wrapRect.left + targetRect.width / 2 - tooltip.offsetWidth / 2, 6), wrapRect.width - tooltip.offsetWidth - 6);
  const top = Math.max(targetRect.top - wrapRect.top - tooltip.offsetHeight - 10, 6);
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideTrendTooltip(target) {
  target.closest(".chart-wrap")?.querySelector(".trend-tooltip")?.classList.remove("is-visible");
}

function handleTrendMouseOver(event) {
  const target = event.target.closest("[data-trend-index]");
  if (target) showTrendTooltip(target);
}

function handleTrendMouseOut(event) {
  const target = event.target.closest("[data-trend-index]");
  if (target && !target.contains(event.relatedTarget)) hideTrendTooltip(target);
}

function renderCreatorIncomeBase() {
  const author = (state.filters.incomeAuthor || "").toLowerCase();
  const incomeView = state.filters.incomeView || "authors";
  const incomeMonth = state.filters.incomeMonth || "2026-10";
  const incomeContract = state.filters.incomeContract || "";
  const incomeBank = state.filters.incomeBank || "";
  const incomeCreatorType = state.filters.incomeCreatorType || "";
  const incomeBdOwner = state.filters.incomeBdOwner || "";
  const ownerMatches = (account) => !incomeBdOwner || (incomeBdOwner === "unassigned" ? !account.bdOwnerId : account.bdOwnerId === incomeBdOwner);
  const creatorTypeMatches = (account) => incomeView === "public" ? isPublicCreator(account) : !incomeCreatorType || (incomeCreatorType === "public" ? isPublicCreator(account) : !isPublicCreator(account));
  const keywordMatches = (account) => !author || (incomeView === "public" ? account.enterprise.toLowerCase().includes(author) : [account.author, account.authorId, account.enterprise].some((value) => value.toLowerCase().includes(author)));
  const accountMatches = (account) => keywordMatches(account) && creatorTypeMatches(account) && (!incomeContract || account.contract === incomeContract) && (!incomeBank || account.bank === incomeBank) && ownerMatches(account);
  const filteredAccounts = creatorAccounts.filter(accountMatches);
  const eligibleAuthorIds = new Set(filteredAccounts.map((account) => account.authorId));
  const rows = incomeRows.filter((row) => eligibleAuthorIds.has(row.authorId) && (!incomeMonth || row.month === incomeMonth) && (!state.filters.incomePeriod || (state.filters.incomePeriod === "7" ? Number(row.date.slice(3)) >= 21 : true)));
  const completedRate = (key) => filteredAccounts.length ? Math.round(filteredAccounts.filter((account) => account[key] === "done").length / filteredAccounts.length * 100) : 0;
  const riskCount = filteredAccounts.filter((account) => account.risk !== "normal").length;
  const groupedMap = new Map(filteredAccounts.map((account) => [account.authorId, { ...account, collections: new Set(), orders: 0, gross: 0, share: 0, refund: 0 }]));
  rows.forEach((row) => {
    const group = groupedMap.get(row.authorId);
    if (!group) return;
    group.collections.add(row.collection);
    group.orders += row.orders;
    group.gross += row.gross;
    group.share += row.share;
    group.refund += row.refund;
  });
  const groups = [...groupedMap.values()].sort((a, b) => {
    const sortKey = state.incomeSortKey;
    if (!sortKey) return a.author.localeCompare(b.author, "zh-CN");
    const aValue = sortKey === "collections" ? a.collections.size : a.gross;
    const bValue = sortKey === "collections" ? b.collections.size : b.gross;
    const delta = Number(bValue) - Number(aValue);
    if (delta !== 0) return state.incomeSortDirection === "asc" ? -delta : delta;
    return a.author.localeCompare(b.author, "zh-CN");
  });
  const bdOptions = bdOwners.map((owner) => `<option value="${owner.employeeId}" ${incomeBdOwner === owner.employeeId ? "selected" : ""}>${owner.name} · ${owner.employeeId}</option>`).join("");
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">收入筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="incomeAuthor" value="${escapeHtml(state.filters.incomeAuthor || "")}" placeholder="${incomeView === "public" ? "搜索企业名称" : "搜索创作者"}" /></div><select class="field select-field" data-filter="incomeCreatorType"><option value="">全部创作者</option><option value="public" ${incomeCreatorType === "public" ? "selected" : ""}>对公创作者</option><option value="private" ${incomeCreatorType === "private" ? "selected" : ""}>对私创作者</option></select><select class="field select-field" data-filter="incomePeriod"><option value="">全部周期</option><option value="7" ${state.filters.incomePeriod === "7" ? "selected" : ""}>近 7 天</option><option value="30" ${state.filters.incomePeriod === "30" ? "selected" : ""}>近 30 天</option></select><select class="field select-field" data-filter="incomeContract"><option value="">全部签约状态</option><option value="done" ${incomeContract === "done" ? "selected" : ""}>已签约</option><option value="pending" ${incomeContract === "pending" ? "selected" : ""}>待签约</option></select><select class="field select-field" data-filter="incomeBank"><option value="">全部绑卡状态</option><option value="done" ${incomeBank === "done" ? "selected" : ""}>已绑卡</option><option value="pending" ${incomeBank === "pending" ? "selected" : ""}>待绑卡</option></select><select class="field select-field" data-filter="incomeBdOwner"><option value="">全部 BD 责任人</option><option value="unassigned" ${incomeBdOwner === "unassigned" ? "selected" : ""}>未分配</option>${bdOptions}</select><select class="field select-field month-select" data-filter="incomeMonth"><option value="2026-10" ${incomeMonth === "2026-10" ? "selected" : ""}>账期选择：2026 年 10 月</option><option value="2026-09" ${incomeMonth === "2026-09" ? "selected" : ""}>账期选择：2026 年 09 月</option></select><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button><button class="btn btn-small btn-primary" data-action="export-income">↓ 导出明细</button></div></div>`;
  const trendRange = state.filters.incomeTrendRange || "30";
  const trend = buildIncomeTrend(groups, trendRange, incomeMonth);
  const trendValues = trend.flatMap((item) => [item.platformTotal, item.ugcRevenue, item.creatorIncome]);
  const trendMin = Math.min(...trendValues);
  const trendMax = Math.max(...trendValues);
  const trendPadding = Math.max((trendMax - trendMin) * 0.12, 1);
  const scaleMin = Math.max(0, trendMin - trendPadding);
  const scaleMax = trendMax + trendPadding;
  const chartY = (value) => 92 - ((value - scaleMin) / Math.max(scaleMax - scaleMin, 1)) * 82;
  const chartX = (index) => trend.length === 1 ? 0 : (index / (trend.length - 1) * 100).toFixed(2);
  const trendSeries = [
    { key: "platformTotal", label: "平台总流水", color: "#5b5ce2" },
    { key: "ugcRevenue", label: "UGC来源营收", color: "#e49a52" },
    { key: "creatorIncome", label: "创作者收入", color: "#28b5a7" }
  ];
  const chartSvg = trendSeries.map((series) => {
    const points = trend.map((item, index) => `${chartX(index)},${chartY(item[series.key]).toFixed(2)}`).join(" ");
    return `<polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="1.7" vector-effect="non-scaling-stroke"></polyline>`;
  }).join("");
  const chartHoverTargets = trend.map((item, index) => {
    const currentX = Number(chartX(index));
    const previousX = index === 0 ? 0 : Number(chartX(index - 1));
    const nextX = index === trend.length - 1 ? 100 : Number(chartX(index + 1));
    const start = index === 0 ? 0 : (previousX + currentX) / 2;
    const end = index === trend.length - 1 ? 100 : (currentX + nextX) / 2;
    return `<rect class="chart-hover-target" data-trend-index="${index}" data-trend-date="${item.date}" data-platform-total="${item.platformTotal}" data-ugc-revenue="${item.ugcRevenue}" data-creator-income="${item.creatorIncome}" x="${start.toFixed(2)}" y="0" width="${(end - start).toFixed(2)}" height="100" fill="#fff" fill-opacity="0" pointer-events="all" tabindex="0" aria-label="${escapeHtml(`${item.date} 收入趋势`)}"></rect>`;
  }).join("");
  const axisLabels = [0, 0.25, 0.5, 0.75, 1].map((ratio) => formatMoney(Math.round(trendMax - (trendMax - scaleMin) * ratio)));
  const chartLabelIndexes = [...new Set([0, Math.round((trend.length - 1) * 0.25), Math.round((trend.length - 1) * 0.5), Math.round((trend.length - 1) * 0.75), trend.length - 1])];
  const chartLabels = chartLabelIndexes.map((index) => `<span>${trend[index].date}</span>`).join("");
  const sortButton = (key, label) => {
    const active = state.incomeSortKey === key;
    const icon = active ? (state.incomeSortDirection === "asc" ? "↑" : "↓") : "↕";
    return `<button type="button" class="table-sort-button${active ? " is-active" : ""}" data-action="sort-income" data-sort-key="${key}" aria-label="按${label}${active && state.incomeSortDirection === "asc" ? "升序" : "降序"}排序" aria-sort="${active ? state.incomeSortDirection : "none"}"><span>${label}</span><span class="table-sort-icon">${icon}</span></button>`;
  };
  const rowsHtml = groups.map((group) => `<tr><td><div class="author-cell"><button class="creator-link" data-action="view-creator-diagnosis" data-author-id="${group.authorId}">${escapeHtml(group.author)}</button><span>${escapeHtml(group.authorId)}</span></div></td><td>${renderBdOwnerCell(group)}</td><td>${contractStatusCell(group)}</td><td>${accountStatusTag(group.bank)}</td><td><span class="enterprise-cell">${escapeHtml(group.enterprise)}</span></td><td>${riskStatusTag(group.risk, group.riskText)}<span class="risk-detail">${escapeHtml(group.riskDetail)}</span></td><td class="mono">${group.collections.size} 个</td><td class="mono">${formatNumber(group.orders)}</td><td class="mono strong">${formatMoney(group.gross)}</td><td class="mono strong">${formatMoney(group.share)}</td><td class="action-col"><div class="row-actions action-stack">${isPublicCreator(group) ? `<button class="btn-text danger" data-action="unbind-company" data-author-id="${group.authorId}">解绑公司</button>` : `<button class="btn-text danger" data-action="unbind-realname" data-author-id="${group.authorId}">解绑实名</button>`}<button class="btn-text" data-action="view-phone" data-author-id="${group.authorId}">查看手机号</button><button class="btn-text" data-action="view-incentive-rule" data-author-id="${group.authorId}">激励规则</button></div></td></tr>`).join("");
  const table = groups.length ? `<table class="merged-account-table"><thead><tr class="table-group-row"><th rowspan="2">创作者</th><th rowspan="2">BD 责任人</th><th colspan="4">账号与风控</th><th colspan="4">收入汇总</th><th rowspan="2" class="action-col">操作</th></tr><tr><th>合同签约</th><th>银行卡</th><th>关联企业</th><th>安全风险</th><th>${sortButton("collections", "合集数")}</th><th>总订单</th><th>${sortButton("gross", "总收入")}</th><th>创作者分成</th></tr></thead><tbody>${rowsHtml}</tbody></table>` : emptyState("暂无匹配创作者", "调整作者、签约、绑卡或 BD 责任人筛选试试");
  const publicTableCard = renderPublicCreatorTableCard(publicCompanyGroups(filteredAccounts, rows));
  const incomeTableCard = incomeView === "public" ? publicTableCard : `<div class="card table-card"><div class="table-head"><div><span class="table-title">创作者收入与账号状态</span><span class="table-caption">共 ${groups.length} 位创作者 · 资料状态影响结算资格</span></div><span class="sortable-hint">BD 责任人可单独维护</span></div><div class="table-wrap">${table}</div></div>`;
  const viewTabs = `<div class="income-view-tabs" role="tablist"><button class="income-view-tab${incomeView === "authors" ? " is-active" : ""}" data-action="set-income-view" data-view="authors" role="tab" aria-selected="${incomeView === "authors"}">作者列表</button><button class="income-view-tab public-feature-highlight${incomeView === "public" ? " is-active" : ""}" data-action="set-income-view" data-view="public" role="tab" aria-selected="${incomeView === "public"}">对公创作者</button></div>`;
  return `${pageHead("创作者运营", "创作者跟进", "按创作者和时间周期汇总查看收入分成、账号状态与企业合作进展。", `<button class="btn btn-primary" data-action="open-public-creator">＋ 新增对公创作者</button>`)}<div class="metric-grid account-metrics">${metricCard("实名完成率", `${completedRate("verified")}<small>%</small>`, `${filteredAccounts.length} 位创作者`, "✓")}${metricCard("合同签约率", `${completedRate("contract")}<small>%</small>`, "影响合作与结算", "▣")}${metricCard("银行卡绑定率", `${completedRate("bank")}<small>%</small>`, "影响打款资格", "¥")}${metricCard("风险待处理", riskCount, riskCount ? "需运营复核" : "暂无风险", "!", riskCount ? "down" : "")}</div><div class="finance-grid" data-income-dashboard="${state.filters.incomeDashboardExpanded ? "expanded" : "collapsed"}"><div class="dashboard-collapsed-control"><button class="btn btn-small" data-action="toggle-income-dashboard">${state.filters.incomeDashboardExpanded ? "收起看板" : "展开看板"}</button></div><div class="card chart-card"><div class="insight-head"><div><div class="insight-title">收入趋势</div><div class="insight-sub">近 ${trendRange} 天 · 每日数据 · 单位：元</div></div><select class="duration-select" data-filter="incomeTrendRange" aria-label="收入趋势时间范围"><option value="30" ${trendRange === "30" ? "selected" : ""}>近 30 天</option><option value="90" ${trendRange === "90" ? "selected" : ""}>近 90 天</option></select></div><div class="chart-with-axis"><div class="chart-y-axis">${axisLabels.map((label) => `<span>${label}</span>`).join("")}</div><div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${chartSvg}${chartHoverTargets}</svg><div class="trend-tooltip" role="status" aria-live="polite"></div></div></div><div class="chart-labels">${chartLabels}</div><div class="chart-legend"><span><i class="line-dot"></i>平台总流水</span><span><i class="line-dot orange"></i>UGC来源营收</span><span><i class="line-dot green"></i>创作者收入</span></div></div><div class="card quick-card"><h3>收入贡献 Top 3</h3><div class="quick-list"><div class="quick-item"><div class="quick-rank">1</div><div><strong>周老师的奇妙课</strong><span>6 个合集 · 贡献 28%</span></div><div class="quick-value">¥48,620</div></div><div class="quick-item"><div class="quick-rank">2</div><div><strong>林间心理屋</strong><span>3 个合集 · 贡献 19%</span></div><div class="quick-value">¥32,780</div></div><div class="quick-item"><div class="quick-rank">3</div><div><strong>朵朵讲故事</strong><span>5 个合集 · 贡献 16%</span></div><div class="quick-value">¥28,140</div></div></div><div class="quick-status-placeholder"></div></div></div>${filter}${viewTabs}${incomeTableCard}`;
}

function renderPublicCreatorTableCard(groups) {
  const rows = groups.map((group) => {
    const supplier = group.supplier;
    const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === supplier.selectedBankAccountId) || publicSupplierBankAccounts(supplier)[0];
    const owner = group.accounts.find((account) => account.bdOwnerName)?.bdOwnerName || "未分配";
    const contractStatus = supplier.publicContractStatus || group.accounts.find((account) => account.publicContractStatus)?.publicContractStatus || "待签署";
    return `<tr><td><div class="enterprise-cell"><strong>${escapeHtml(supplier.companyName)}</strong><span>${escapeHtml(supplier.enterpriseCode)}</span><span>供应商唯一编码：${escapeHtml(supplier.id)}</span></div></td><td>${escapeHtml(owner)}</td><td>${accountStatusTag(contractStatus === "已签署" ? "done" : "pending", `对公合同${contractStatus}`)}</td><td class="mono">${escapeHtml(bankAccount.label)}</td><td class="mono">${group.accounts.length} 个</td><td class="mono">${group.collections.size} 个</td><td class="mono">${formatNumber(group.orders)}</td><td class="mono strong">${formatMoney(group.gross)}</td><td class="mono strong">${formatMoney(group.share)}</td><td class="action-col"><div class="row-actions action-stack"><button class="btn-text public-settlement-action" data-action="open-public-settlements" data-supplier-id="${escapeHtml(supplier.id)}">查看结算单</button><button class="btn-text" data-action="open-public-bank-modal" data-supplier-id="${escapeHtml(supplier.id)}">切换收款号</button><button class="btn-text" data-action="open-public-authors-modal" data-supplier-id="${escapeHtml(supplier.id)}">修改绑定作者</button><button class="btn-text" data-action="open-public-contract-modal" data-supplier-id="${escapeHtml(supplier.id)}">查看合同规则</button></div></td></tr>`;
  }).join("");
  const table = rows ? `<table class="merged-account-table public-company-table"><thead><tr><th>企业名称</th><th>BD 责任人</th><th>合同签约</th><th>收款账号</th><th>账号个数</th><th>合集数</th><th>总订单</th><th>总收入</th><th>创作者分成</th><th class="action-col">操作</th></tr></thead><tbody>${rows}</tbody></table>` : emptyState("暂无对公创作者", "请先新增对公创作者或调整筛选条件");
  return `<div class="card table-card public-feature-table-card"><div class="table-head"><div><span class="table-title">对公创作者企业汇总</span><span class="table-caption">按企业展示关联账号与结算汇总</span></div><span class="public-feature-legend"><i></i>0121 对公作者改动</span></div><div class="table-wrap">${table}</div></div>`;
}

function markPublicCreatorFeatures(html) {
  return html
    .replace('class="btn btn-primary" data-action="open-public-creator"', 'class="btn btn-primary public-feature-highlight" data-action="open-public-creator"')
    .replace('class="field select-field" data-filter="incomeCreatorType"', 'class="field select-field public-feature-highlight" data-filter="incomeCreatorType"')
    .replace('<div class="card table-card"><div class="table-head"><div><span class="table-title">创作者收入与账号状态</span>', '<div class="card table-card public-feature-table-card"><div class="table-head"><div><span class="table-title">创作者收入与账号状态</span>')
    .replace('<span class="sortable-hint">BD 责任人可单独维护</span>', '<span class="public-feature-legend"><i></i>0121 对公作者改动</span>')
    .replace('<th rowspan="2">BD 责任人</th>', '<th rowspan="2" class="public-feature-head">BD 责任人</th>')
    .replace('<th>合同签约</th><th>银行卡</th><th>关联企业</th>', '<th class="public-feature-head">合同签约</th><th class="public-feature-head">银行卡</th><th class="public-feature-head">关联企业</th>')
    .replace('<th rowspan="2" class="action-col">操作</th>', '<th rowspan="2" class="action-col public-feature-head">操作</th>')
    .replaceAll('class="btn-text" data-action="edit-public-association"', 'class="btn-text public-feature-highlight" data-action="edit-public-association"');
}

function renderCreatorIncome() {
  const author = (state.filters.incomeAuthor || "").toLowerCase();
  const incomeContract = state.filters.incomeContract || "";
  const incomeBank = state.filters.incomeBank || "";
  const incomeCreatorType = state.filters.incomeCreatorType || "";
  const incomeBdOwner = state.filters.incomeBdOwner || "";
  const accounts = creatorAccounts.filter((account) => {
    const ownerMatched = !incomeBdOwner || (incomeBdOwner === "unassigned" ? !account.bdOwnerId : account.bdOwnerId === incomeBdOwner);
    const creatorTypeMatched = !incomeCreatorType || (incomeCreatorType === "public" ? isPublicCreator(account) : !isPublicCreator(account));
    return (!author || [account.author, account.authorId, account.enterprise].some((value) => value.toLowerCase().includes(author))) && creatorTypeMatched && (!incomeContract || account.contract === incomeContract) && (!incomeBank || account.bank === incomeBank) && ownerMatched;
  });
  const rate = (key) => accounts.length ? Math.round(accounts.filter((account) => account[key] === "done").length / accounts.length * 100) : 0;
  let html = renderCreatorIncomeBase();
  html = html.replace(/<div class="metric-grid account-metrics">[\s\S]*?<\/div>(<div class="finance-grid"[^>]*>)/, '$1');
  html = html.replace(/<div class="quick-status-placeholder"><\/div>/, `<div class="quick-status-row"><span>签约率 <strong>${rate("contract")}%</strong></span><span>绑卡率 <strong>${rate("bank")}%</strong></span></div>`);
  return markPublicCreatorFeatures(html);
}

function renderCreatorIncentives() {
  const activeRules = incentiveRuleRows.filter((row) => row.status === "已生效" || row.status === "进行中").length;
  const runningTasks = incentiveTaskRows.filter((row) => row.status === "进行中").length;
  const view = state.filters.incentiveView || "rules";
  const tab = `<div class="incentive-tabs" role="tablist"><button class="incentive-tab${view === "rules" ? " is-active" : ""}" data-action="set-incentive-view" data-view="rules" role="tab" aria-selected="${view === "rules"}">分成规则 <span>${incentiveRuleRows.length}</span></button><button class="incentive-tab${view === "tasks" ? " is-active" : ""}" data-action="set-incentive-view" data-view="tasks" role="tab" aria-selected="${view === "tasks"}">激励任务 <span>${incentiveTaskRows.length}</span></button></div>`;
  const body = view === "rules" ? renderIncentiveRulesPanel() : renderIncentiveTasksPanel();
  return `${pageHead("创作者运营", "分成与激励", "维护作者专属分成、阶段性加成和可叠加的激励任务。")}<div class="metric-grid incentive-summary"><div class="metric-card"><div class="metric-label">当前生效规则</div><div class="metric-value">${activeRules}</div></div><div class="metric-card"><div class="metric-label">进行中任务</div><div class="metric-value">${runningTasks}</div></div></div><div class="card incentive-formula-card"><div class="table-head"><div><span class="table-title">0121 结算口径</span><span class="table-caption">每笔收入保留规则版本和计算依据</span></div><span class="incentive-status blue">可叠加</span></div><div class="incentive-formula"><span>退款后可归因转化订单 GMV × 转化分成比例</span><b>＋</b><span>退款后单日 GMV × 观看时长占比 × 观看时长分成比例</span><b>＋</b><span>已完成任务奖励</span></div></div><div class="card incentive-amount-chart-card">${renderIncentiveAmountChart()}</div>${tab}${body}`;
}

function renderIncentiveRulesPanel() {
  const filters = state.filters;
  const keyword = String(filters.incentiveRuleKeyword || "").trim().toLowerCase();
  const rows = incentiveRuleRows.filter((row) => {
    const keywordMatch = !keyword || [row.name, row.id, row.scope].some((value) => String(value).toLowerCase().includes(keyword));
    const statusMatch = !filters.incentiveRuleStatus || row.status === filters.incentiveRuleStatus;
    const authorMatch = !filters.incentiveRuleAuthor || row.scope.includes(filters.incentiveRuleAuthor);
    const startMatch = !filters.incentiveRuleStartDate || !row.endDate || row.endDate >= filters.incentiveRuleStartDate;
    const endMatch = !filters.incentiveRuleEndDate || !row.startDate || row.startDate <= filters.incentiveRuleEndDate;
    return keywordMatch && statusMatch && authorMatch && startMatch && endMatch;
  });
  const ruleRows = rows.map((row) => `<tr><td><strong>${escapeHtml(row.name)}</strong><span class="table-subtext">${escapeHtml(row.id)}</span></td><td>${escapeHtml(row.scope)}</td><td class="mono">转化 ${row.baseConversion}%<br>时长 ${row.baseWatch}%</td><td class="mono incentive-positive">${row.bonusConversion ? `+${row.bonusConversion}%` : "—"}<br>${row.bonusWatch ? `+${row.bonusWatch}%` : "—"}</td><td>${escapeHtml(row.period)}</td><td><span class="incentive-status ${row.tone}">${escapeHtml(row.status)}</span></td><td><div class="row-actions"><button class="btn-text" data-action="view-incentive-rule-detail" data-rule-id="${row.id}">查看</button><button class="btn-text" data-action="edit-incentive-rule" data-rule-id="${row.id}">编辑</button></div></td></tr>`).join("");
  const authorOptions = creatorAccounts.map((account) => `<option value="${escapeHtml(account.author)}" ${filters.incentiveRuleAuthor === account.author ? "selected" : ""}>${escapeHtml(account.author)}</option>`).join("");
  return `<div class="card table-card incentive-management-card"><div class="table-head"><div><span class="table-title">分成规则</span><span class="table-caption">作者专属规则优先于圈层默认规则 · ${rows.length} 条匹配</span></div><div class="head-actions"><button class="btn btn-small" data-action="export-incentive-rules">导出规则</button><button class="btn btn-primary btn-small" data-action="open-new-incentive-rule">新增规则</button></div></div><div class="incentive-filter-row"><div class="field-wrap incentive-keyword"><span class="search-icon">⌕</span><input class="field search" data-filter="incentiveRuleKeyword" value="${escapeHtml(filters.incentiveRuleKeyword || "")}" placeholder="搜索规则名称 / ID" /></div><select class="field select-field" data-filter="incentiveRuleStatus"><option value="">全部状态</option>${["已生效", "进行中", "待生效", "已停用"].map((status) => `<option value="${status}" ${filters.incentiveRuleStatus === status ? "selected" : ""}>${status}</option>`).join("")}</select><select class="field select-field" data-filter="incentiveRuleAuthor"><option value="">全部适用作者</option>${authorOptions}</select><label class="date-filter-field"><span>生效自</span><input class="field" type="date" data-filter="incentiveRuleStartDate" value="${escapeHtml(filters.incentiveRuleStartDate || "")}" /></label><label class="date-filter-field"><span>至</span><input class="field" type="date" data-filter="incentiveRuleEndDate" value="${escapeHtml(filters.incentiveRuleEndDate || "")}" /></label><button class="btn btn-small" data-action="clear-incentive-rule-filters">清空</button></div><div class="table-wrap"><table class="incentive-table"><thead><tr><th>规则名称</th><th>适用范围</th><th>基础比例</th><th>临时加成</th><th>生效周期</th><th>状态</th><th>操作</th></tr></thead><tbody>${ruleRows || `<tr><td colspan="7">${emptyState("暂无匹配规则", "调整筛选条件后重试")}</td></tr>`}</tbody></table></div></div>`;
}

function renderIncentiveTasksPanel() {
  const filters = state.filters;
  const keyword = String(filters.incentiveTaskKeyword || "").trim().toLowerCase();
  const rows = incentiveTaskRows.filter((row) => (!keyword || [row.name, row.id, row.scope].some((value) => String(value).toLowerCase().includes(keyword))) && (!filters.incentiveTaskStatus || row.status === filters.incentiveTaskStatus));
  const direction = filters.incentiveTaskSortDirection === "asc" ? 1 : -1;
  if (filters.incentiveTaskSort === "reward") rows.sort((a, b) => (a.reward - b.reward) * direction);
  if (filters.incentiveTaskSort === "progress") rows.sort((a, b) => (a.progressValue - b.progressValue) * direction);
  const sortButton = (key, label) => `<button class="table-sort-button${filters.incentiveTaskSort === key ? " is-active" : ""}" data-action="sort-incentive-task" data-sort-key="${key}"><span>${label}</span><span class="table-sort-icon">${filters.incentiveTaskSort === key ? (direction === 1 ? "↑" : "↓") : "↕"}</span></button>`;
  const taskRows = rows.map((row) => `<tr><td><strong>${escapeHtml(row.name)}</strong><span class="table-subtext mono">${escapeHtml(row.id)}</span></td><td>${escapeHtml(row.scope)}</td><td>${escapeHtml(row.target)}</td><td><div class="progress-cell"><span>${escapeHtml(row.progress)}</span><i><b style="width:${Math.min(100, row.progressValue)}%"></b></i></div></td><td class="mono strong">${formatMoney(row.reward)}</td><td>${escapeHtml(row.period)}</td><td><span class="incentive-status ${row.tone}">${escapeHtml(row.status)}</span></td><td><div class="row-actions task-actions"><button class="btn-text" data-action="view-incentive-task" data-task-id="${row.id}">详情</button><button class="btn-text" data-action="edit-incentive-task" data-task-id="${row.id}">编辑</button>${["进行中", "已暂停"].includes(row.status) ? `<button class="btn-text" data-action="toggle-incentive-task" data-task-id="${row.id}">${row.status === "进行中" ? "暂停" : "启动"}</button>` : ""}${row.status !== "已终结" && row.status !== "已发放" ? `<button class="btn-text danger" data-action="terminate-incentive-task" data-task-id="${row.id}">终结</button>` : ""}</div></td></tr>`).join("");
  return `<div class="card table-card incentive-management-card"><div class="table-head"><div><span class="table-title">激励任务</span><span class="table-caption">任务奖励与分成独立核算 · ${rows.length} 条匹配</span></div><button class="btn btn-primary btn-small" data-action="open-new-incentive-task">新建任务</button></div><div class="incentive-filter-row"><div class="field-wrap incentive-keyword"><span class="search-icon">⌕</span><input class="field search" data-filter="incentiveTaskKeyword" value="${escapeHtml(filters.incentiveTaskKeyword || "")}" placeholder="搜索任务名称 / 任务 ID" /></div><select class="field select-field" data-filter="incentiveTaskStatus"><option value="">全部状态</option>${["进行中", "已暂停", "待启动", "已终结", "已发放"].map((status) => `<option value="${status}" ${filters.incentiveTaskStatus === status ? "selected" : ""}>${status}</option>`).join("")}</select><button class="btn btn-small" data-action="clear-incentive-task-filters">清空</button></div><div class="table-wrap"><table class="incentive-table incentive-task-table"><thead><tr><th>任务名称 / 任务 ID</th><th>适用范围</th><th>达成条件</th><th>${sortButton("progress", "完成进度")}</th><th>${sortButton("reward", "奖励金额")}</th><th>任务周期</th><th>状态</th><th class="action-col">操作</th></tr></thead><tbody>${taskRows || `<tr><td colspan="8">${emptyState("暂无匹配任务", "调整筛选条件后重试")}</td></tr>`}</tbody></table></div></div>`;
}

function incentiveAmountSeries(range) {
  const labels = range === "7" ? ["12/03", "12/04", "12/05", "12/06", "12/07", "12/08", "12/09"] : range === "12" ? ["第1周", "第2周", "第3周", "第4周", "第5周"] : ["10月", "11月", "12月", "1月", "2月", "3月"];
  const factor = range === "7" ? 1 : range === "12" ? 4.1 : 17;
  const share = labels.map((_, index) => Math.round((420 + index * 72 + (index % 2) * 38) * factor));
  const task = labels.map((_, index) => Math.round((130 + index * 34 + (index % 3) * 18) * factor));
  return { labels, share, task, total: share.map((value, index) => value + task[index]) };
}

function renderIncentiveAmountChart() {
  const range = state.filters.incentiveAmountRange || "30";
  const series = incentiveAmountSeries(range);
  const active = state.filters.incentiveAmountSeries || "all";
  const max = Math.max(...series.total) * 1.15;
  const points = (values) => values.map((value, index) => `${(index / Math.max(values.length - 1, 1)) * 100},${100 - (value / max) * 88}`).join(" ");
  const line = (values, tone, key) => active === "all" || active === key ? `<polyline class="incentive-chart-line ${tone}" points="${points(values)}"></polyline>` : "";
  const legend = [["all", "全部", "all"], ["share", "分成", "blue"], ["task", "任务", "orange"]].map(([key, label, tone]) => `<button class="incentive-chart-legend${active === key ? " is-selected" : ""}" data-action="set-incentive-amount-series" data-series="${key}"><i class="${tone}"></i>${label}</button>`).join("");
  return `<div class="table-head"><div><span class="table-title">激励金额</span><span class="table-caption">已核算生效金额 · 支持按天、周、月查看</span></div><div class="segmented-control"><button class="${range === "7" ? "is-active" : ""}" data-action="set-incentive-amount-range" data-range="7">按天</button><button class="${range === "12" ? "is-active" : ""}" data-action="set-incentive-amount-range" data-range="12">按周</button><button class="${range === "30" ? "is-active" : ""}" data-action="set-incentive-amount-range" data-range="30">按月</button></div></div><div class="incentive-chart-body"><div class="incentive-chart-axis"><span>${formatMoney(max)}</span><span>${formatMoney(max * .5)}</span><span>¥0</span></div><div class="incentive-chart-wrap"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><line class="incentive-chart-grid" x1="0" x2="100" y1="12" y2="12"></line><line class="incentive-chart-grid" x1="0" x2="100" y1="56" y2="56"></line><line class="incentive-chart-grid" x1="0" x2="100" y1="100" y2="100"></line>${line(series.total, "purple", "all")}${line(series.share, "blue", "share")}${line(series.task, "orange", "task")}</svg><div class="chart-labels">${series.labels.map((label) => `<span>${label}</span>`).join("")}</div></div></div><div class="incentive-chart-legend">${legend}</div>`;
}

function renderCreatorWorkboard() {
  const view = state.filters.workboardView || "authors";
  return `${pageHead("创作者运营", "作者作品看板", "追踪作者与作品的潜力状态、内容表现和投入产出。")}${renderObservationPanel(view)}`;
}

function renderCreatorDiagnosis() {
  const account = creatorAccounts.find((item) => item.authorId === state.selectedAuthorId);
  if (!account) return `${pageHead("创作者运营", "创作者诊断", "未找到对应的创作者。", `<a class="btn" href="#/creator-income">← 返回创作者收入</a>`)}${emptyState("暂无创作者数据", "请从创作者收入页选择一个作者查看诊断")}`;
  const income = incomeRows.filter((row) => row.authorId === account.authorId);
  const observation = creatorObservationRows.find((row) => row.authorId === account.authorId);
  const totalOrders = income.reduce((sum, row) => sum + row.orders, 0);
  const totalGross = income.reduce((sum, row) => sum + row.gross, 0);
  const totalShare = income.reduce((sum, row) => sum + row.share, 0);
  const diagnosis = account.risk === "normal" ? "账号状态稳定，可继续关注内容产出和商业转化。" : account.risk === "watch" ? "存在内容相似风险，建议 BD 跟进作者内容来源和后续选题。" : "存在需要运营跟进的风险，请先完成资料或风控复核。";
  const incomeDetail = income.map((row) => `<tr><td>${escapeHtml(row.date)}</td><td>${escapeHtml(row.collection)}</td><td class="mono">${row.orders}</td><td class="mono strong">${formatMoney(row.gross)}</td><td class="mono strong">${formatMoney(row.share)}</td><td>${statusTag(row.status, row.status)}</td></tr>`).join("");
  return `${pageHead("创作者运营", "创作者诊断", `${account.author} · ${account.authorId}`, `<a class="btn" href="#/creator-income">← 返回创作者收入</a>`)}<div class="diagnosis-hero card"><div class="detail-hero"><div class="avatar" style="width:58px;height:58px;font-size:18px">${escapeHtml(account.author.slice(0, 1))}</div><div><h3>${escapeHtml(account.author)}</h3><p>作者 ID：${escapeHtml(account.authorId)} · 关联企业：${escapeHtml(account.enterprise)}</p><div class="tag-row">${accountStatusTag(account.contract)}${accountStatusTag(account.bank)}${riskStatusTag(account.risk, account.riskText)}</div></div></div><div class="diagnosis-summary"><strong>运营诊断</strong><span>${escapeHtml(diagnosis)}</span></div></div><div class="metric-grid">${metricCard("合集数", new Set(income.map((row) => row.collection)).size, "当前收入周期", "▤")}${metricCard("总订单", formatNumber(totalOrders), "收入订单累计", "◎")}${metricCard("总收入", formatMoney(totalGross), "平台流水", "¥")}${metricCard("创作者分成", formatMoney(totalShare), "当前应结分成", "↗")}</div><div class="card table-card"><div class="table-head"><div><span class="table-title">收入明细</span><span class="table-caption">共 ${income.length} 条记录</span></div></div><div class="table-wrap"><table><thead><tr><th>日期</th><th>合集</th><th>订单数</th><th>总收入</th><th>创作者分成</th><th>状态</th></tr></thead><tbody>${incomeDetail}</tbody></table></div></div><div class="card diagnosis-card"><div class="table-head"><div><span class="table-title">内容表现摘要</span><span class="table-caption">来自作者作品看板</span></div></div><div class="diagnosis-grid"><div><span>作者层级</span><strong>${escapeHtml(observation?.level || "暂无")}</strong></div><div><span>有效作品</span><strong>${observation?.works ?? 0} 个</strong></div><div><span>有效观看</span><strong>${formatNumber(observation?.views || 0)}</strong></div><div><span>30 日留存</span><strong>${observation?.retention ?? 0}%</strong></div><div><span>潜力状态</span><strong>${escapeHtml(observation?.potential || "暂无")}</strong></div></div></div>`;
}

function renderSettlements() {
  const keyword = (state.filters.settlementKeyword || "").toLowerCase();
  const status = state.filters.settlementStatus || "";
  const rows = settlementRows.filter((row) => (!keyword || [row.no, ...row.authors.flatMap((author) => [author.author, author.authorId])].some((v) => v.toLowerCase().includes(keyword))) && (!status || row.status === status));
  const processing = settlementRows.filter((row) => row.status === "processing" || row.status === "pending").length;
  const pendingMoney = settlementRows.filter((row) => row.status !== "done").reduce((sum, row) => sum + row.due, 0);
  const filter = `<div class="card filter-card"><div class="filter-row"><span class="filter-label">对账筛选</span><div class="field-wrap"><span class="search-icon">⌕</span><input class="field search" data-filter="settlementKeyword" value="${escapeHtml(state.filters.settlementKeyword || "")}" placeholder="搜索结算单号 / 作者 / 作者 ID" /></div><select class="field select-field" data-filter="settlementStatus"><option value="">全部状态</option><option value="pending" ${status === "pending" ? "selected" : ""}>待审核</option><option value="processing" ${status === "processing" ? "selected" : ""}>处理中</option><option value="done" ${status === "done" ? "selected" : ""}>已完成</option></select><button class="field" style="width:145px; color:#8790a2; text-align:left">结算周期 ▾</button><span class="filter-spacer"></span><button class="btn btn-small" data-action="clear-filters">清空筛选</button></div></div>`;
  const rowsHtml = rows.map((row) => `<tr><td><span class="link-id" data-action="view-settlement" data-id="${row.no}">${row.no}</span></td><td class="mono">${row.authors.length} 位</td><td>${row.period}</td><td class="muted">${row.created.slice(5)}</td><td class="mono strong">${formatMoney(row.due)}</td><td>${statusTag(row.status, row.statusText)}</td><td class="action-col"><div class="row-actions"><button class="btn-text" data-action="view-settlement" data-id="${row.no}">查看明细</button><button class="btn-text" data-action="export-settlement" data-id="${row.no}">导出</button></div></td></tr>`).join("");
  return `${pageHead("财务管理", "结算对账", "跟进已发起结算单，核对应付金额和多个创作者的结算进度。", `<button class="btn btn-primary" data-action="open-import-settlement">＋ 手动导入结算单</button>`)}<div class="metric-grid">${metricCard("结算单总数", settlementRows.length, "本月新增 5 张", "◎")}${metricCard("处理中", processing, "请在 2 个工作日内处理", "◷")}${metricCard("待结算金额", formatMoney(pendingMoney), "较上周 -8.2%", "¥")}${metricCard("本月已结算", formatMoney(settlementRows.filter((row) => row.status === "done").reduce((sum, row) => sum + row.paid, 0)), "共 3 张结算单", "✓")}</div>${filter}<div class="card table-card"><div class="table-head"><div><span class="table-title">结算单列表</span><span class="table-caption">共 ${rows.length} 张</span></div><span class="sortable-hint">每张结算单可包含多个创作者</span></div><div class="table-wrap">${rows.length ? `<table><thead><tr><th>结算单号</th><th>作者数</th><th>结算周期</th><th>发起时间</th><th>应结金额</th><th>状态</th><th class="action-col">操作</th></tr></thead><tbody>${rowsHtml}</tbody></table>` : emptyState("暂无符合条件的结算单", "换一个关键词或清空筛选")}</div></div>`;
}

function emptyState(title, text) { return `<div class="empty"><div class="empty-icon">⌕</div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></div>`; }

function handleInput(event) {
  const target = event.target;
  if (target.matches("[data-bd-search]")) {
    state.bdQuery = target.value;
    render();
    const matching = document.querySelector("[data-bd-search]");
    if (matching) { matching.focus(); matching.setSelectionRange(matching.value.length, matching.value.length); }
    return;
  }
  if (target.matches("[data-contract-search]")) {
    const picker = target.closest("[data-public-contract-picker]");
    const hidden = picker?.querySelector("[data-contract-number]");
    if (hidden) hidden.value = "";
    showPublicContractOptions(target.value);
    return;
  }
  if (target.matches("[data-public-phone]")) {
    if (target.closest("[data-public-phone-row]")) resetPublicPhoneVerification(target.dataset.publicPhoneIndex, target.value);
    else updatePublicPhoneMatch(target.dataset.publicPhoneIndex, target.value);
    return;
  }
  if (target.matches("[data-public-phone-code]")) {
    const row = target.closest("[data-public-phone-row]");
    if (row) resetPublicPhoneVerification(row.dataset.publicPhoneRow, row.querySelector("[data-public-phone]")?.value || "");
    return;
  }
  if (target.matches("[data-public-share-input]")) {
    const form = target.closest("form");
    if (form) {
      form.dataset.shareWarningAcknowledged = "";
      updatePublicShareValidation(form);
    }
    return;
  }
  if (target.matches("[data-knowledge-graph-ids]")) { updateKnowledgeGraphPreview(target.value); return; }
  if (target.matches("[data-grade-order]")) {
    const preview = target.closest("tr")?.querySelector("[data-grade-preview]");
    if (preview) preview.textContent = target.value ? `C 端第 ${target.value} 位` : "未配置";
    return;
  }
  if (!target.matches("[data-filter]")) return;
  state.filters[target.dataset.filter] = target.value;
  render();
  const matching = document.querySelector(`[data-filter="${target.dataset.filter}"]`);
  if (matching && matching.type === "text") { matching.focus(); matching.setSelectionRange(matching.value.length, matching.value.length); }
}

function handleChange(event) {
  const target = event.target;
  if (target.matches("[data-knowledge-tag-level]")) { updateKnowledgeGraphCascadeRow(target.closest("[data-knowledge-tag-row]")); return; }
  if (target.matches('select[name="collectionId"]') && target.form?.dataset.form === "micro-add") {
    const systemSelect = target.form.querySelector("[data-micro-knowledge-system]");
    if (systemSelect && target.value) systemSelect.value = microKnowledgeSystemForCollection(collectionById(target.value));
    const categoryList = target.form.querySelector("[data-micro-category-list]");
    if (categoryList && target.value) categoryList.innerHTML = defaultMicroCategories([microKnowledgeSystemForCollection(collectionById(target.value))]).map((category) => microCategoryEditorRowHtml(category)).join("");
    return;
  }
  if (target.matches('select[name="knowledgeSystem"]') && target.form?.dataset.form === "micro-add") {
    const categoryList = target.form.querySelector("[data-micro-category-list]");
    if (categoryList) {
      const selectedSystems = [...target.form.querySelectorAll('select[name="knowledgeSystem"]')].map((select) => select.value).filter(Boolean);
      const currentCategories = [...categoryList.querySelectorAll('select[name="microCategory"]')].map((select) => select.value).filter(Boolean);
      defaultMicroCategories(selectedSystems).filter((category) => !currentCategories.includes(category)).forEach((category) => categoryList.insertAdjacentHTML("beforeend", microCategoryEditorRowHtml(category)));
    }
    return;
  }
  if (target.matches('input[name="gradeScope"]')) {
    const form = target.closest("form");
    const allGrade = form?.querySelector('input[name="gradeScope"][value="通用"]');
    const specificGrades = [...(form?.querySelectorAll('input[name="gradeScope"]') || [])].filter((input) => input.value !== "通用");
    if (target.value === "通用") {
      specificGrades.forEach((input) => { input.checked = target.checked; });
    } else if (!target.checked) {
      if (allGrade) allGrade.checked = false;
    } else if (specificGrades.length && specificGrades.every((input) => input.checked)) {
      if (allGrade) allGrade.checked = true;
    }
    return;
  }
  if (target.matches("[data-micro-select-all]")) {
    const visible = [...document.querySelectorAll("[data-micro-select]")].map((node) => node.dataset.microSelect);
    const current = new Set(state.microSelectedIds || []);
    visible.forEach((id) => target.checked ? current.add(id) : current.delete(id));
    state.microSelectedIds = [...current];
    render();
    return;
  }
  if (target.matches("[data-micro-select]")) {
    const current = new Set(state.microSelectedIds || []);
    if (target.checked) current.add(target.dataset.microSelect); else current.delete(target.dataset.microSelect);
    state.microSelectedIds = [...current];
    render();
    return;
  }
  if (target.matches("[data-micro-import-file]")) {
    const nameNode = document.querySelector("[data-micro-import-name]");
    if (nameNode) nameNode.textContent = target.files?.[0]?.name ? `已选择：${target.files[0].name}` : "尚未选择文件，当前展示模板预览";
    return;
  }
  if (target.matches("[data-aigc-line-filter]")) {
    const current = aigcSelectedLines();
    const next = target.checked ? [...new Set([...current, target.dataset.aigcLineFilter])] : current.filter((lineId) => lineId !== target.dataset.aigcLineFilter);
    if (!next.length) { target.checked = true; return; }
    state.filters.aigcLines = next;
    state.aigcLineMenuOpen = true;
    render();
    return;
  }
  if (target.matches("[data-grade-toggle]")) {
    const row = target.closest("tr");
    const orderInput = row?.querySelector("[data-grade-order]");
    const preview = row?.querySelector("[data-grade-preview]");
    if (orderInput) {
      orderInput.disabled = !target.checked;
      if (target.checked && !orderInput.value) orderInput.value = String(document.querySelectorAll("[data-grade-toggle]:checked").length);
    }
    if (preview) preview.textContent = target.checked ? `C 端第 ${orderInput?.value || ""} 位` : "未配置";
    return;
  }
  if (target.matches("[data-public-supplier]")) { updatePublicSupplierPreview(target.value); return; }
  if (target.matches("[data-public-bank-account]")) { updatePublicSupplierBankAccount(target.dataset.publicBankAccount, target.value); return; }
  if (target.matches("[data-public-contract-type]")) { togglePublicContractType(target.value); return; }
  if (target.matches("[data-filter]")) { state.filters[target.dataset.filter] = target.value; render(); return; }
}

function handleFocusIn(event) {
  if (event.target.matches("[data-contract-search]")) showPublicContractOptions(event.target.value);
}

function handleMicroDragStart(event) {
  const row = event.target.closest("tr[data-micro-drag-row]");
  if (!row) return;
  state.microDrag = { id: row.dataset.id, category: row.dataset.category, grade: row.dataset.grade };
  row.classList.add("is-dragging");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", row.dataset.id);
  }
}

function handleMicroDragOver(event) {
  if (!state.microDrag) return;
  const row = event.target.closest("tr[data-micro-drag-row]");
  if (!row || row.dataset.id === state.microDrag.id || row.dataset.category !== state.microDrag.category || row.dataset.grade !== state.microDrag.grade) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  document.querySelectorAll("tr[data-micro-drag-row].is-drag-over").forEach((node) => node.classList.remove("is-drag-over"));
  row.classList.add("is-drag-over");
}

function handleMicroDrop(event) {
  if (!state.microDrag) return;
  const row = event.target.closest("tr[data-micro-drag-row]");
  if (!row || row.dataset.id === state.microDrag.id || row.dataset.category !== state.microDrag.category || row.dataset.grade !== state.microDrag.grade) return;
  event.preventDefault();
  const { id, category, grade } = state.microDrag;
  reorderMicroPlacement(id, row.dataset.id, category, grade);
  clearMicroDragState();
}

function handleMicroDragEnd() {
  if (state.microDrag) clearMicroDragState();
}

function clearMicroDragState() {
  state.microDrag = null;
  document.querySelectorAll("tr[data-micro-drag-row].is-dragging, tr[data-micro-drag-row].is-drag-over").forEach((row) => row.classList.remove("is-dragging", "is-drag-over"));
}

function handleSubmit(event) {
  const form = event.target;
  if (form.dataset.form === "settlement-import") {
    event.preventDefault();
    const settlementNo = String(new FormData(form).get("settlementNo") || "").trim().toUpperCase();
    if (!settlementNo) { toast("请输入结算单号", "error"); return; }
    if (settlementRows.some((row) => row.no === settlementNo)) { toast("该结算单已在列表中，不能重复导入", "error"); return; }
    const imported = { no: settlementNo, authors: [{ author: "系统查询中", authorId: "QUERYING", orders: 0, due: 0, paid: 0, share: 0, refund: 0 }], period: "查询中", created: "2026-10-28 15:20", due: 0, paid: 0, status: "processing", statusText: "查询中", items: 0 };
    settlementRows.unshift(imported);
    closeAllOverlays();
    render();
    toast(`结算单 ${settlementNo} 已导入，正在查询状态`);
    setTimeout(() => {
      imported.authors = [{ author: "周老师的奇妙课", authorId: "AUTH-10018", orders: 21, due: 12680, paid: 0, share: 12680, refund: 80 }];
      imported.period = "10/16 - 10/28";
      imported.due = 12680;
      imported.items = 21;
      imported.status = "pending";
      imported.statusText = "待审核";
      if (state.route === "settlements") render();
      toast(`结算单 ${settlementNo} 状态查询完成`);
    }, 1200);
    return;
  }
  if (form.dataset.form === "public-settlement-entry") {
    event.preventDefault();
    const data = new FormData(form);
    const supplierId = String(data.get("supplierId") || "");
    const settlementPeriod = String(data.get("period") || "人工离线录入");
    const settlementNo = String(data.get("settlementNo") || "").trim().toUpperCase();
    const settlementAmount = Number(data.get("settlementAmount") || 0);
    const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
    if (!supplier) { toast("未找到对应企业", "error"); return; }
    if (!settlementNo) { toast("请输入人工离线结算单号", "error"); return; }
    if (!/^[-A-Z0-9_]+$/.test(settlementNo)) { toast("结算单号仅支持字母、数字、短横线和下划线", "error"); return; }
    if (publicSettlementRows.some((row) => row.no === settlementNo)) { toast("该结算单号已存在，不能重复录入", "error"); return; }
    if (!Number.isFinite(settlementAmount) || settlementAmount <= 0) { toast("请输入大于 0 的结算金额", "error"); return; }
    publicSettlementRows.unshift({
      supplierId,
      no: settlementNo,
      period: settlementPeriod,
      status: "pending",
      statusText: "人工录入 · 待打款",
      initiatedAt: "2026-12-28 15:20",
      beneficiary: { companyName: supplier.companyName, enterpriseCode: supplier.enterpriseCode },
      contractNumber: "—",
      conversionRate: "—",
      watchRate: "—",
      initiatedBy: { name: `${currentOperator.name}（${currentOperator.employeeId}）`, phone: "010-6888-1201", time: "2026-12-28 15:20" },
      confirmedBy: null,
      invoice: { title: supplier.companyName, taxNo: supplier.enterpriseCode, amount: settlementAmount, code: `INV-OFFLINE-${settlementNo}` },
      authors: [],
      manualAmount: settlementAmount,
      manualEntry: true
    });
    closeAllOverlays();
    openPublicSettlementList(supplierId);
    toast(`人工离线结算单 ${settlementNo} 已录入`);
    return;
  }
  if (form.dataset.form === "public-bank-account") {
    event.preventDefault();
    const data = new FormData(form);
    const supplier = publicCreatorSuppliers.find((item) => item.id === String(data.get("supplierId") || ""));
    const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === String(data.get("bankAccountId") || ""));
    if (!supplier || !bankAccount) { toast("请选择收款账号", "error"); return; }
    supplier.selectedBankAccountId = bankAccount.id;
    publicAccountsForSupplier(supplier).forEach((account) => Object.assign(account, { publicBankAccountId: bankAccount.id, publicBankAccount: bankAccount.label }));
    closeAllOverlays(); render(); toast(`已切换 ${supplier.companyName} 的收款账号`);
    return;
  }
  if (form.dataset.form === "public-company-association") {
    event.preventDefault();
    const data = new FormData(form);
    const supplier = publicCreatorSuppliers.find((item) => item.id === String(data.get("supplierId") || ""));
    const phone = String(data.get("creatorPhone") || "").replace(/\s/g, "");
    const verificationCode = String(data.get("creatorPhoneCode") || "").trim();
    const matched = publicPhoneDirectory[phone];
    const account = matched?.authorId ? creatorAccounts.find((item) => item.authorId === matched.authorId) : null;
    if (!supplier || !/^1\d{10}$/.test(phone)) { toast("请输入有效的 11 位手机号", "error"); return; }
    if (verificationCode !== PUBLIC_SMS_CODE) { toast("请输入正确的手机号验证码（Demo：123456）", "error"); return; }
    if (!account) { toast("该手机号尚未注册作者账号，无法绑定", "error"); return; }
    const currentSupplier = publicSupplierForAccount(account);
    if (currentSupplier && currentSupplier.id !== supplier.id) { toast(`该作者已绑定企业「${currentSupplier.companyName}」`, "error"); return; }
    const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === supplier.selectedBankAccountId) || publicSupplierBankAccounts(supplier)[0];
    Object.assign(account, { enterprise: supplier.companyName, publicEnterpriseCode: supplier.enterpriseCode, publicSupplierId: supplier.id, publicBankAccountId: bankAccount.id, publicBankAccount: bankAccount.label, creatorType: "public", contract: "done", bank: "dash", publicContractStatus: supplier.publicContractStatus || "已签署", publicContractType: supplier.publicContractType || "template", publicContractNumber: supplier.publicContractNumber || "模板合同", publicContractConfig: supplier.publicContractConfig || { transferShare: 25, watchShare: 25, entrySubsidy: 0, authorizedWorks: [] }, bdOwnerId: currentOperator.employeeId, bdOwnerName: currentOperator.name });
    const association = `${account.author}（${account.authorId}）`;
    if (!supplier.associatedAuthors.includes(association)) supplier.associatedAuthors.push(association);
    closeAllOverlays(); render(); toast(`已将 ${account.author} 绑定至 ${supplier.companyName}`);
    return;
  }
  if (form.dataset.form === "public-creator") {
    event.preventDefault();
    const data = new FormData(form);
    const supplierId = String(data.get("supplierId") || "");
    const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
    const bankAccountId = String(data.get("bankAccountId") || "");
    const phoneValues = data.getAll("creatorPhone").map((phone) => String(phone).replace(/\s/g, ""));
    const phoneCodes = data.getAll("creatorPhoneCode").map((code) => String(code).trim());
    const phoneEntries = phoneValues.map((phone, index) => ({ phone, code: phoneCodes[index] || "" })).filter((entry) => entry.phone);
    const phones = [...new Set(phoneEntries.map((entry) => entry.phone))];
    const primaryIndex = String(data.get("primaryAuthorIndex") || "");
    const primaryPhone = primaryIndex === "" ? "" : phoneValues[Number(primaryIndex)] || "";
    const contractType = String(data.get("contractType") || "template");
    const contractNumber = String(data.get("contractNumber") || "").trim();
    const authorizedWorks = data.getAll("workProject").map((project, index) => ({ project: String(project).trim(), title: String(data.getAll("workTitle")[index] || "").trim(), videos: Number(data.getAll("workVideos")[index] || 0) })).filter((work) => work.project || work.title || work.videos);
    const transferShare = Number(data.get("transferShare") || data.get("customTransferShare") || 0);
    const watchShare = Number(data.get("watchShare") || data.get("customWatchShare") || 0);
    const contractConfig = { transferShare, watchShare, entrySubsidy: contractType === "custom" ? 0 : Number(data.get("entrySubsidy") || 0), authorizedWorks };
    if (!supplier) { toast("请选择可用的候选供应商", "error"); return; }
    const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === bankAccountId) || publicSupplierBankAccounts(supplier)[0];
    const isNewSupplier = supplier.platformStatus === "尚未入驻";
    if (!phoneEntries.length || phones.some((phone) => !/^1\d{10}$/.test(phone))) { toast("请填写有效的 11 位手机号", "error"); return; }
    if (phoneEntries.some((entry) => entry.code !== PUBLIC_SMS_CODE)) { toast("请为每个手机号完成验证码校验（Demo：123456）", "error"); return; }
    const phoneRows = [...form.querySelectorAll("[data-public-phone-row]")];
    if (phoneRows.some((row) => row.dataset.publicPhoneConflict === "true")) { toast("存在已绑定其他企业的手机号，请更换作者账号", "error"); return; }
    if (phoneRows.some((row) => row.querySelector("[data-public-phone]")?.value.trim() && row.dataset.publicPhoneConfirmed !== "true")) { toast("请逐个点击“确认”，完成手机号验证码校验和账号查询", "error"); return; }
    if (primaryIndex !== "" && !primaryPhone) { toast("主账号必须从已填写手机号中选择", "error"); return; }
    if (isNewSupplier) {
      const shareValidation = updatePublicShareValidation(form, transferShare, watchShare);
      if (shareValidation === "blocked") return;
      if (shareValidation === "warning" && form.dataset.shareWarningAcknowledged !== "true") {
        form.dataset.shareWarningAcknowledged = "true";
        return;
      }
    }
    if (isNewSupplier && (contractConfig.transferShare < 0 || contractConfig.transferShare > 60)) { toast("转化分成比例不能高于 60%", "error"); return; }
    if (isNewSupplier && (contractConfig.watchShare < 0 || contractConfig.watchShare > 25)) { toast("时长分成比例不能高于 25%", "error"); return; }
    if (isNewSupplier && contractConfig.transferShare + contractConfig.watchShare > 100) { toast("A 转发分成与 B 时长分成合计不能超过 100%", "error"); return; }
    if (isNewSupplier && contractType === "custom" && !contractNumber) { toast("自定义合同需要填写合同编号", "error"); return; }
    const effectiveContractType = isNewSupplier ? contractType : (supplier.publicContractType || "template");
    const effectiveContractStatus = isNewSupplier ? "已签署" : (supplier.publicContractStatus || "已签署");
    const effectiveContractNumber = isNewSupplier ? (contractNumber || "模板合同") : (supplier.publicContractNumber || "模板合同");
    const effectiveContractConfig = isNewSupplier ? contractConfig : (supplier.publicContractConfig || contractConfig);
    const createdAuthors = [];
    phones.forEach((phone) => {
      const matched = publicPhoneDirectory[phone];
      const existing = creatorAccounts.find((account) => account.phone === phone);
      const account = existing || {
        author: matched?.author || `企业创作者 ${phone.slice(-4)}`,
        authorId: matched?.authorId || `AUTH-1230-${String(creatorAccounts.length + 1).padStart(3, "0")}`,
        phone,
        verified: "pending",
        contract: "done",
        bank: "dash",
        enterprise: supplier.companyName,
        risk: "normal",
        riskText: "正常",
        riskDetail: "未发现异常",
        bdOwnerId: "",
        bdOwnerName: "",
        personalVerified: false,
        personalBank: false,
        personalBalance: 0,
        balanceAdjustments: []
      };
      Object.assign(account, { enterprise: supplier.companyName, publicEnterpriseCode: supplier.enterpriseCode, publicSupplierId: supplier.id, publicBankAccountId: bankAccount.id, publicBankAccount: bankAccount.label, creatorType: "public", publicContractStatus: effectiveContractStatus, publicContractType: effectiveContractType, publicContractNumber: effectiveContractNumber, publicContractConfig: effectiveContractConfig, bank: "dash", personalVerified: account.personalVerified ?? false, personalBank: account.personalBank ?? false, personalBalance: account.personalBalance ?? 0, balanceAdjustments: account.balanceAdjustments || [], bdOwnerId: currentOperator.employeeId, bdOwnerName: currentOperator.name });
      if (!existing) creatorAccounts.push(account);
      publicPhoneDirectory[phone] = { authorId: account.authorId, author: account.author, joinDate: matched?.joinDate || "2026-12-28", videoCount: matched?.videoCount || 0 };
      const association = `${account.author}（${account.authorId}）`;
      if (!supplier.associatedAuthors.includes(association)) supplier.associatedAuthors.push(association);
      createdAuthors.push(account.author);
    });
    if (isNewSupplier) {
      supplier.selectedBankAccountId = bankAccount.id;
      supplier.platformStatus = "已入驻";
      supplier.publicContractStatus = effectiveContractStatus;
      supplier.publicContractType = effectiveContractType;
      supplier.publicContractNumber = effectiveContractNumber;
      supplier.publicContractConfig = effectiveContractConfig;
      supplier.primaryAuthorId = primaryPhone ? creatorAccounts.find((account) => account.phone === primaryPhone && account.publicSupplierId === supplier.id)?.authorId || "" : "";
    }
    closeAllOverlays(); render(); toast(`已新增对公创作者：${createdAuthors.join("、")}`);
    return;
  }
  if (form.dataset.form === "public-association") {
    event.preventDefault();
    const data = new FormData(form);
    const authorId = String(data.get("authorId") || "");
    const phone = String(data.get("creatorPhone") || "").replace(/\s/g, "");
    const account = creatorAccounts.find((item) => item.authorId === authorId);
    if (!account) { toast("未找到当前创作者账号", "error"); return; }
    if (!/^1\d{10}$/.test(phone)) { toast("请填写有效的 11 位手机号", "error"); return; }
    if (phone === account.phone) { toast("请输入新的手机号", "error"); return; }
    const matched = publicPhoneDirectory[phone];
    const occupied = matched?.authorId && creatorAccounts.find((item) => item.authorId === matched.authorId && item !== account);
    if (occupied) { toast(`该手机号已关联创作者「${occupied.author}」`, "error"); return; }
    const oldAuthorId = account.authorId;
    const oldAssociation = `${account.author}（${oldAuthorId}）`;
    const supplier = publicSupplierForAccount(account);
    if (publicPhoneDirectory[account.phone]?.authorId === oldAuthorId) delete publicPhoneDirectory[account.phone];
    if (matched?.authorId) {
      account.authorId = matched.authorId;
      account.author = matched.author;
    }
    account.phone = phone;
    publicPhoneDirectory[phone] = { authorId: account.authorId, author: account.author, joinDate: matched?.joinDate || "2026-12-28", videoCount: matched?.videoCount || 0 };
    if (supplier) {
      supplier.associatedAuthors = supplier.associatedAuthors.filter((value) => value !== oldAssociation);
      supplier.associatedAuthors.push(`${account.author}（${account.authorId}）`);
    }
    closeAllOverlays(); render(); toast(`已将 ${account.author} 重新关联至 ${phone}`);
    return;
  }
  if (form.dataset.form === "incentive-rule") {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const scope = String(data.get("scope") || "").trim();
    if (!name || !scope) { toast("请填写规则名称和适用范围", "error"); return; }
    const id = String(data.get("id") || `RULE-1230-${String(incentiveRuleRows.length + 1).padStart(3, "0")}`);
    const existing = incentiveRuleRows.find((row) => row.id === id);
    const startDate = String(data.get("startDate") || "2026-12-01");
    const endDate = String(data.get("endDate") || "");
    const status = String(data.get("status") || "待生效");
    const item = { id, name, scope, baseConversion: Number(data.get("baseConversion") || 0), baseWatch: Number(data.get("baseWatch") || 0), bonusConversion: Number(data.get("bonusConversion") || 0), bonusWatch: Number(data.get("bonusWatch") || 0), period: endDate ? `${startDate.replace(/-/g, "/")} - ${endDate.slice(5).replace("-", "/")}` : "长期生效", startDate, endDate, status, tone: status === "已生效" ? "success" : "blue" };
    if (existing) Object.assign(existing, item); else incentiveRuleRows.unshift(item);
    closeAllOverlays(); render(); toast(existing ? "分成规则已更新" : "分成规则已创建");
    return;
  }
  if (form.dataset.form === "incentive-task") {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const target = String(data.get("target") || "").trim();
    if (!name || !target) { toast("请填写任务名称和达成条件", "error"); return; }
    const id = String(data.get("id") || `TASK-1230-${String(incentiveTaskRows.length + 1).padStart(3, "0")}`);
    const existing = incentiveTaskRows.find((row) => row.id === id);
    const status = String(data.get("status") || "待启动");
    const startDate = String(data.get("startDate") || "2026-12-01");
    const endDate = String(data.get("endDate") || "2026-12-31");
    const progressValue = Number(data.get("progressValue") || 0);
    const item = { id, name, scope: String(data.get("scope") || "全体作者"), target, progress: String(data.get("progress") || `${progressValue}%`), progressValue, reward: Number(data.get("reward") || 0), period: `${startDate.slice(5).replace("-", "/")} - ${endDate.slice(5).replace("-", "/")}`, status, tone: status === "进行中" ? "blue" : status === "已发放" ? "success" : "" };
    if (existing) Object.assign(existing, item); else incentiveTaskRows.unshift(item);
    closeAllOverlays(); render(); toast(existing ? "激励任务已更新" : "激励任务已创建");
    return;
  }
  if (form.dataset.form === "knowledge-graph-add") {
    event.preventDefault();
    const data = new FormData(form);
    const ids = [...new Set(String(data.get("collectionIds") || "").split(/[、,，\s]+/).map((id) => id.trim()).filter(Boolean))];
    const validCollections = ids.map((id) => knowledgeGraphCollection(id)).filter((collection) => collection.title !== "未找到合集");
    const existingIds = validCollections.filter((collection) => knowledgeGraphRow(collection.id)).map((collection) => collection.id);
    const newCollections = validCollections.filter((collection) => !knowledgeGraphRow(collection.id));
    const previewItems = [...form.querySelectorAll("[data-knowledge-graph-preview-item]")].map((item) => ({ collectionId: item.dataset.collectionId, tags: [...item.querySelectorAll("[data-knowledge-tag-row]")].map((tagRow) => ({ level1: tagRow.querySelector('[data-knowledge-tag-level="1"]')?.value || "", level2: tagRow.querySelector('[data-knowledge-tag-level="2"]')?.value || "", level3: tagRow.querySelector('[data-knowledge-tag-level="3"]')?.value || "" })).filter((tag) => tag.level1 && tag.level2 && tag.level3) }));
    if (!ids.length) { toast("请输入至少一个合集 ID", "error"); return; }
    if (!validCollections.length) { toast("未找到可加入图谱的合集 ID", "error"); return; }
    if (previewItems.some((item) => !item.tags.length)) { toast("请为每个合集至少保留一条完整的三级知识点路径", "error"); return; }
    validCollections.forEach((collection) => {
      const preview = previewItems.find((item) => item.collectionId === collection.id);
      const tags = preview?.tags || knowledgeGraphAutoTags(collection);
      const existing = knowledgeGraphRow(collection.id);
      if (existing) existing.tags = tags;
      else knowledgeGraphRows.push({ collectionId: collection.id, tags });
    });
    closeAllOverlays();
    render();
    toast(existingIds.length ? `${existingIds.length} 个合集已加入图谱，其余合集已完成新增` : `已新增 ${newCollections.length} 个图谱合集`);
    return;
  }
  if (form.dataset.form === "knowledge-graph-edit") {
    event.preventDefault();
    const data = new FormData(form);
    const collectionId = String(form.dataset.collectionId || "");
    const row = knowledgeGraphRow(collectionId);
    const level1 = data.getAll("tagLevel1").map((value) => String(value).trim());
    const level2 = data.getAll("tagLevel2").map((value) => String(value).trim());
    const level3 = data.getAll("tagLevel3").map((value) => String(value).trim());
    const tags = level1.map((value, index) => ({ level1: value, level2: level2[index] || "", level3: level3[index] || "" })).filter((tag) => tag.level1 && tag.level2 && tag.level3);
    if (!row || !tags.length) { toast("至少保留一条完整的三级知识点路径", "error"); return; }
    row.tags = tags;
    closeAllOverlays();
    render();
    toast("知识点标签已更新");
    return;
  }
  if (form.dataset.form === "micro-grade-placement") {
    event.preventDefault();
    const data = new FormData(form);
    const item = microCourseItems.find((entry) => entry.collectionId === String(form.dataset.collectionId || ""));
    const selectedPlacements = data.getAll("placement").map((value) => String(value));
    if (!item || !selectedPlacements.length) { toast("至少选择一个知识体系×年级组合", "error"); return; }
    const categoryGradePlacements = {};
    const gradePlacements = {};
    for (const placement of selectedPlacements) {
      const [category, grade] = placement.split("::");
      const inputKey = encodeURIComponent(placement);
      const order = Number(data.get(`order_${inputKey}`) || 0);
      if (!Number.isInteger(order) || order < 1) { toast(`请填写${grade}的有效排序值`, "error"); return; }
      if (!categoryGradePlacements[category]) categoryGradePlacements[category] = {};
      categoryGradePlacements[category][grade] = order;
      gradePlacements[grade] = gradePlacements[grade] ? Math.min(gradePlacements[grade], order) : order;
    }
    item.categoryGradePlacements = categoryGradePlacements;
    item.gradePlacements = gradePlacements;
    closeAllOverlays(); render(); toast("已保存知识体系×年级独立排序");
    return;
  }
  if (form.dataset.form === "micro-resource-config") {
    event.preventDefault();
    const data = new FormData(form);
    const item = microCourseItems.find((entry) => entry.collectionId === String(form.dataset.collectionId || ""));
    const knowledgeSystems = [...new Set(data.getAll("knowledgeSystem").map((value) => String(value).trim()).filter(Boolean))];
    const categories = [...new Set(data.getAll("microCategory").map((value) => String(value).trim()).filter(Boolean))];
    const customTags = [...new Set(data.getAll("customTag").map((value) => String(value).trim()).filter(Boolean))];
    if (!item || !knowledgeSystems.length || !categories.length) { toast("至少配置一个知识体系和一个分类", "error"); return; }
    const currentPlacementMap = microPlacementMap(item);
    const previousCategories = microItemCategories(item);
    const fallbackPlacement = currentPlacementMap[previousCategories[0]] || { ...(item.gradePlacements || {}) };
    item.knowledgeSystems = knowledgeSystems;
    item.categories = categories;
    item.category = categories[0];
    item.categoryGradePlacements = Object.fromEntries(categories.map((category) => [category, currentPlacementMap[category] || { ...fallbackPlacement }]));
    item.customTags = customTags;
    item.badge = customTags[0] || "";
    closeAllOverlays(); render(); toast("知识体系和自定义标签已更新");
    return;
  }
  if (form.dataset.form === "micro-batch") {
    event.preventDefault();
    const data = new FormData(form);
    const action = form.dataset.batchAction;
    const selected = (state.microSelectedIds || []).map((id) => microCourseItems.find((item) => item.collectionId === id)).filter(Boolean);
    if (!selected.length) { toast("请先选择资源位", "error"); return; }
    if (action === "publish") selected.forEach((item) => { if (collectionById(item.collectionId)?.status === "on") item.status = "on"; });
    if (action === "remove") selected.forEach((item) => { item.status = "off"; });
    if (action === "category") selected.forEach((item) => { const category = String(data.get("category") || ""); const currentMap = microPlacementMap(item); item.categories = [category]; item.category = category; item.categoryGradePlacements = { [category]: currentMap[category] || { ...(item.gradePlacements || {}) } }; });
    if (action === "sort") { const start = Number(data.get("startOrder") || 0); if (!Number.isInteger(start) || start < 1) { toast("请输入有效的起始排序值", "error"); return; } selected.forEach((item, index) => { item.order = start + index; }); }
    normalizeMicroOrders();
    state.microSelectedIds = [];
    closeAllOverlays(); render(); toast("批量操作已完成");
    return;
  }
  if (form.dataset.form === "micro-category") {
    event.preventDefault();
    const data = new FormData(form);
    const id = String(data.get("id") || `MICRO-CAT-${String(microCategoryRows.length + 1).padStart(3, "0")}`);
    const name = String(data.get("name") || "").trim();
    if (!name) { toast("请输入分类名称", "error"); return; }
    if (microCategoryRows.some((row) => row.name === name && row.id !== id)) { toast("分类名称不能重复", "error"); return; }
    const existing = microCategoryRows.find((row) => row.id === id);
    const selectedGrades = [...new Set(data.getAll("gradeScope").map((value) => String(value).trim()).filter(Boolean))];
    const gradeScopes = selectedGrades.length ? selectedGrades : ["通用"];
    const normalizedGrades = gradeScopes.includes("通用") ? ["通用"] : gradeScopes;
    const order = existing?.order || Math.max(0, ...microCategoryRows.map((row) => row.order)) + 1;
    const titleImageFile = data.get("titleImageFile");
    const titleImage = titleImageFile?.name || existing?.titleImage || "";
    const item = { id, name, type: existing?.type || "运营分类", enabled: data.get("enabled") === "on", order, gradeScopes: normalizedGrades, titleImage };
    if (existing) Object.assign(existing, item); else microCategoryRows.push(item);
    microCategoryRows.sort((a, b) => a.order - b.order).forEach((row, index) => { row.order = index + 1; });
    closeAllOverlays(); render(); toast(existing ? "分类已更新" : "分类已创建");
    return;
  }
  if (form.dataset.form === "micro-automation") {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    if (!name) { toast("请输入规则名称", "error"); return; }
    const id = String(data.get("id") || `MICRO-RULE-${String(microAutomationRules.length + 1).padStart(3, "0")}`);
    const existing = microAutomationRules.find((row) => row.id === id);
    const item = { id, name, enabled: data.get("enabled") === "on", conditions: { status: String(data.get("conditionStatus") || "在架"), paidType: String(data.get("paidType") || "不限"), category: String(data.get("conditionCategory") || "全部分类"), minCompletion: Number(data.get("minCompletion") || 0) }, limit: Number(data.get("limit") || 1), sortBy: String(data.get("sortBy") || "近7日播放量"), sortDirection: String(data.get("sortDirection") || "desc"), updatedAt: "2026-12-24 15:20", lastRunAt: existing?.lastRunAt || "尚未执行" };
    if (existing) Object.assign(existing, item); else microAutomationRules.unshift(item);
    closeAllOverlays(); render(); toast(existing ? "自动化规则已更新" : "自动化规则已创建");
    return;
  }
  if (form.dataset.form === "micro-import") {
    event.preventDefault();
    const importedItems = new Map();
    let placementCount = 0;
    microImportPreviewRows.forEach((row) => {
      const collection = collectionById(row.collectionId);
      if (!collection) return;
      const item = importedItems.get(row.collectionId) || { collectionId: row.collectionId, subject: "待配置", category: "", categories: ["热门"], knowledgeSystems: [], customTags: [], order: Number(row.order), gradePlacements: {}, categoryGradePlacements: {}, effective: row.effective || "2026-12-30", syncBigScreen: false, exposure: 0, clicks: 0, status: "on" };
      const knowledgeSystems = String(row.category || "").split(/[、,，]/).map((value) => value.trim()).filter(Boolean);
      const customTags = String(row.customTags || "").split(/[、,，]/).map((value) => value.trim()).filter(Boolean);
      item.knowledgeSystems = [...new Set([...item.knowledgeSystems, ...knowledgeSystems])];
      item.categories = defaultMicroCategories(item.knowledgeSystems);
      item.customTags = [...new Set([...item.customTags, ...customTags])];
      item.syncBigScreen = item.syncBigScreen || row.syncBigScreen === true || row.syncBigScreen === "是";
      item.category = item.categories[0] || "待配置";
      item.badge = item.customTags[0] || "";
      item.order = Math.min(item.order, Number(row.order) || item.order);
      String(row.grade || "").split(/[、,，]/).filter(Boolean).forEach((gradeValue) => { const grade = gradeValue.trim(); item.gradePlacements[grade] = Number(row.order); item.categories.forEach((category) => { if (!item.categoryGradePlacements[category]) item.categoryGradePlacements[category] = {}; item.categoryGradePlacements[category][grade] = Number(row.order); }); placementCount += item.categories.length; });
      importedItems.set(row.collectionId, item);
    });
    microCourseItems.splice(0, microCourseItems.length, ...importedItems.values());
    closeAllOverlays(); render(); toast(`已覆盖导入 ${importedItems.size} 个合集，写入 ${placementCount} 条年级排序`);
    return;
  }
  if (form.dataset.form !== "micro-add") return;
  event.preventDefault();
  const data = new FormData(form);
  const collectionId = data.get("collectionId");
  const knowledgeSystems = [...new Set(data.getAll("knowledgeSystem").map((value) => String(value).trim()).filter(Boolean))];
  const categories = [...new Set(data.getAll("microCategory").map((value) => String(value).trim()).filter(Boolean))];
  const category = categories[0] || "";
  const order = Number(data.get("order"));
  const customTags = [...new Set(data.getAll("customTag").map((value) => String(value).trim()).filter(Boolean))];
  const selectedGrades = [...new Set(data.getAll("gradeScope").map((value) => String(value).trim()).filter(Boolean))];
  const gradeScopes = selectedGrades.includes("通用") || !selectedGrades.length ? ["通用"] : selectedGrades;
  const appliedGrades = gradeScopes.includes("通用") ? MICRO_GRADES : gradeScopes;
  if (!collectionId || !knowledgeSystems.length || !categories.length || !order) { toast("请完整填写必填项", "error"); return; }
  if (customTags.some((tag) => tag.length > 6 || !/^[A-Za-z0-9\u4e00-\u9fff]+$/.test(tag))) { toast("自定义标签仅支持中英文和数字，单个最多 6 个字", "error"); return; }
  const existing = microCourseItems.find((item) => item.collectionId === collectionId);
  if (existing && existing.status === "on") { toast("该合集已在微课 Tab 中", "error"); return; }
  const gradePlacements = Object.fromEntries(appliedGrades.map((grade) => [grade, order]));
  const categoryGradePlacements = Object.fromEntries(categories.map((categoryName) => [categoryName, { ...gradePlacements }]));
  const item = { collectionId, subject: knowledgeSystems[0], category, knowledgeSystems, categories, customTags, badge: customTags[0] || "", order, gradeScopes, gradePlacements, categoryGradePlacements, effective: data.get("effective") || "2026-10-28", syncBigScreen: data.get("syncBigScreen") === "on", exposure: existing?.exposure || 0, clicks: existing?.clicks || 0, status: "on" };
  if (existing) Object.assign(existing, item); else microCourseItems.push(item);
  microCourseItems.sort((a, b) => a.order - b.order).forEach((entry, index) => { entry.order = index + 1; });
  closeAllOverlays(); render(); toast("精选内容已加入微课 Tab");
}

function handleClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "clear-filters") { state.filters = state.route === "micro-course" ? { ...defaultFilters("micro-course"), microView: state.filters.microView || "resources" } : {}; render(); return; }
  if (action === "toggle-income-dashboard") { state.filters.incomeDashboardExpanded = !state.filters.incomeDashboardExpanded; render(); return; }
  if (action === "set-income-view") { state.filters.incomeView = target.dataset.view || "authors"; render(); return; }
  if (action === "set-workboard-view") { state.filters.workboardView = target.dataset.view || "authors"; render(); return; }
  if (action === "set-aigc-view") { state.filters.aigcView = target.dataset.view || "pipeline"; render(); return; }
  if (action === "set-micro-view") { state.filters.microView = target.dataset.view || "resources"; state.microSelectedIds = []; render(); return; }
  if (action === "open-micro-import") { openMicroImportModal(); return; }
  if (action === "download-micro-template") { const rows = microImportPreviewRows.map((row) => ({ title: collectionById(row.collectionId)?.title || row.collectionId, collectionId: row.collectionId, category: row.category, customTags: row.customTags, grade: row.grade, order: row.order, effective: row.effective, syncBigScreen: row.syncBigScreen ? "是" : "否" })); downloadCsv("微课Tab批量管理模板.csv", rows, ["合集标题", "合集 ID", "知识体系", "自定义标签", "年级", "排序", "生效时间", "是否同步大屏"]); toast("模板已下载"); return; }
  if (action === "edit-micro-resource") { openMicroResourceConfigModal(target.dataset.id); return; }
  if (action === "add-micro-category-row") { const list = $("[data-micro-category-list]"); if (list) list.insertAdjacentHTML("beforeend", microCategoryEditorRowHtml()); return; }
  if (action === "remove-micro-category-row") { const row = target.closest("[data-micro-category-row]"); const list = row?.parentElement; if (row && list && list.querySelectorAll("[data-micro-category-row]").length > 1) row.remove(); else toast("至少保留一个分类", "error"); return; }
  if (action === "add-micro-knowledge-row") { const list = $("[data-micro-knowledge-list]"); if (list) list.insertAdjacentHTML("beforeend", microKnowledgeSystemEditorRowHtml()); return; }
  if (action === "remove-micro-knowledge-row") { const row = target.closest("[data-micro-knowledge-row]"); const list = row?.parentElement; if (row && list && list.querySelectorAll("[data-micro-knowledge-row]").length > 1) row.remove(); else toast("至少保留一个知识体系", "error"); return; }
  if (action === "add-micro-custom-tag-row") { const list = $("[data-micro-custom-tag-list]"); if (list) list.insertAdjacentHTML("beforeend", microCustomTagEditorRowHtml()); return; }
  if (action === "remove-micro-custom-tag-row") { const row = target.closest("[data-micro-custom-tag-row]"); if (row) row.remove(); return; }
  if (action === "micro-batch") { openMicroBatchModal(target.dataset.batchAction); return; }
  if (action === "open-micro-category") { openMicroCategoryModal(); return; }
  if (action === "edit-micro-category") { openMicroCategoryModal(target.dataset.id); return; }
  if (action === "toggle-micro-category") { const row = microCategoryRows.find((item) => item.id === target.dataset.id); if (row) { row.enabled = !row.enabled; render(); toast(`分类已${row.enabled ? "启用" : "停用"}`); } return; }
  if (action === "move-micro-category") { moveMicroCategory(target.dataset.id, target.dataset.direction); return; }
  if (action === "delete-micro-category") { const row = microCategoryRows.find((item) => item.id === target.dataset.id); if (!row || row.type === "系统分类") return; confirmAction("确认删除分类？", `删除「${row.name}」后，已关联资源位不会被删除，但需要重新配置分类。`, () => { const index = microCategoryRows.indexOf(row); microCategoryRows.splice(index, 1); microCategoryRows.forEach((item, order) => { item.order = order + 1; }); render(); toast("分类已删除"); }); return; }
  if (action === "open-micro-automation") { openMicroAutomationModal(); return; }
  if (action === "edit-micro-automation") { openMicroAutomationModal(target.dataset.id); return; }
  if (action === "toggle-micro-automation") { const row = microAutomationRules.find((item) => item.id === target.dataset.id); if (row) { row.enabled = !row.enabled; render(); toast(`规则已${row.enabled ? "启用" : "停用"}`); } return; }
  if (action === "execute-micro-automation") { executeMicroAutomation(target.dataset.id); return; }
  if (action === "open-knowledge-graph-add") { openKnowledgeGraphAddModal(); return; }
  if (action === "fill-knowledge-graph-mock-ids") { const input = $("[data-knowledge-graph-ids]"); if (input) { input.value = knowledgeGraphMockIds.join(", "); updateKnowledgeGraphPreview(input.value); } return; }
  if (action === "add-knowledge-graph-preview-tag-row") { const list = [...document.querySelectorAll("[data-knowledge-graph-preview-tags]")].find((node) => node.dataset.knowledgeGraphPreviewTags === target.dataset.collectionId); if (list) list.insertAdjacentHTML("beforeend", knowledgeGraphTagRowHtml()); return; }
  if (action === "edit-knowledge-graph-tags") { openKnowledgeGraphTagModal(target.dataset.collectionId); return; }
  if (action === "add-knowledge-graph-tag-row") { const list = $("[data-knowledge-tag-list]"); if (list) list.insertAdjacentHTML("beforeend", knowledgeGraphTagRowHtml()); return; }
  if (action === "remove-knowledge-graph-tag-row") { const row = target.closest("[data-knowledge-tag-row]"); if (row) row.remove(); return; }
  if (action === "remove-knowledge-graph") {
    const collectionId = target.dataset.collectionId;
    const collection = knowledgeGraphCollection(collectionId);
    if (!collection) return;
    confirmAction("确认移出知识图谱？", `移出「${collection.title}」后，C 端将不再展示其图谱标签和资源入口。`, () => { const index = knowledgeGraphRows.findIndex((row) => row.collectionId === collectionId); if (index >= 0) knowledgeGraphRows.splice(index, 1); render(); toast("合集已移出知识图谱"); });
    return;
  }
  if (action === "open-public-creator") { openPublicCreatorModalV2(); return; }
  if (action === "select-public-contract") { selectPublicContract(target.dataset.contractId); return; }
  if (action === "edit-public-association") { openPublicAssociationModal(target.dataset.authorId); return; }
  if (action === "open-public-bank-modal") { openPublicBankAccountModal(target.dataset.supplierId); return; }
  if (action === "open-public-authors-modal") { openPublicAuthorsModal(target.dataset.supplierId); return; }
  if (action === "open-public-contract-modal") { openPublicContractModal(target.dataset.supplierId); return; }
  if (action === "open-public-settlements") { openPublicSettlementList(target.dataset.supplierId); return; }
  if (action === "open-public-settlement-entry") { openPublicSettlementEntryModal(target.dataset.supplierId, target.dataset.period); return; }
  if (action === "view-public-settlement") { openPublicSettlementDetail(target.dataset.supplierId, target.dataset.settlementNo); return; }
  if (action === "download-public-settlement-package") { downloadPublicSettlementPackage(target.dataset.supplierId, target.dataset.settlementNo); return; }
  if (action === "back-public-settlements") { openPublicSettlementList(target.dataset.supplierId); return; }
  if (action === "view-public-settlement-attachment") { openPublicSettlementAttachment(target.dataset.supplierId, target.dataset.settlementNo, target.dataset.attachment); return; }
  if (action === "set-public-primary") {
    const supplier = publicCreatorSuppliers.find((item) => item.id === target.dataset.supplierId);
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!supplier || !account) return;
    const oldPrimary = primaryAccountForSupplier(supplier);
    const changeText = oldPrimary ? `当前主账号为「${oldPrimary.author}」，确认后将更换为「${account.author}」。` : `确认将「${account.author}」设置为企业主账号？`;
    confirmAction("确认设置企业主账号？", `${changeText}主账号将接收并确认企业结算单。`, () => { supplier.primaryAuthorId = account.authorId; openPublicAuthorsModal(supplier.id); toast(`已将 ${account.author} 设置为企业主账号`); });
    return;
  }
  if (action === "remove-public-company-author") {
    const supplier = publicCreatorSuppliers.find((item) => item.id === target.dataset.supplierId);
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!supplier || !account) return;
    confirmAction("确认解除作者绑定？", `解除后，${account.author} 的作品及后续收入将回归个人。`, () => { detachPublicAccount(account, supplier); closeAllOverlays(); render(); toast(`已解除 ${account.author} 与企业的绑定`); });
    return;
  }
  if (action === "add-public-phone") { addPublicPhoneRow(); return; }
  if (action === "remove-public-phone") { removePublicPhoneRow(target.dataset.publicPhoneIndex); return; }
  if (action === "send-public-phone-code") { sendPublicPhoneCode(target.dataset.publicPhoneIndex); return; }
  if (action === "confirm-public-phone") { confirmPublicPhone(target.dataset.publicPhoneIndex); return; }
  if (action === "add-public-work-row") { addPublicWorkRow(); return; }
  if (action === "remove-public-work-row") { target.closest("tr")?.remove(); return; }
  if (action === "set-incentive-view") { state.filters.incentiveView = target.dataset.view || "rules"; render(); return; }
  if (action === "set-incentive-amount-range") { state.filters.incentiveAmountRange = target.dataset.range || "30"; render(); return; }
  if (action === "set-incentive-amount-series") { state.filters.incentiveAmountSeries = target.dataset.series || "all"; render(); return; }
  if (action === "clear-incentive-rule-filters") { Object.assign(state.filters, { incentiveRuleKeyword: "", incentiveRuleStatus: "", incentiveRuleAuthor: "", incentiveRuleStartDate: "", incentiveRuleEndDate: "" }); render(); return; }
  if (action === "clear-incentive-task-filters") { Object.assign(state.filters, { incentiveTaskKeyword: "", incentiveTaskStatus: "", incentiveTaskSort: "", incentiveTaskSortDirection: "desc" }); render(); return; }
  if (action === "open-new-incentive-rule") { openIncentiveRuleFormModal(); return; }
  if (action === "view-incentive-rule-detail") { openIncentiveRuleFormModal(target.dataset.ruleId, true); return; }
  if (action === "edit-incentive-rule") { openIncentiveRuleFormModal(target.dataset.ruleId); return; }
  if (action === "open-new-incentive-task") { openIncentiveTaskFormModal(); return; }
  if (action === "view-incentive-task") { openIncentiveTaskDetailModal(target.dataset.taskId); return; }
  if (action === "edit-incentive-task") { openIncentiveTaskFormModal(target.dataset.taskId); return; }
  if (action === "sort-incentive-task") { const key = target.dataset.sortKey; if (state.filters.incentiveTaskSort === key) state.filters.incentiveTaskSortDirection = state.filters.incentiveTaskSortDirection === "asc" ? "desc" : "asc"; else { state.filters.incentiveTaskSort = key; state.filters.incentiveTaskSortDirection = "desc"; } render(); return; }
  if (action === "toggle-incentive-task") {
    const row = incentiveTaskRows.find((item) => item.id === target.dataset.taskId);
    if (!row || !["进行中", "已暂停"].includes(row.status)) return;
    const next = row.status === "进行中" ? "已暂停" : "进行中";
    confirmAction(`确认${next === "已暂停" ? "暂停" : "启动"}任务？`, `任务「${row.name}」将${next === "已暂停" ? "暂停计算进度，后续可重新启动" : "恢复计算进度"}。`, () => { row.status = next; row.tone = next === "进行中" ? "blue" : ""; render(); toast(`任务已${next}`); });
    return;
  }
  if (action === "terminate-incentive-task") {
    const row = incentiveTaskRows.find((item) => item.id === target.dataset.taskId);
    if (!row) return;
    confirmAction("确认终结任务？", `任务「${row.name}」终结后不可重新启动，已达成的奖励仍按规则结算。`, () => { row.status = "已终结"; row.tone = ""; render(); toast("任务已终结"); });
    return;
  }
  if (action === "export-incentive-rules") { downloadCsv("incentive-rules.csv", incentiveRuleRows, ["规则 ID", "规则名称", "适用范围", "基础转化比例", "基础时长比例", "临时转化加成", "临时时长加成", "生效周期", "状态"]); toast("分成规则已导出"); return; }
  if (action === "toggle-aigc-line-menu") { state.aigcLineMenuOpen = !state.aigcLineMenuOpen; render(); return; }
  if (action === "toggle-aigc-line") {
    const current = aigcSelectedLines();
    if (current.length === 1 && current.includes(target.dataset.lineId)) return;
    state.filters.aigcLines = current.includes(target.dataset.lineId) ? current.filter((lineId) => lineId !== target.dataset.lineId) : [...current, target.dataset.lineId];
    render();
    return;
  }
  if (action === "view-aigc-group") { openAigcGroupDrawer(target.dataset.groupType, target.dataset.groupId); return; }
  if (action === "play-aigc-video") { openAigcVideoModal(target.dataset.videoId); return; }
  if (action === "view-aigc-video") { openAigcVideoDrawer(target.dataset.videoId); return; }
  if (action === "sort-income") {
    const key = target.dataset.sortKey;
    if (!["collections", "gross"].includes(key)) return;
    if (state.incomeSortKey === key) state.incomeSortDirection = state.incomeSortDirection === "asc" ? "desc" : "asc";
    else { state.incomeSortKey = key; state.incomeSortDirection = "desc"; }
    render();
    return;
  }
  if (action === "view-creator-diagnosis") { location.hash = `#/creator-diagnosis/${target.dataset.authorId}`; return; }
  if (action === "view-incentive-rule") { openIncentiveRuleModal(target.dataset.authorId); return; }
  if (action === "view-phone") { openPhoneModal(target.dataset.authorId); return; }
  if (action === "copy-contract-link") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account) return;
    copyText(`https://ops.ttxue.cn/contracts/${encodeURIComponent(account.authorId)}`, "合同链接已复制");
    return;
  }
  if (action === "unbind-realname") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account) return;
    confirmAction("确认解绑实名认证？", `解绑后「${account.author}」将无法继续使用当前实名认证信息，需重新完成认证。`, () => { account.verified = "pending"; render(); toast("已解绑实名认证"); });
    return;
  }
  if (action === "unbind-company") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account) return;
    openUnbindCompanyModal(account.authorId);
    return;
  }
  if (action === "complete-personal-requirement") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account) return;
    if (target.dataset.requirement === "personalVerified") account.personalVerified = true;
    if (target.dataset.requirement === "personalBank") account.personalBank = true;
    openUnbindCompanyModal(account.authorId);
    toast(target.dataset.requirement === "personalVerified" ? "已模拟完成个人实名认证" : "已模拟完成个人银行卡绑定");
    return;
  }
  if (action === "confirm-unbind-company") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account) return;
    const identity = personalIdentityStatus(account);
    if (!identity.verified || !identity.bank) { toast("请先完成个人实名认证和银行卡绑定", "error"); return; }
    const supplier = publicSupplierForAccount(account);
    const adjustment = companySettlementAdjustment(account);
    confirmAction("确认解绑公司并调整余额？", `解绑后，当前账号的作品及后续收入将回归个人。本次将从个人余额扣除 ${formatMoney(adjustment.amount)}。`, () => { detachPublicAccount(account, supplier, adjustment); render(); toast("已解绑公司，作品及后续收入已回归个人"); });
    return;
  }
  if (action === "edit-bd") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    state.bdEditingAuthorId = target.dataset.authorId;
    state.bdQuery = account?.bdOwnerId || "";
    state.bdDraftOwnerId = account?.bdOwnerId || "";
    state.bdDraftOwnerName = account?.bdOwnerName || "";
    render();
    return;
  }
  if (action === "select-bd") {
    state.bdDraftOwnerId = target.dataset.ownerId;
    state.bdDraftOwnerName = target.dataset.ownerName;
    state.bdQuery = target.dataset.ownerId;
    render();
    return;
  }
  if (action === "confirm-bd") {
    const account = creatorAccounts.find((item) => item.authorId === target.dataset.authorId);
    if (!account || !state.bdDraftOwnerId) return;
    account.bdOwnerId = state.bdDraftOwnerId;
    account.bdOwnerName = state.bdDraftOwnerName;
    state.bdEditingAuthorId = null;
    state.bdQuery = "";
    state.bdDraftOwnerId = "";
    state.bdDraftOwnerName = "";
    render();
    toast(`已将 BD 责任人设置为 ${account.bdOwnerName}`);
    return;
  }
  if (action === "cancel-bd") {
    state.bdEditingAuthorId = null;
    state.bdQuery = "";
    state.bdDraftOwnerId = "";
    state.bdDraftOwnerName = "";
    render();
    return;
  }
  if (action === "view-collection") { openCollectionDrawer(target.dataset.id); return; }
  if (action === "toggle-micro") {
    const collection = collectionById(target.dataset.id);
    const existing = microCourseItems.find((item) => item.collectionId === target.dataset.id && item.status === "on");
    if (existing) toggleMicroAssociation(target.dataset.id);
    else if (collection?.status === "on") openMicroModal(target.dataset.id);
    else toast("仅可将已上架合集加入微课 Tab", "error");
    return;
  }
  if (action === "configure-micro-grades") { openMicroGradePlacementModal(target.dataset.id); return; }
  if (action === "select-micro-grade-category") {
    const modal = target.closest(".micro-grade-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-micro-grade-category-tab]").forEach((tab) => tab.classList.toggle("is-active", tab === target));
    modal.querySelectorAll("[data-micro-grade-category-panel]").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.microGradeCategoryPanel === target.dataset.category));
    return;
  }
  if (action === "add-micro" || action === "open-add-micro") { openMicroModal(action === "add-micro" ? target.dataset.id : ""); return; }
  if (action === "view-episode") { openVideoModal(target.dataset.collectionId, Number(target.dataset.episodeIndex)); return; }
  if (action === "off-episode") { offEpisode(target.dataset.collectionId, Number(target.dataset.episodeIndex)); return; }
  if (action === "view-income-author") { openCreatorIncomeDrawer(target.dataset.authorId); return; }
  if (action === "export-workboard") {
    const view = state.filters.workboardView || "authors";
    const keyword = (state.filters.workboardKeyword || "").toLowerCase();
    const potential = state.filters[view === "authors" ? "workboardAuthorPotential" : "workboardWorkPotential"] || "";
    const exportRows = view === "authors"
      ? creatorObservationRows.filter((row) => (!keyword || [row.author, row.authorId].some((value) => value.toLowerCase().includes(keyword))) && (!potential || row.potential === potential)).map((row) => ({ author: row.author, boostTag: row.boosted ? "加广" : "", potentialLevel: row.potential, episodes: String(row.episodeStructure || `1个${row.works}集`).replace(/结构$/, ""), cadence: row.cadence, freeVideos: `${row.freeVideos} 个`, freeAvgViews: formatNumber(row.views), freeCompletion: `${row.completion}%`, interactionRate: `${(row.likeRate + row.commentRate + row.collectRate + row.danmakuRate).toFixed(1)}%`, followers7d: `${Number(row.followers7d) > 0 ? "+" : ""}${formatNumber(row.followers7d)}`, followersTotal: formatNumber(row.followersTotal), paidConversion: `${row.conversion}%`, paidCompletion: `${row.paidCompletion80}%`, conversionIncome: formatMoney(row.conversionIncome), watchTimeIncome: formatMoney(row.watchTimeIncome), joinedDays: `${row.joinedDays} 天`, firstPublishDate: row.firstPublishDate }))
      : workObservationRows.filter((row) => (!keyword || [row.title, row.author].some((value) => value.toLowerCase().includes(keyword))) && (!potential || row.potential === potential)).map((row) => ({ title: row.title, author: row.author, potential: row.potential, type: row.type, adExposure: row.adExposure, adCtr: `${row.adCtr}%`, episodes: row.episodes, bounce2s: `${row.bounce2s}%`, completion80: `${row.completion80}%`, serialRate: `${row.serialRate}%`, interactionRate: `${(row.likeRate + row.commentRate + row.collectRate + row.danmakuRate).toFixed(1)}%`, purchaseCtr: `${row.purchaseCtr}%`, attributedOrders: row.attributedOrders, gmvPerThousand: `¥${row.gmvPerThousand}`, paidCompletion80: `${row.paidCompletion80}%`, paidInteractionRate: `${row.paidInteractionRate}%`, refundRate: `${row.refundRate}%` }));
    downloadCsv("creator-workboard.csv", exportRows, view === "authors" ? ["作者", "加广标识", "潜力层级", "剧集个数", "更新频次", "视频个数", "免费平均播放量", "免费完播率", "互动率", "7日粉丝增长", "累计粉丝量", "付费转化率", "付费完播率", "转化收入", "时长收入", "入驻天数", "首发日期"] : ["作品", "作者", "潜力状态", "内容类型", "广告曝光量", "曝光点击率", "集数", "2s跳出率", "80%完播率", "连播率", "互动率", "购买点击率", "归因订单数", "千次播放GMV", "付费视频80%完播率", "付费互动率", "退费率"]);
    toast("看板明细已导出");
    return;
  }
  if (action === "export-aigc-analysis") {
    const rows = aigcFilteredRows(state.filters.aigcPeriod || "30", state.filters.aigcKeyword, state.filters.aigcResult, aigcSelectedLines()).map((row) => ({ videoId: row.videoId, title: row.title, projectId: row.projectId, projectName: row.projectName, pipelineId: row.pipelineId, pipelineName: row.pipelineName, taskId: row.taskId, owner: row.owner, creatorName: row.creatorName, reviewResult: row.reviewResult, rejectionReason: row.rejectionReason, submittedAt: row.submittedAt }));
    downloadCsv("aigc-review-analysis.csv", rows, ["视频 ID", "标题", "项目 ID", "项目名称", "产线 ID", "产线名称", "任务 ID", "责任人", "博主", "审核结果", "驳回理由", "提交日期"]);
    toast("AIGC 审核分析明细已导出");
    return;
  }
  if (action === "off-collection") { const item = collectionById(target.dataset.id); confirmAction("确认下架合集？", `下架后「${item.title}」将不再对用户展示，但历史播放和收入数据会保留。`, () => { item.status = "off"; render(); toast("合集已下架"); }); return; }
  if (action === "republish-collection") { const item = collectionById(target.dataset.id); confirmAction("确认重新上架合集？", `上架后「${item.title}」会恢复对用户展示。`, () => { item.status = "on"; render(); toast("合集已重新上架"); }); return; }
  if (action === "remove-micro") { const micro = microCourseItems.find((entry) => entry.collectionId === target.dataset.id); const item = collectionById(target.dataset.id); confirmAction("确认移出微课？", `移出后「${item.title}」会从微课 Tab 资源位移除，但合集本身仍保持当前状态。`, () => { micro.status = "off"; render(); toast("已移出微课"); }); return; }
  if (action === "republish-micro") { const micro = microCourseItems.find((entry) => entry.collectionId === target.dataset.id); const item = collectionById(target.dataset.id); if (!micro || item?.status !== "on") { toast("仅可重新上架合集本身仍在架的内容", "error"); return; } micro.status = "on"; micro.order = microCourseItems.filter((entry) => entry.status === "on").length; normalizeMicroOrders(); render(); toast("已重新上架微课"); return; }
  if (action === "micro-move") { moveMicro(target.dataset.id, target.dataset.direction, target.dataset.grade || "", target.dataset.category || ""); return; }
  if (action === "view-settlement") { openSettlementDrawer(target.dataset.id); return; }
  if (action === "open-import-settlement") { openSettlementImportModal(); return; }
  if (action === "export-income") { const incomeMonth = state.filters.incomeMonth || "2026-10"; const exportRows = incomeRows.filter((row) => !incomeMonth || row.month === incomeMonth); downloadCsv("creator-income.csv", exportRows, ["日期", "创作者", "合集", "订单数", "流水", "创作者分成", "平台服务费", "状态"]); toast("当前账期收入明细已导出"); return; }
  if (action === "export-settlement" || action === "export-all-settlements") { const exportRows = settlementRows.map((row) => ({ settlementNo: row.no, authorCount: row.authors.length, period: row.period, created: row.created, due: row.due, status: row.statusText })); downloadCsv("settlements.csv", exportRows, ["结算单号", "作者数", "结算周期", "发起时间", "应结金额", "状态"]); toast("结算单明细已导出"); return; }
  if (action === "export-collections") { downloadCsv("collections.csv", collections, ["合集ID", "合集标题", "作者", "来源", "付费", "剧集数", "播放量", "完播率", "累计收入", "状态"]); toast("合集列表已导出"); return; }
  if (action === "close-drawer" || action === "confirm-cancel") { closeAllOverlays(); return; }
  if (action === "close-modal") { $("#modal-wrap").classList.add("hidden"); state.confirmCallback = null; return; }
  if (action === "confirm-ok") { const callback = state.confirmCallback; closeAllOverlays(); if (callback) callback(); }
}

function toggleMicroAssociation(collectionId) {
  const collection = collectionById(collectionId);
  if (!collection) return;
  const existing = microCourseItems.find((item) => item.collectionId === collectionId);
  if (existing && existing.status === "on") {
    existing.status = "off";
    render();
    toast(`已取消「${collection.title}」的微课关联`);
    return;
  }
  if (existing) {
    existing.status = "on";
    existing.order = microCourseItems.filter((item) => item.status === "on").length;
  } else {
    microCourseItems.push({ collectionId, subject: "待配置", category: "待配置", order: microCourseItems.filter((item) => item.status === "on").length + 1, effective: "2026-10-28", exposure: 0, clicks: 0, status: "on" });
  }
  render();
  toast(`已将「${collection.title}」加入微课 Tab`);
}

function moveMicro(id, direction, grade = "", category = "") {
  const active = microCourseItems.filter((item) => item.status === "on").sort((a, b) => a.order - b.order);
  if (grade && category) {
    const placementActive = active.filter((item) => microPlacement(item, category, grade) > 0).sort((a, b) => microPlacement(a, category, grade) - microPlacement(b, category, grade));
    const index = placementActive.findIndex((item) => item.collectionId === id);
    const next = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || next < 0 || next >= placementActive.length) { toast(direction === "up" ? "已经是该知识体系×年级第一位" : "已经是该知识体系×年级最后一位", "error"); return; }
    const currentMap = microPlacementMap(placementActive[index]);
    const nextMap = microPlacementMap(placementActive[next]);
    [currentMap[category][grade], nextMap[category][grade]] = [nextMap[category][grade], currentMap[category][grade]];
    render(); toast(`${category} × ${grade} 排序已更新`);
    return;
  }
  const index = active.findIndex((item) => item.collectionId === id);
  const next = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || next < 0 || next >= active.length) { toast(direction === "up" ? "已经是第一位" : "已经是最后一位", "error"); return; }
  [active[index].order, active[next].order] = [active[next].order, active[index].order];
  render(); toast("展示顺序已更新");
}

function reorderMicroPlacement(id, targetId, category, grade) {
  const placementActive = microCourseItems
    .filter((item) => item.status === "on" && microPlacement(item, category, grade) > 0)
    .sort((a, b) => microPlacement(a, category, grade) - microPlacement(b, category, grade));
  const fromIndex = placementActive.findIndex((item) => item.collectionId === id);
  const targetIndex = placementActive.findIndex((item) => item.collectionId === targetId);
  if (fromIndex < 0 || targetIndex < 0 || fromIndex === targetIndex) return;
  const [dragged] = placementActive.splice(fromIndex, 1);
  placementActive.splice(placementActive.findIndex((item) => item.collectionId === targetId), 0, dragged);
  placementActive.forEach((item, index) => {
    const placements = microPlacementMap(item);
    if (!placements[category]) placements[category] = {};
    placements[category][grade] = index + 1;
  });
  render();
  toast(`${category} × ${grade} 排序已更新`);
}

function moveMicroCategory(id, direction) {
  const rows = [...microCategoryRows].sort((a, b) => a.order - b.order);
  const index = rows.findIndex((row) => row.id === id);
  const next = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || next < 0 || next >= rows.length) { toast(direction === "up" ? "已经是第一位" : "已经是最后一位", "error"); return; }
  [rows[index].order, rows[next].order] = [rows[next].order, rows[index].order];
  render(); toast("分类顺序已更新");
}

function offEpisode(collectionId, episodeIndex) {
  const item = collectionById(collectionId);
  if (!item || item.removedEpisodes.includes(episodeIndex)) return;
  const displayIndex = activeEpisodes(item).findIndex((episode) => episode.index === episodeIndex) + 1;
  const episode = item.episodesData[episodeIndex];
  confirmAction("确认移出视频？", `移出后「${episode}」将从「${item.title}」中移除，并转为免费视频。`, () => {
    item.removedEpisodes.push(episodeIndex);
    item.freeEpisodes.push(episodeIndex);
    item.episodes = Math.max(0, item.episodes - 1);
    openCollectionDrawer(collectionId);
    toast(`已移出「${item.title}」的第 ${displayIndex} 集，已转为免费视频`);
  });
}

function openVideoModal(collectionId, episodeIndex) {
  const item = collectionById(collectionId);
  const episode = item && activeEpisodes(item).find((entry) => entry.index === episodeIndex);
  if (!item || !episode) return;
  $("#modal-wrap").innerHTML = `<div class="modal video-modal"><div class="modal-head"><div><h2>${escapeHtml(episode.title)}</h2><p>${escapeHtml(item.title)} · 第 ${activeEpisodes(item).findIndex((entry) => entry.index === episodeIndex) + 1} 集 · ${escapeHtml(episode.videoId)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="video-body"><video controls autoplay muted playsinline poster="" src="video-preview.mp4"><span>当前浏览器不支持视频播放</span></video><div class="video-caption"><span>播放预览 · ${episode.duration}</span><span>近30天播放量 ${formatNumber(episode.plays30)} 次</span></div></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openAigcVideoModal(videoId) {
  const row = aigcVideoRows.find((item) => item.videoId === videoId);
  if (!row) return;
  $("#modal-wrap").innerHTML = `<div class="modal video-modal"><div class="modal-head"><div><h2>${escapeHtml(row.title)}</h2><p>AIGC 作品 · ${escapeHtml(row.videoId)} · ${escapeHtml(row.submittedAt)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="video-body"><video controls autoplay muted playsinline poster="" src="video-preview.mp4"><span>当前浏览器不支持视频播放</span></video><div class="video-caption"><span>作品播放预览</span><span>${aigcResultTag(row.reviewResult)}</span></div></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openAigcGroupDrawer(groupType, groupId) {
  const rows = aigcVideoRows.filter((row) => groupType === "blogger" ? row.creatorId === groupId : row.projectId === groupId);
  if (!rows.length) return;
  const first = rows[0];
  const title = groupType === "blogger" ? first.creatorName : first.projectName;
  const reviewed = rows.filter((row) => row.reviewResult !== "待审核").length;
  const approved = rows.filter((row) => row.reviewResult === "通过").length;
  const rejected = rows.filter((row) => row.reviewResult === "驳回").length;
  const passRate = reviewed ? (approved / reviewed * 100).toFixed(1) : "0.0";
  const completionRate = rows.length ? (reviewed / rows.length * 100).toFixed(1) : "0.0";
  const pipelineOwners = [...new Set(rows.map((row) => row.pipelineOwner))].join("、");
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>${escapeHtml(title)} · 作品清单</h2><p>${escapeHtml(groupId)} · ${aigcPeriodLabel(state.filters.aigcPeriod)} · 产线负责人：${escapeHtml(pipelineOwners)} · 共 ${rows.length} 个作品</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body"><div class="detail-grid"><div class="detail-metric"><span>提交审核</span><strong>${rows.length}</strong></div><div class="detail-metric"><span>审核通过</span><strong>${approved}</strong></div><div class="detail-metric"><span>整体通过率</span><strong>${passRate}%</strong></div><div class="detail-metric"><span>审核完成率</span><strong>${completionRate}%</strong></div></div><div class="detail-section"><div class="detail-section-head"><h4>审核作品清单</h4><span class="muted">通过 ${approved} · 驳回 ${rejected} · 待审核 ${rows.length - reviewed}</span></div><div class="table-wrap aigc-drawer-table"><table class="aigc-table"><thead><tr><th>作品</th><th>任务 ID</th><th>博主</th><th>审核结果</th><th>驳回理由</th></tr></thead><tbody>${rows.map((row) => `<tr><td><button class="aigc-work-link" data-action="play-aigc-video" data-video-id="${escapeHtml(row.videoId)}"><strong>${escapeHtml(row.title)}</strong></button><span class="table-subtext">${escapeHtml(row.videoId)}</span></td><td>${escapeHtml(row.taskId)}</td><td><strong>${escapeHtml(row.creatorName)}</strong><span class="table-subtext">${escapeHtml(row.creatorId)}</span></td><td>${aigcResultTag(row.reviewResult)}</td><td class="muted">${escapeHtml(row.rejectionReason)}</td></tr>`).join("")}</tbody></table></div></div></div>`;
  $("#overlay").classList.remove("hidden");
  $("#drawer").classList.remove("hidden");
}

function openAigcVideoDrawer(videoId) {
  const row = aigcVideoRows.find((item) => item.videoId === videoId);
  if (!row) return;
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>作品审核详情</h2><p>${escapeHtml(row.videoId)} · ${escapeHtml(row.submittedAt)}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body"><div class="detail-hero"><div class="cover cover-3">AI</div><div><h3>${escapeHtml(row.title)}</h3><p>${escapeHtml(row.creatorName)} · ${escapeHtml(row.projectName)}</p><div class="tag-row">${aigcResultTag(row.reviewResult)}<span class="type-tag source-pgc">${escapeHtml(row.pipelineName)}</span></div></div></div><div class="detail-section"><div class="detail-section-head"><h4>基础信息</h4></div><div class="aigc-detail-grid"><div><span>视频 ID</span><strong>${escapeHtml(row.videoId)}</strong></div><div><span>项目 ID</span><strong>${escapeHtml(row.projectId)}</strong></div><div><span>产线 ID</span><strong>${escapeHtml(row.pipelineId)}</strong></div><div><span>任务 ID</span><strong>${escapeHtml(row.taskId)}</strong></div><div><span>产线负责人</span><strong>${escapeHtml(row.pipelineOwner)}</strong></div><div><span>责任人</span><strong>${escapeHtml(row.owner)}</strong></div><div><span>博主</span><strong>${escapeHtml(row.creatorName)}</strong></div><div><span>提交时间</span><strong>${escapeHtml(row.submittedAt)}</strong></div></div></div><div class="detail-section"><div class="detail-section-head"><h4>审核结果</h4></div><div class="aigc-review-result"><span>当前状态</span>${aigcResultTag(row.reviewResult)}<span>审核时间</span><strong>${escapeHtml(row.reviewedAt)}</strong></div><div class="aigc-rejection-box ${row.reviewResult === "驳回" ? "is-rejected" : ""}"><span>驳回理由</span><strong>${escapeHtml(row.rejectionReason)}</strong></div></div></div>`;
  $("#overlay").classList.remove("hidden");
  $("#drawer").classList.remove("hidden");
}

function openCreatorIncomeDrawer(authorId) {
  const incomeMonth = state.filters.incomeMonth || "2026-10";
  const rows = incomeRows.filter((row) => row.authorId === authorId && (!incomeMonth || row.month === incomeMonth) && (!state.filters.incomePeriod || (state.filters.incomePeriod === "7" ? Number(row.date.slice(3)) >= 21 : true)));
  if (!rows.length) return;
  const author = rows[0].author;
  const totalOrders = rows.reduce((sum, row) => sum + row.orders, 0);
  const totalGross = rows.reduce((sum, row) => sum + row.gross, 0);
  const totalShare = rows.reduce((sum, row) => sum + row.share, 0);
  const totalRefund = rows.reduce((sum, row) => sum + row.refund, 0);
  const monthLabel = incomeMonth === "2026-09" ? "2026 年 09 月账期" : "2026 年 10 月账期";
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>创作者收入详情</h2><p>${escapeHtml(author)} · ${escapeHtml(authorId)}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body"><div class="detail-hero"><div class="avatar" style="width:58px;height:58px;font-size:18px">${escapeHtml(author.slice(0, 1))}</div><div><h3>${escapeHtml(author)}</h3><p>作者 ID：${escapeHtml(authorId)} · ${monthLabel}</p><div class="tag-row"><span class="type-tag source-pgc">收入已汇总</span></div></div></div><div class="detail-section"><div class="detail-grid"><div class="detail-metric"><span>总订单</span><strong>${formatNumber(totalOrders)}</strong></div><div class="detail-metric"><span>总收入</span><strong>${formatMoney(totalGross)}</strong></div><div class="detail-metric"><span>创作者分成</span><strong>${formatMoney(totalShare)}</strong></div><div class="detail-metric"><span>退款金额</span><strong>${formatMoney(totalRefund)}</strong></div></div></div><div class="detail-section"><div class="detail-section-head"><h4>合集收入明细</h4><span class="muted">共 ${rows.length} 个合集</span></div><div class="income-detail-list">${rows.map((row) => `<div class="income-detail-row"><div><strong>${escapeHtml(row.collection)}</strong><span>${row.date} · ${row.orders} 单</span></div><div class="income-detail-values"><span>收入 <b>${formatMoney(row.gross)}</b></span><span>分成 <b>${formatMoney(row.share)}</b></span><span>退款 <b>${formatMoney(row.refund)}</b></span></div></div>`).join("")}</div></div></div>`;
  $("#drawer").classList.remove("hidden"); $("#overlay").classList.remove("hidden");
}

function openCollectionDrawer(id) {
  const item = collectionById(id); if (!item) return;
  queueMicrotask(() => {
    const drawer = $("#drawer");
    drawer.querySelectorAll('[data-action="off-collection"], [data-action="toggle-micro"]').forEach((button) => button.remove());
    drawer.querySelectorAll('[data-action="off-episode"]').forEach((button) => { button.textContent = "移出"; });
    const summary = drawer.querySelector(".detail-section .detail-section-head .muted");
    if (summary) summary.textContent = summary.textContent.replace("下架后", "移出后");
  });
  const micro = microCourseItems.find((entry) => entry.collectionId === id && entry.status === "on");
  const episodes = activeEpisodes(item);
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>合集详情</h2><p>${item.id} · 最后更新于 ${item.updated}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body"><div class="detail-hero"><div class="cover ${item.coverClass}">${escapeHtml(item.cover)}</div><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.author)} · ${item.source} · ${item.paid ? "含付费内容" : "免费内容"}</p><div class="tag-row">${statusTag(item.status)}${micro ? '<span class="type-tag source-pgc">微课 Tab · 排名 ' + micro.order + '</span>' : ""}</div></div></div><div class="detail-section"><div class="detail-section-head"><h4>剧集列表</h4><span class="muted">共 ${item.episodes} 集 · 下架后自动重排</span></div><div class="episode-list">${episodes.map((episode, index) => `<div class="episode-row"><span class="episode-no">${String(index + 1).padStart(2, "0")}</span><div class="episode-cover ${item.coverClass}">${escapeHtml(item.cover)}</div><div class="episode-main"><div class="episode-title-line"><strong>${escapeHtml(episode.title)}</strong><span class="episode-paid ${episode.paid ? "paid" : "free"}">${episode.paid ? "付费" : "免费"}</span></div><div class="episode-meta"><span>视频 ID ${escapeHtml(episode.videoId)}</span><span>时长 ${episode.duration}</span><span>近30天播放量 ${formatNumber(episode.plays30)}</span></div></div><div class="episode-actions"><button class="btn-text" data-action="view-episode" data-collection-id="${item.id}" data-episode-index="${episode.index}">查看</button><button class="btn-text danger" data-action="off-episode" data-collection-id="${item.id}" data-episode-index="${episode.index}">下架</button></div></div>`).join("")}</div></div><div class="detail-section" style="display:flex; gap:8px; justify-content:flex-end">${item.status === "on" ? `<button class="btn btn-danger" data-action="off-collection" data-id="${item.id}">下架合集</button>` : ""}<button class="btn ${micro ? "btn-danger" : "btn-primary"}" data-action="toggle-micro" data-id="${item.id}">${micro ? "已加微课" : "加微课"}</button></div></div>`;
  $("#drawer").classList.remove("hidden"); $("#overlay").classList.remove("hidden");
}

function openPublicSettlementEntryModal(supplierId, period = "") {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) return;
  $("#modal-wrap").innerHTML = `<div class="modal public-settlement-entry-modal"><div class="modal-head"><div><h2>录入结算</h2><p>${escapeHtml(supplier.companyName)} · 人工离线结算</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="public-settlement-entry"><input type="hidden" name="supplierId" value="${escapeHtml(supplier.id)}" /><input type="hidden" name="period" value="${escapeHtml(period)}" /><div class="modal-body"><div class="public-info-note">用于补录已在线下创建完成的结算单，仅记录结算单号和结算金额，不生成账号明细。</div><div class="form-field"><label>对应账期</label><input class="field" value="${escapeHtml(period || "未指定账期")}" disabled /></div><div class="form-field"><label>人工离线结算单号<em>*</em></label><input class="field" name="settlementNo" placeholder="例如：OFFLINE-202612-001" autocomplete="off" required /><span class="form-hint">结算单号录入后不可重复。</span></div><div class="form-field"><label>结算金额（元）<em>*</em></label><input class="field" type="number" name="settlementAmount" min="0.01" step="0.01" placeholder="请输入结算金额" required /></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认录入</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openPublicSettlementList(supplierId) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) return;
  const rows = publicSettlementsForSupplier(supplierId);
  const primary = primaryAccountForSupplier(supplier);
  const rowsHtml = rows.map((row) => `<tr><td><strong class="mono">${escapeHtml(row.no)}</strong></td><td>${escapeHtml(row.period)}</td><td class="mono strong">${formatMoney(publicSettlementTotal(row))}</td><td>${statusTag(row.status === "confirmed" ? "done" : row.status === "pending" ? "pending" : "processing", row.statusText)}</td><td class="muted">${escapeHtml(row.initiatedAt)}</td><td class="action-col"><div class="row-actions action-stack"><button class="btn-text" data-action="view-public-settlement" data-supplier-id="${escapeHtml(supplier.id)}" data-settlement-no="${escapeHtml(row.no)}">查看结算单</button><button class="btn-text public-settlement-action" data-action="open-public-settlement-entry" data-supplier-id="${escapeHtml(supplier.id)}" data-period="${escapeHtml(row.period)}">录入结算</button></div></td></tr>`).join("");
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>企业结算单</h2><p>${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.enterpriseCode)}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body public-settlement-list-drawer"><div class="public-settlement-summary"><div><span>乙方收款主体</span><strong>${escapeHtml(supplier.companyName)}</strong></div><div><span>当前收款账号</span><strong>${escapeHtml((publicSupplierBankAccounts(supplier).find((item) => item.id === supplier.selectedBankAccountId) || publicSupplierBankAccounts(supplier)[0]).label)}</strong></div><div><span>主账号</span><strong>${escapeHtml(publicPrimaryAccountLabel(primary))}</strong></div></div><div class="detail-section"><div class="detail-section-head"><div><h4>电子结算单</h4><span class="muted">共 ${rows.length} 份 · 直接查看</span></div></div><div class="table-wrap public-settlement-list-table"><table><thead><tr><th>结算单号</th><th>账期月份</th><th>结算金额</th><th>打款状态</th><th>发起时间</th><th class="action-col">操作</th></tr></thead><tbody>${rowsHtml || `<tr><td colspan="6">${emptyState("暂无结算单", "该企业还没有生成电子结算单")}</td></tr>`}</tbody></table></div></div></div>`;
  $("#drawer").classList.remove("hidden"); $("#overlay").classList.remove("hidden");
}

function openPublicSettlementDetail(supplierId, settlementNo) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  const row = publicSettlementRows.find((item) => item.supplierId === supplierId && item.no === settlementNo);
  if (!supplier || !row) return;
  const primary = primaryAccountForSupplier(supplier);
  const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === supplier.selectedBankAccountId) || publicSupplierBankAccounts(supplier)[0];
  const total = publicSettlementTotal(row);
  const amountValidGmv = row.manualEntry ? "—" : formatMoney(row.authors.reduce((sum, item) => sum + item.validGmv, 0));
  const amountConversionShare = row.manualEntry ? "—" : formatMoney(row.authors.reduce((sum, item) => sum + item.conversionShare, 0));
  const amountWatchShare = row.manualEntry ? "—" : formatMoney(row.authors.reduce((sum, item) => sum + item.watchShare, 0));
  const amountRefund = row.manualEntry ? "—" : `-${formatMoney(row.authors.reduce((sum, item) => sum + item.refund, 0))}`;
  const amountRows = row.manualEntry ? `<tr><td><strong>人工离线结算</strong><span class="table-subtext mono">${escapeHtml(row.no)}</span></td><td class="mono">—</td><td class="mono">—</td><td class="mono">—</td><td class="mono">—</td><td class="mono strong">${formatMoney(row.manualAmount)}</td></tr>` : row.authors.map((author) => `<tr><td><strong>${escapeHtml(author.author)}</strong><span class="table-subtext mono">${escapeHtml(author.authorId)}</span></td><td class="mono">${formatMoney(author.validGmv)}</td><td class="mono">${formatMoney(author.conversionShare)}</td><td class="mono">${formatMoney(author.watchShare)}</td><td class="mono text-warning">-${formatMoney(author.refund)}</td><td class="mono strong">${formatMoney(author.total)}</td></tr>`).join("");
  const confirmationAccount = publicPrimaryAccountLabel(primary);
  const confirmationHtml = `<div class="public-confirmation-grid"><div><span>甲方发起结算</span><strong>${escapeHtml(row.initiatedBy.name)}</strong><small>${escapeHtml(row.initiatedBy.time)} · ${escapeHtml(row.initiatedBy.phone)}</small></div><div><span>乙方主账号确认</span><strong>${row.confirmedBy ? escapeHtml(confirmationAccount) : "待主账号确认"}</strong><small>${row.confirmedBy ? `${escapeHtml(row.confirmedBy.time)} · 联系电话：${escapeHtml(primary?.phone || row.confirmedBy.phone)}` : primary ? `主账号：${escapeHtml(confirmationAccount)}` : "请先设置企业主账号"}</small></div></div>`;
  const pendingField = (label, value) => `<div><span>${label}</span><strong class="pending-confirm">${escapeHtml(value)}</strong></div>`;
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>电子结算单</h2><p>${escapeHtml(row.no)} · ${escapeHtml(row.period)}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body public-settlement-detail-drawer"><div class="public-settlement-detail-head"><div><span class="eyebrow">结算单号</span><strong class="mono">${escapeHtml(row.no)}</strong><p>${escapeHtml(row.period)} · 发起于 ${escapeHtml(row.initiatedAt)}</p></div><span>${statusTag(row.status === "confirmed" ? "done" : row.status === "pending" ? "pending" : "processing", row.statusText)}</span></div><div class="detail-section"><div class="detail-section-head"><h4>乙方收款主体信息</h4><span class="muted">以当前企业收款资料为准</span></div><div class="aigc-detail-grid"><div><span>企业名称</span><strong>${escapeHtml(row.beneficiary.companyName)}</strong></div><div><span>企业代码</span><strong class="mono">${escapeHtml(row.beneficiary.enterpriseCode)}</strong></div><div><span>收款账号</span><strong class="mono">${escapeHtml(bankAccount.label)}</strong></div><div><span>主账号</span><strong>${escapeHtml(publicPrimaryAccountLabel(primary))}</strong></div></div></div><div class="detail-section"><div class="detail-section-head"><h4>结算金额清单</h4><span class="muted">账期：${escapeHtml(row.period)}</span></div><div class="table-wrap public-settlement-amount-table"><table><thead><tr><th>作品 / 账号</th><th>有效 GMV</th><th>转化分成</th><th>时长分成</th><th>退款扣减</th><th>账号总结算</th></tr></thead><tbody>${amountRows}</tbody><tfoot><tr><td>多个账号合计</td><td class="mono">${formatMoney(row.authors.reduce((sum, item) => sum + item.validGmv, 0))}</td><td class="mono">${formatMoney(row.authors.reduce((sum, item) => sum + item.conversionShare, 0))}</td><td class="mono">${formatMoney(row.authors.reduce((sum, item) => sum + item.watchShare, 0))}</td><td class="mono text-warning">-${formatMoney(row.authors.reduce((sum, item) => sum + item.refund, 0))}</td><td class="mono strong">${formatMoney(total)}</td></tr></tfoot></table></div></div><div class="detail-section"><div class="detail-section-head"><h4>待确认合同字段</h4><span class="muted">结算前需要补充确认</span></div><div class="aigc-detail-grid settlement-pending-grid">${pendingField("合同编号", row.contractNumber)}${pendingField("转化分成比例", row.conversionRate)}${pendingField("时长分成比例", row.watchRate)}</div></div><div class="detail-section"><div class="detail-section-head"><h4>双方确认操作记录</h4><span class="muted">主账号接收企业结算确认单</span></div>${confirmationHtml}</div><div class="detail-section"><div class="detail-section-head"><h4>附件</h4><span class="muted">页面内查看，或通过底部按钮下载全部文件</span></div><div class="public-settlement-attachments"><button class="attachment-preview-card" data-action="view-public-settlement-attachment" data-supplier-id="${escapeHtml(supplier.id)}" data-settlement-no="${escapeHtml(row.no)}" data-attachment="amount"><span class="attachment-icon">▤</span><span><strong>金额明细</strong><small>查看每个账号每日有效订单与转化分成</small></span><b>查看</b></button><button class="attachment-preview-card" data-action="view-public-settlement-attachment" data-supplier-id="${escapeHtml(supplier.id)}" data-settlement-no="${escapeHtml(row.no)}" data-attachment="invoice"><span class="attachment-icon pdf">PDF</span><span><strong>乙方电子发票 PDF</strong><small>${escapeHtml(row.invoice.code)} · 页面预览</small></span><b>查看</b></button></div></div><div class="detail-section public-settlement-back"><button class="btn" data-action="back-public-settlements" data-supplier-id="${escapeHtml(supplier.id)}">← 返回结算单列表</button><button class="btn btn-primary" data-action="download-public-settlement-package" data-supplier-id="${escapeHtml(supplier.id)}" data-settlement-no="${escapeHtml(row.no)}">↓ 下载结算单及附件</button></div></div>`;
  $("#drawer").classList.remove("hidden"); $("#overlay").classList.remove("hidden");
}

function openPublicSettlementAttachment(supplierId, settlementNo, attachment) {
  const row = publicSettlementRows.find((item) => item.supplierId === supplierId && item.no === settlementNo);
  if (!row) return;
  if (attachment === "amount") {
    const dailyRows = row.authors.flatMap((author) => author.daily.map((item) => `<tr><td>${escapeHtml(item.date)}</td><td><strong>${escapeHtml(author.author)}</strong><span class="table-subtext mono">${escapeHtml(author.authorId)}</span></td><td class="mono">${formatNumber(item.orders)}</td><td class="mono">${formatMoney(item.gmv)}</td><td class="mono strong">${formatMoney(item.share)}</td></tr>`)).join("");
    $("#modal-wrap").innerHTML = `<div class="modal public-attachment-modal"><div class="modal-head"><div><h2>金额明细</h2><p>${escapeHtml(row.no)} · ${escapeHtml(row.period)} · 每日累计口径</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="public-info-note">包含每个账号每天的累计有效订单个数、订单 GMV 和转化分成金额。</div><div class="table-wrap public-daily-detail-table"><table><thead><tr><th>日期</th><th>作品账号</th><th>累计有效订单数</th><th>订单 GMV</th><th>转化分成金额</th></tr></thead><tbody>${dailyRows}</tbody></table></div></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  } else {
    const invoice = row.invoice;
    $("#modal-wrap").innerHTML = `<div class="modal public-attachment-modal invoice-preview-modal"><div class="modal-head"><div><h2>乙方电子发票 PDF</h2><p>${escapeHtml(row.no)} · 页面预览</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="invoice-paper"><div class="invoice-paper-head"><strong>电子发票（普通发票）</strong><span>发票号码：${escapeHtml(invoice.code)}</span></div><div class="invoice-paper-title">电子发票</div><div class="invoice-paper-grid"><div><span>销售方</span><strong>天天学教育科技有限公司</strong></div><div><span>购买方</span><strong>${escapeHtml(invoice.title)}</strong></div><div><span>企业代码</span><strong class="mono">${escapeHtml(invoice.taxNo)}</strong></div><div><span>价税合计</span><strong class="invoice-amount">${formatMoney(invoice.amount)}</strong></div></div><div class="invoice-paper-foot">此页面为 Demo 发票预览，不产生真实开票或下载动作。</div></div></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  }
  $("#modal-wrap").classList.remove("hidden");
}

function openSettlementDrawer(id) {
  const row = settlementRows.find((entry) => entry.no === id); if (!row) return;
  const authorsHtml = row.authors.map((author) => {
    const maskedName = `${String(author.author).slice(0, 1)}**`;
    const maskedIdCard = `110***********${String(author.authorId).slice(-4)}`;
    const afterTax = Math.round(author.due * 0.8);
    return `<div class="settlement-author-row"><div><strong>${escapeHtml(author.author)}</strong></div><span class="mono">${escapeHtml(author.authorId)}</span><div class="settlement-realname"><span>${maskedName}</span><span>${maskedIdCard}</span></div><span class="mono">${formatMoney(author.due)}</span><span class="mono">${formatMoney(afterTax)}</span></div>`;
  }).join("");
  $("#drawer").innerHTML = `<div class="drawer-head"><div><h2>结算单明细</h2><p>${row.no} · 发起于 ${row.created}</p></div><button class="close-btn" data-action="close-drawer">×</button></div><div class="drawer-body"><div class="detail-hero"><div class="cover cover-4">¥</div><div><h3>${row.authors.length} 位创作者</h3><p>${row.period} · 共 ${row.items} 条收入记录</p><div class="tag-row">${statusTag(row.status, row.statusText)}</div></div></div><div class="detail-section"><div class="detail-section-head"><h4>创作者明细</h4><span class="muted">共 ${row.authors.length} 人</span></div><div class="settlement-author-head"><span>作者昵称</span><span>作者 ID</span><span>实名信息</span><span>结算金额</span><span>预估税后</span></div><div class="settlement-author-list">${authorsHtml}</div></div><div class="detail-section"><div class="detail-section-head"><h4>对账说明</h4></div><div style="padding:13px;border-radius:9px;background:#f8f9fc;color:var(--muted);font-size:11px;line-height:1.7">实名信息已脱敏展示；预估税后金额按结算金额的 80% 模拟计算，实际以财务核算结果为准。</div></div></div>`;
  $("#drawer").classList.remove("hidden"); $("#overlay").classList.remove("hidden");
}

function openSettlementImportModal() {
  $("#modal-wrap").innerHTML = `<div class="modal"><div class="modal-head"><div><h2>手动导入结算单</h2><p>输入结算单号后，系统会自动查询该单据的状态信息。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="settlement-import"><div class="modal-body"><div class="form-field"><label>结算单号<em>*</em></label><input class="field" name="settlementNo" placeholder="例如：ST-202610-0112" autocomplete="off" required /><span class="form-hint">导入前会校验列表中是否已存在相同结算单号。</span></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认导入</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openMicroModal(preselected = "") {
  const candidates = collections.filter((item) => item.status === "on" && !microCourseItems.some((entry) => entry.collectionId === item.id && entry.status === "on"));
  const defaultOrder = microCourseItems.filter((item) => item.status === "on").length + 1;
  const preselectedCollection = collectionById(preselected);
  const detectedSystem = preselectedCollection ? microKnowledgeSystemForCollection(preselectedCollection) : "";
  const knowledgeRows = microKnowledgeSystemEditorRowHtml(detectedSystem);
  const categoryRows = defaultMicroCategories(detectedSystem ? [detectedSystem] : []).map((category) => microCategoryEditorRowHtml(category)).join("");
  const customTagRows = microCustomTagEditorRowHtml("精选");
  $("#modal-wrap").innerHTML = `<div class="modal micro-add-modal"><div class="modal-head"><div><h2>新增微课精选</h2><p>从在架合集里选择内容加入微课 Tab。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-add"><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>选择合集<em>*</em></label><select class="field" name="collectionId" required><option value="">请选择候选合集</option>${candidates.map((item) => `<option value="${item.id}" ${preselected === item.id ? "selected" : ""}>${item.title} · ${item.author}</option>`).join("")}</select><span class="form-hint">仅展示已上架且尚未加入微课 Tab 的合集，选择后自动识别第一条知识体系。</span></div><div class="form-field full"><div class="micro-resource-config-title"><div><strong>知识体系<em>*</em></strong><span>候选项来自知识图谱一级知识点，共 8 大体系，支持添加多个。</span></div><button type="button" class="btn btn-small" data-action="add-micro-knowledge-row">＋ 添加知识体系</button></div><div class="micro-editor-list" data-micro-knowledge-list>${knowledgeRows}</div></div><div class="form-field full"><div class="micro-resource-config-title"><div><strong>自定义标签</strong><span>支持添加多个标签。</span></div><button type="button" class="btn btn-small" data-action="add-micro-custom-tag-row">＋ 添加标签</button></div><div class="micro-editor-list" data-micro-custom-tag-list>${customTagRows}</div><span class="form-hint">仅支持中英文和数字；单个标签最多 6 个字。</span></div><div class="form-field full"><div class="micro-resource-config-title"><div><strong>分类 Tab 投放<em>*</em></strong><span>候选项来自分类配置，默认选中热门及知识体系对应分类，支持添加多个。</span></div><button type="button" class="btn btn-small" data-action="add-micro-category-row">＋ 添加分类 Tab</button></div><div class="micro-editor-list" data-micro-category-list>${categoryRows}</div></div><div class="form-field full"><label>适用年级<em>*</em></label><div class="micro-category-grade-options">${microGradeCheckboxes(["通用"])}</div><span class="form-hint">支持多选；勾选“通用”代表全选 13 个年级。</span></div><div class="form-field"><label>展示排序<em>*</em></label><input class="field" type="number" min="1" max="99" name="order" value="${defaultOrder}" required /></div><div class="form-field"><label>生效时间<em>*</em></label><input class="field" type="date" name="effective" value="2026-10-28" required /></div></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认加入</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
  const addForm = document.querySelector('[data-form="micro-add"]');
  const effectiveField = addForm?.querySelector('input[name="effective"]')?.closest(".form-field");
  if (effectiveField) effectiveField.insertAdjacentHTML("afterend", '<div class="form-field full"><label class="micro-form-check"><input type="checkbox" name="syncBigScreen" /> 是否同步大屏</label><span class="form-hint">默认关闭；开启后同步到大屏展示。</span></div>');
}

function openMicroImportModal() {
  const preview = microImportPreviewRows.map((row) => { const collection = collectionById(row.collectionId); return `<tr><td><strong>${escapeHtml(collection?.title || row.collectionId)}</strong></td><td class="mono">${escapeHtml(row.collectionId)}</td><td>${escapeHtml(row.category)}</td><td>${escapeHtml(row.customTags)}</td><td>${escapeHtml(row.grade)}</td><td class="mono">${row.order}</td><td class="mono">${escapeHtml(row.effective || "2026-12-30")}</td></tr>`; }).join("");
  $("#modal-wrap").innerHTML = `<div class="modal micro-import-modal"><div class="modal-head"><div><h2>导入批量管理</h2><p class="micro-import-warning">批量导入数据将覆盖所有线上数据，请上传全量数据</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-import"><div class="modal-body"><div class="micro-import-upload"><div><strong>上传 Excel 文件</strong><span>支持 .xlsx / .xls / .csv；Demo 会按模板字段展示解析结果。</span></div><div class="micro-import-upload-actions"><button type="button" class="btn btn-small" data-action="download-micro-template">↓ 下载模板</button><label class="btn btn-small">选择文件<input type="file" name="importFile" data-micro-import-file accept=".xlsx,.xls,.csv" hidden /></label><b data-micro-import-name>尚未选择文件，当前展示模板预览</b></div></div><div class="micro-import-fields"><span>模板字段：合集标题、合集 ID、知识体系、自定义标签、年级、排序、生效时间</span><span>排序规则：同一合集可按不同年级重复配置，每个年级使用独立排序值；生效时间控制配置何时上线。</span></div><div class="table-wrap micro-import-preview"><table><thead><tr><th>合集标题</th><th>合集 ID</th><th>知识体系</th><th>自定义标签</th><th>年级</th><th>排序</th><th>生效时间</th></tr></thead><tbody>${preview}</tbody></table></div><div class="form-hint micro-import-cover-note">当前模板包含 ${microImportPreviewRows.length} 行年级配置、${new Set(microImportPreviewRows.map((row) => row.collectionId)).size} 个合集；确认后将覆盖当前线上资源位数据。</div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">确认覆盖导入</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
  const importForm = document.querySelector('[data-form="micro-import"]');
  const importFields = importForm?.querySelector(".micro-import-fields");
  if (importFields) {
    importFields.firstElementChild.textContent = "模板字段：合集标题、合集 ID、知识体系、自定义标签、年级、排序、生效时间、是否同步大屏";
    importFields.lastElementChild.textContent += "；是否同步大屏默认为否。";
  }
  const importHeader = importForm?.querySelector(".micro-import-preview thead tr");
  if (importHeader) importHeader.insertAdjacentHTML("beforeend", "<th>是否同步大屏</th>");
  importForm?.querySelectorAll(".micro-import-preview tbody tr").forEach((row, index) => {
    const cell = document.createElement("td");
    cell.textContent = microImportPreviewRows[index]?.syncBigScreen ? "是" : "否";
    row.appendChild(cell);
  });
}

function openMicroGradePlacementModal(collectionId) {
  const item = microCourseItems.find((entry) => entry.collectionId === collectionId);
  const collection = collectionById(collectionId);
  if (!item || !collection) return;
  const categories = microItemCategories(item);
  const categoryTabs = categories.map((category, index) => `<button type="button" class="micro-grade-category-tab ${index === 0 ? "is-active" : ""}" data-action="select-micro-grade-category" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("");
  const categoryPanels = categories.map((category, index) => {
    const rows = MICRO_GRADES.map((grade) => {
      const placement = `${category}::${grade}`;
      const fieldKey = encodeURIComponent(placement);
      const order = microPlacement(item, category, grade);
      return `<tr><td><label class="micro-grade-check"><input type="checkbox" name="placement" value="${escapeHtml(placement)}" data-grade-toggle="${escapeHtml(placement)}" ${order ? "checked" : ""} />${escapeHtml(grade)}</label></td><td><input class="field micro-grade-order" type="number" min="1" max="99" name="order_${escapeHtml(fieldKey)}" data-grade-order="${escapeHtml(fieldKey)}" value="${order || ""}" placeholder="排序" ${order ? "" : "disabled"} /></td><td><span class="micro-grade-preview" data-grade-preview="${escapeHtml(fieldKey)}">${order ? `C 端第 ${order} 位` : "未配置"}</span></td></tr>`;
    }).join("");
    return `<div class="micro-grade-category-panel ${index === 0 ? "is-active" : ""}" data-micro-grade-category-panel="${escapeHtml(category)}"><div class="micro-grade-table-wrap"><table class="micro-grade-table"><thead><tr><th>适用年级</th><th>排序值</th><th>效果回显</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }).join("");
  $("#modal-wrap").innerHTML = `<div class="modal micro-grade-modal"><div class="modal-head"><div><h2>配置分类 × 年级排序</h2><p>${escapeHtml(collection.title)} · ${escapeHtml(collection.id)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-grade-placement" data-collection-id="${escapeHtml(collectionId)}"><div class="modal-body"><div class="micro-grade-intro"><strong>按分类 × 年级组合维护排序</strong><span>切换分类 Tab 后，分别配置该分类在各年级 C 端列表中的排序位置。</span></div><div class="micro-grade-category-tabs">${categoryTabs}</div>${categoryPanels}<div class="form-hint">例如：热门 × 三年级填 1、科学启蒙 × 三年级填 5，保存后同一剧集会在两个分类 Tab 的三年级列表中展示在不同位置。</div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">保存组合排序</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function microCategoryEditorRowHtml(category = "") {
  return `<div class="micro-editor-row" data-micro-category-row><select class="field" name="microCategory" required>${microCategoryOptions(category, false)}</select><button type="button" class="btn-text danger" data-action="remove-micro-category-row">移除</button></div>`;
}

function microKnowledgeSystemEditorRowHtml(system = "") {
  return `<div class="micro-editor-row" data-micro-knowledge-row><select class="field" name="knowledgeSystem" data-micro-knowledge-system required>${microKnowledgeSystemOptions(system)}</select><button type="button" class="btn-text danger" data-action="remove-micro-knowledge-row">移除</button></div>`;
}

function microCustomTagEditorRowHtml(tag = "") {
  return `<div class="micro-editor-row" data-micro-custom-tag-row><input class="field" name="customTag" value="${escapeHtml(tag)}" placeholder="例如：重点推荐" maxlength="6" pattern="[A-Za-z0-9\u4e00-\u9fff]{1,6}" /><button type="button" class="btn-text danger" data-action="remove-micro-custom-tag-row">移除</button></div>`;
}

function openMicroResourceConfigModal(collectionId) {
  const item = microCourseItems.find((entry) => entry.collectionId === collectionId);
  const collection = collectionById(collectionId);
  if (!item || !collection) return;
  const knowledgeSystems = microItemKnowledgeSystems(item);
  const categories = microItemCategories(item);
  const customTags = microItemCustomTags(item);
  const knowledgeRows = (knowledgeSystems.length ? knowledgeSystems : [""]).map((system) => microKnowledgeSystemEditorRowHtml(system)).join("");
  const categoryRows = (categories.length ? categories : [""]).map((category) => microCategoryEditorRowHtml(category)).join("");
  const customTagRows = (customTags.length ? customTags : [""]).map((tag) => microCustomTagEditorRowHtml(tag)).join("");
  $("#modal-wrap").innerHTML = `<div class="modal micro-resource-config-modal"><div class="modal-head"><div><h2>编辑微课展示配置</h2><p>${escapeHtml(collection.title)} · ${escapeHtml(collection.id)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-resource-config" data-collection-id="${escapeHtml(collectionId)}"><div class="modal-body"><div class="micro-resource-config-section"><div class="micro-resource-config-title"><div><strong>知识体系</strong><span>支持配置多个知识体系，保存后在资源位列表换行展示。</span></div><button type="button" class="btn btn-small" data-action="add-micro-knowledge-row">＋ 添加知识体系</button></div><div class="micro-editor-list" data-micro-knowledge-list>${knowledgeRows}</div></div><div class="micro-resource-config-section"><div class="micro-resource-config-title"><div><strong>自定义标签</strong><span>支持配置多个标签，保存后在列表中逐行展示。</span></div><button type="button" class="btn btn-small" data-action="add-micro-custom-tag-row">＋ 添加标签</button></div><div class="micro-editor-list" data-micro-custom-tag-list>${customTagRows}</div></div><div class="micro-resource-config-section"><div class="micro-resource-config-title"><div><strong>分类 Tab 投放</strong><span>候选项来自分类配置，支持配置多个分类 Tab。</span></div><button type="button" class="btn btn-small" data-action="add-micro-category-row">＋ 添加分类 Tab</button></div><div class="micro-editor-list" data-micro-category-list>${categoryRows}</div></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">保存配置</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openMicroBatchModal(batchAction) {
  const ids = (state.microSelectedIds || []).filter((id) => microCourseItems.some((item) => item.collectionId === id));
  if (!ids.length) { toast("请先选择资源位", "error"); return; }
  const labels = { publish: "批量上架", remove: "批量移出", category: "批量设置分类", sort: "批量排序" };
  const body = batchAction === "category" ? `<div class="form-field"><label>目标分类<em>*</em></label><select class="field" name="category" required>${microCategoryOptions("", false)}</select></div>` : batchAction === "sort" ? `<div class="form-field"><label>起始排序值<em>*</em></label><input class="field" type="number" min="1" name="startOrder" value="1" required /><span class="form-hint">按当前选择顺序依次编号。</span></div>` : `<div class="micro-batch-summary"><strong>已选择 ${ids.length} 个资源位</strong><span>${ids.map((id) => escapeHtml(collectionById(id)?.title || id)).join("、")}</span></div><p class="form-hint">${batchAction === "publish" ? "仅合集本身处于上架状态的内容会恢复到微课 Tab。" : "移出后内容仍保留在资源池，可随时重新上架。"}</p>`;
  $("#modal-wrap").innerHTML = `<div class="modal micro-batch-modal"><div class="modal-head"><div><h2>${labels[batchAction]}</h2><p>对已选择的资源位统一执行运营操作。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-batch" data-batch-action="${batchAction}"><div class="modal-body">${body}</div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">确认${labels[batchAction]}</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openMicroCategoryModal(id = "") {
  const row = microCategoryRows.find((item) => item.id === id) || { id: "", name: "", enabled: true, gradeScopes: ["通用"] };
  const selectedGrades = row.gradeScopes?.length ? row.gradeScopes : ["通用"];
  const selectedGradeOptions = selectedGrades.includes("通用") ? MICRO_CATEGORY_GRADES : selectedGrades;
  const gradeOptions = MICRO_CATEGORY_GRADES.map((grade) => `<label class="micro-category-grade-option"><input type="checkbox" name="gradeScope" value="${escapeHtml(grade)}" ${selectedGradeOptions.includes(grade) ? "checked" : ""} /><span>${escapeHtml(grade)}</span></label>`).join("");
  $("#modal-wrap").innerHTML = `<div class="modal micro-config-modal"><div class="modal-head"><div><h2>${id ? "编辑分类" : "新建分类"}</h2><p>分类用于配置微课 Tab 顶部的动态内容分组。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-category"><div class="modal-body"><input type="hidden" name="id" value="${escapeHtml(row.id)}" /><div class="form-grid"><div class="form-field full"><label>分类名称<em>*</em></label><input class="field" name="name" value="${escapeHtml(row.name)}" placeholder="例如：寒假专题" required /></div><div class="form-field full"><label>应用年级<em>*</em></label><div class="micro-category-grade-options">${gradeOptions}</div><span class="form-hint">支持多选；默认通用。选择具体年级后，该分类仅在对应年级展示。</span></div><div class="form-field full"><label>标题图</label><input class="field" type="file" name="titleImageFile" accept="image/*" /><span class="form-hint">可选；配置后 C 端优先展示标题图，未配置时展示分类名称。${row.titleImage ? `当前已配置：${escapeHtml(row.titleImage)}` : ""}</span></div></div><label class="micro-form-check"><input type="checkbox" name="enabled" ${row.enabled ? "checked" : ""} /> 发布到 C 端分类导航</label></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">保存分类</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openMicroAutomationModal(id = "") {
  const row = microAutomationRules.find((item) => item.id === id) || { id: "", name: "", enabled: true, conditions: { status: "在架", paidType: "不限", category: "全部分类", minCompletion: 70 }, limit: 6, sortBy: "近7日播放量", sortDirection: "desc", updatedAt: "", lastRunAt: "尚未执行" };
  const categoryOptions = `<option value="全部分类" ${row.conditions.category === "全部分类" ? "selected" : ""}>全部分类</option>${microCategoryOptions(row.conditions.category, false)}`;
  $("#modal-wrap").innerHTML = `<div class="modal micro-config-modal"><div class="modal-head"><div><h2>${id ? "编辑自动化规则" : "新建自动化规则"}</h2><p>规则可按合集状态、付费类型、分类和完播率自动补充资源位。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="micro-automation"><div class="modal-body"><input type="hidden" name="id" value="${escapeHtml(row.id)}" /><div class="form-field"><label>规则名称<em>*</em></label><input class="field" name="name" value="${escapeHtml(row.name)}" placeholder="例如：高完播率内容自动补位" required /></div><div class="form-grid"><div class="form-field"><label>合集状态</label><select class="field" name="conditionStatus"><option ${row.conditions.status === "在架" ? "selected" : ""}>在架</option><option ${row.conditions.status === "全部" ? "selected" : ""}>全部</option></select></div><div class="form-field"><label>付费类型</label><select class="field" name="paidType"><option ${row.conditions.paidType === "不限" ? "selected" : ""}>不限</option><option ${row.conditions.paidType === "免费" ? "selected" : ""}>免费</option><option ${row.conditions.paidType === "付费" ? "selected" : ""}>付费</option></select></div><div class="form-field"><label>内容分类</label><select class="field" name="conditionCategory">${categoryOptions}</select></div><div class="form-field"><label>最低完播率（%）</label><input class="field" type="number" min="0" max="100" name="minCompletion" value="${row.conditions.minCompletion}" /></div><div class="form-field"><label>资源位上限</label><input class="field" type="number" min="1" max="50" name="limit" value="${row.limit}" /></div><div class="form-field"><label>排序字段</label><select class="field" name="sortBy"><option ${row.sortBy === "近7日播放量" ? "selected" : ""}>近7日播放量</option><option ${row.sortBy === "完播率" ? "selected" : ""}>完播率</option><option ${row.sortBy === "更新时间" ? "selected" : ""}>更新时间</option></select></div><div class="form-field"><label>排序方向</label><select class="field" name="sortDirection"><option value="desc" ${row.sortDirection === "desc" ? "selected" : ""}>从高到低</option><option value="asc" ${row.sortDirection === "asc" ? "selected" : ""}>从低到高</option></select></div></div><label class="micro-form-check"><input type="checkbox" name="enabled" ${row.enabled ? "checked" : ""} /> 保存后启用规则</label></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">保存规则</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function executeMicroAutomation(id) {
  const rule = microAutomationRules.find((item) => item.id === id);
  if (!rule || !rule.enabled) return;
  const existingIds = new Set(microCourseItems.filter((item) => item.status === "on").map((item) => item.collectionId));
  let candidates = collections.filter((item) => (rule.conditions.status === "全部" || item.status === "on") && (rule.conditions.paidType === "不限" || (rule.conditions.paidType === "付费" ? item.paid : !item.paid)) && (rule.conditions.category === "全部分类" || microCourseItems.find((entry) => entry.collectionId === item.id)?.category === rule.conditions.category) && item.completion >= rule.conditions.minCompletion);
  const direction = rule.sortDirection === "asc" ? -1 : 1;
  candidates = candidates.sort((a, b) => { const metric = (item) => rule.sortBy === "完播率" ? item.completion : rule.sortBy === "更新时间" ? Date.parse(item.updated) : item.plays; return (metric(b) - metric(a)) * direction; }).slice(0, rule.limit);
  let added = 0;
  candidates.forEach((collection) => {
    let item = microCourseItems.find((entry) => entry.collectionId === collection.id);
    if (!item) { item = { collectionId: collection.id, subject: "待配置", category: rule.conditions.category === "全部分类" ? "待配置" : rule.conditions.category, order: 999, gradePlacements: {}, effective: "2026-10-28", exposure: 0, clicks: 0, status: "on" }; microCourseItems.push(item); added += 1; }
    else if (item.status !== "on") { item.status = "on"; added += 1; }
  });
  normalizeMicroOrders();
  rule.lastRunAt = "2026-12-24 15:20";
  rule.updatedAt = rule.lastRunAt;
  render();
  toast(`规则执行完成，已${added ? `补充 ${added} 个内容` : "检查现有内容"}并重新编号`);
}

function openIncentiveRuleFormModal(ruleId = "", readonly = false) {
  const row = incentiveRuleRows.find((item) => item.id === ruleId) || { id: "", name: "", scope: "", baseConversion: 25, baseWatch: 25, bonusConversion: 0, bonusWatch: 0, startDate: "2026-12-01", endDate: "2026-12-31", status: "待生效" };
  const title = readonly ? "分成规则详情" : ruleId ? "编辑分成规则" : "新增分成规则";
  const disabled = readonly ? "disabled" : "";
  const field = (label, name, value, type = "text", required = false) => `<div class="form-field"><label>${label}${required ? "<em>*</em>" : ""}</label><input class="field" type="${type}" name="${name}" value="${escapeHtml(value)}" ${required ? "required" : ""} ${disabled} /></div>`;
  $("#modal-wrap").innerHTML = `<div class="modal incentive-form-modal"><div class="modal-head"><div><h2>${title}</h2><p>${readonly ? `${escapeHtml(row.id)} · 当前配置仅供查看` : "基础比例与临时加成分别配置，活动结束后恢复基础比例。"}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="incentive-rule"><div class="modal-body"><input type="hidden" name="id" value="${escapeHtml(row.id)}" />${field("规则名称", "name", row.name, "text", true)}${field("适用作者 / 圈层", "scope", row.scope, "text", true)}<div class="form-grid"><div class="form-field"><label>基础转化分成<em>*</em></label><input class="field" type="number" min="0" max="100" name="baseConversion" value="${row.baseConversion}" ${disabled} required /><span class="form-hint">可归因转化订单 GMV 的比例</span></div><div class="form-field"><label>基础时长分成<em>*</em></label><input class="field" type="number" min="0" max="100" name="baseWatch" value="${row.baseWatch}" ${disabled} required /><span class="form-hint">单日 GMV × 观看时长占比的比例</span></div><div class="form-field"><label>临时转化加成</label><input class="field" type="number" min="0" max="100" name="bonusConversion" value="${row.bonusConversion}" ${disabled} /></div><div class="form-field"><label>临时时长加成</label><input class="field" type="number" min="0" max="100" name="bonusWatch" value="${row.bonusWatch}" ${disabled} /></div>${field("生效日期", "startDate", row.startDate, "date", true)}${field("结束日期", "endDate", row.endDate, "date")}</div><div class="form-field"><label>规则状态</label><select class="field" name="status" ${disabled}><option ${row.status === "已生效" ? "selected" : ""}>已生效</option><option ${row.status === "进行中" ? "selected" : ""}>进行中</option><option ${row.status === "待生效" ? "selected" : ""}>待生效</option><option ${row.status === "已停用" ? "selected" : ""}>已停用</option></select></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">关闭</button>${readonly ? "" : `<button class="btn btn-primary" type="submit">保存规则</button>`}</div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openIncentiveTaskFormModal(taskId = "") {
  const row = incentiveTaskRows.find((item) => item.id === taskId) || { id: "", name: "", scope: "", target: "", progress: "0%", progressValue: 0, reward: 0, period: "12/01 - 12/31", status: "进行中" };
  const [periodStart, periodEnd] = row.period.split(" - ");
  const startDate = row.startDate || `2026-${(periodStart || "12/01").replace("/", "-")}`;
  const endDate = row.endDate || `2026-${(periodEnd || "12/31").replace("/", "-")}`;
  $("#modal-wrap").innerHTML = `<div class="modal incentive-form-modal"><div class="modal-head"><div><h2>${taskId ? "编辑激励任务" : "新建激励任务"}</h2><p>${taskId ? `${escapeHtml(row.id)} · 修改后立即更新列表` : "任务奖励独立于分成核算，可与分成同时发放。"}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="incentive-task"><div class="modal-body"><input type="hidden" name="id" value="${escapeHtml(row.id)}" /><div class="form-grid"><div class="form-field full"><label>任务名称<em>*</em></label><input class="field" name="name" value="${escapeHtml(row.name)}" required /></div><div class="form-field"><label>任务 ID</label><input class="field mono" name="displayId" value="${escapeHtml(row.id || "保存后自动生成")}" ${taskId ? "disabled" : "placeholder=保存后自动生成"} /></div><div class="form-field"><label>适用作者 / 圈层</label><input class="field" name="scope" value="${escapeHtml(row.scope)}" /></div><div class="form-field full"><label>达成条件<em>*</em></label><input class="field" name="target" value="${escapeHtml(row.target)}" required /></div><div class="form-field"><label>当前进度</label><input class="field" name="progress" value="${escapeHtml(row.progress)}" /></div><div class="form-field"><label>进度百分比</label><input class="field" type="number" min="0" max="100" name="progressValue" value="${row.progressValue}" /></div><div class="form-field"><label>奖励金额（元）<em>*</em></label><input class="field" type="number" min="0" name="reward" value="${row.reward}" required /></div><div class="form-field"><label>任务状态</label><select class="field" name="status"><option ${row.status === "进行中" ? "selected" : ""}>进行中</option><option ${row.status === "已暂停" ? "selected" : ""}>已暂停</option><option ${row.status === "待启动" ? "selected" : ""}>待启动</option><option ${row.status === "已发放" ? "selected" : ""}>已发放</option><option ${row.status === "已终结" ? "selected" : ""}>已终结</option></select></div>${field("开始日期", "startDate", startDate, "date", true)}${field("结束日期", "endDate", endDate, "date", true)}</div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">保存任务</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openIncentiveTaskDetailModal(taskId) {
  const row = incentiveTaskRows.find((item) => item.id === taskId);
  if (!row) return;
  $("#modal-wrap").innerHTML = `<div class="modal incentive-detail-modal"><div class="modal-head"><div><h2>${escapeHtml(row.name)}</h2><p>${escapeHtml(row.id)} · 激励任务详情</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="incentive-detail-status"><span class="incentive-status ${row.tone}">${escapeHtml(row.status)}</span><strong>${formatMoney(row.reward)}</strong><span>达成后一次性发放</span></div><div class="aigc-detail-grid"><div><span>适用范围</span><strong>${escapeHtml(row.scope)}</strong></div><div><span>任务周期</span><strong>${escapeHtml(row.period)}</strong></div><div><span>达成条件</span><strong>${escapeHtml(row.target)}</strong></div><div><span>当前进度</span><strong>${escapeHtml(row.progress)}（${row.progressValue}%）</strong></div></div><div class="incentive-detail-progress"><span>完成进度</span><i><b style="width:${Math.min(100, row.progressValue)}%"></b></i></div></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function confirmAction(title, text, callback) {
  state.confirmCallback = callback;
  $("#modal-wrap").innerHTML = `<div class="modal"><div class="confirm-body"><div class="confirm-icon">!</div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></div><div class="modal-foot"><button class="btn" data-action="confirm-cancel">取消</button><button class="btn btn-primary" data-action="confirm-ok">确认操作</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openPhoneModal(authorId) {
  const account = creatorAccounts.find((item) => item.authorId === authorId);
  if (!account) { toast("未找到该作者的手机号", "error"); return; }
  $("#modal-wrap").innerHTML = `<div class="modal phone-modal"><div class="modal-head"><div><h2>查看手机号</h2><p>${escapeHtml(account.author)} · ${escapeHtml(account.authorId)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="phone-info"><span>登录手机号</span><strong class="phone-display">${escapeHtml(account.phone)}</strong></div><p class="form-hint">该手机号为 Demo mock 数据，仅用于运营查看演示。</p></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openPublicAssociationModal(authorId) {
  const account = creatorAccounts.find((item) => item.authorId === authorId);
  if (!account) return;
  const supplier = publicSupplierForAccount(account);
  $("#modal-wrap").innerHTML = `<div class="modal public-association-modal"><div class="modal-head"><div><h2>修改关联作者</h2><p>${escapeHtml(account.enterprise)} · ${escapeHtml(account.authorId)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="public-association"><input type="hidden" name="authorId" value="${escapeHtml(account.authorId)}" /><div class="modal-body"><div class="public-info-note">当前关联手机号：${escapeHtml(account.phone)}。填写新手机号后，将解除当前手机号与企业的关系，并切换为新手机号。</div><div class="form-field"><label>新的登录手机号<em>*</em></label><input class="field" type="tel" name="creatorPhone" data-public-phone data-public-phone-index="association" placeholder="请输入新的手机号" maxlength="11" required /><div class="public-phone-result" data-public-phone-result="association">请输入手机号查询</div></div>${supplier ? `<div class="form-hint">关联企业：${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.enterpriseCode)}</div>` : ""}</div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">确认修改</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openUnbindCompanyModal(authorId) {
  const account = creatorAccounts.find((item) => item.authorId === authorId);
  if (!account) return;
  const identity = personalIdentityStatus(account);
  const adjustment = companySettlementAdjustment(account);
  const statusRow = (label, key, done) => `<div class="personal-check-row"><div><strong>${label}</strong><span>${done ? "已完成" : `需${label}`}</span></div>${done ? '<span class="status-tag status-on">已完成</span>' : `<button class="btn btn-small" data-action="complete-personal-requirement" data-author-id="${escapeHtml(account.authorId)}" data-requirement="${key}">去完成</button>`}</div>`;
  const periodText = adjustment.periods.length ? adjustment.periods.map((item) => `${item.period.replace("2026-", "")} 账期 ${formatMoney(item.amount)}`).join("、") : "暂无已公司结算账期";
  $("#modal-wrap").innerHTML = `<div class="modal public-management-modal unbind-company-modal"><div class="modal-head"><div><h2>解绑公司</h2><p>${escapeHtml(account.author)} · ${escapeHtml(account.enterprise)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="public-info-note">解绑前需要确认个人身份信息。解绑完成后，当前账号的作品及后续收入将回归个人。</div><div class="personal-check-list"><div class="personal-check-title">个人身份校验</div>${statusRow("个人实名认证", "personalVerified", identity.verified)}${statusRow("个人银行卡", "personalBank", identity.bank)}</div><div class="balance-adjustment-card"><div><span>当前个人余额</span><strong>${formatMoney(account.personalBalance || 0)}</strong></div><div><span>已公司结算待扣除</span><strong class="text-warning">-${formatMoney(adjustment.amount)}</strong></div><div><span>解绑后个人余额</span><strong>${formatMoney((account.personalBalance || 0) - adjustment.amount)}</strong></div><p>涉及账期：${escapeHtml(periodText)}</p></div></div><div class="modal-foot"><button class="btn" data-action="close-modal">取消</button><button class="btn btn-danger" data-action="confirm-unbind-company" data-author-id="${escapeHtml(account.authorId)}" ${identity.verified && identity.bank ? "" : "disabled"}>确认解绑</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function detachPublicAccount(account, supplier = publicSupplierForAccount(account), adjustment = companySettlementAdjustment(account)) {
  const association = `${account.author}（${account.authorId}）`;
  if (supplier) supplier.associatedAuthors = supplier.associatedAuthors.filter((value) => value !== association);
  if (supplier?.primaryAuthorId === account.authorId) supplier.primaryAuthorId = "";
  const deductionAmount = Number(adjustment.amount || 0);
  account.personalBalance = Number(account.personalBalance || 0) - deductionAmount;
  account.balanceAdjustments = account.balanceAdjustments || [];
  if (deductionAmount > 0) account.balanceAdjustments.unshift({ id: `ADJ-1230-${Date.now()}`, type: "公司结算回退", amount: -deductionAmount, company: supplier?.companyName || account.enterprise, periods: adjustment.periods, created: "2026-12-11" });
  account.enterprise = "个人主体";
  account.creatorType = "private";
  const identity = personalIdentityStatus(account);
  account.personalVerified = identity.verified;
  account.personalBank = identity.bank;
  account.verified = identity.verified ? "done" : "pending";
  account.bank = identity.bank ? "done" : "pending";
  account.contract = "pending";
  account.bdOwnerId = "";
  account.bdOwnerName = "";
  ["publicEnterpriseCode", "publicSupplierId", "publicBankAccountId", "publicBankAccount", "publicContractStatus", "publicContractType", "publicContractNumber", "publicContractConfig"].forEach((key) => delete account[key]);
}

function openPublicBankAccountModal(supplierId) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) return;
  const selectedBankAccountId = supplier.selectedBankAccountId || publicSupplierBankAccounts(supplier)[0].id;
  const options = publicSupplierBankAccounts(supplier).map((account) => `<option value="${escapeHtml(account.id)}" ${account.id === selectedBankAccountId ? "selected" : ""}>${escapeHtml(account.label)}</option>`).join("");
  $("#modal-wrap").innerHTML = `<div class="modal public-management-modal"><div class="modal-head"><div><h2>切换收款号</h2><p>${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.enterpriseCode)}</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="public-bank-account"><div class="modal-body"><div class="public-info-note">切换后，该企业下已绑定作者的收款账号会同步更新。</div><div class="form-field"><label>收款央行账号<em>*</em></label><select class="field" name="bankAccountId" required>${options}</select></div></div><input type="hidden" name="supplierId" value="${escapeHtml(supplier.id)}" /><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">保存收款号</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function openPublicAuthorsModal(supplierId) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) return;
  const accounts = publicAccountsForSupplier(supplier);
  const primary = primaryAccountForSupplier(supplier);
  const authorRows = accounts.length ? accounts.map((account) => {
    const isPrimary = primary?.authorId === account.authorId;
    return `<div class="public-binding-row"><div><strong>${escapeHtml(account.author)} ${isPrimary ? '<span class="primary-account-badge">主账号</span>' : ""}</strong><span>${escapeHtml(account.authorId)} · ${escapeHtml(account.phone)}</span><small>真实姓名：${escapeHtml(account.realName || "待实名")}</small><small>${isPrimary ? "负责接收并确认企业结算单" : "普通关联作者账号"}</small></div><div class="public-binding-actions">${isPrimary ? '<span class="primary-account-current">已是主账号</span>' : `<button type="button" class="btn-text primary-account-action" data-action="set-public-primary" data-supplier-id="${escapeHtml(supplier.id)}" data-author-id="${escapeHtml(account.authorId)}">设为主账号</button>`}<button type="button" class="btn-text danger" data-action="remove-public-company-author" data-supplier-id="${escapeHtml(supplier.id)}" data-author-id="${escapeHtml(account.authorId)}">解除绑定</button></div></div>`;
  }).join("") : `<div class="public-empty-state">当前企业暂无绑定作者账号</div>`;
  const primaryHint = primary ? `当前主账号：${primary.author} · ${primary.authorId}` : "当前未设置主账号，结算单暂不能由企业主账号确认";
  $("#modal-wrap").innerHTML = `<div class="modal public-management-modal"><div class="modal-head"><div><h2>修改绑定作者</h2><p>${escapeHtml(supplier.companyName)} · 支持解除或增加绑定手机号</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="primary-account-note"><strong>企业主账号</strong><span>${escapeHtml(primaryHint)}</span></div><div class="public-binding-list">${authorRows}</div><form data-form="public-company-association"><input type="hidden" name="supplierId" value="${escapeHtml(supplier.id)}" /><div class="form-field"><label>增加绑定手机号</label><input class="field" type="tel" name="creatorPhone" data-public-phone data-public-phone-index="company" placeholder="请输入已注册作者手机号" maxlength="11" /><div class="public-phone-result" data-public-phone-result="company">请输入手机号查询</div><div class="public-code-row"><input class="field" type="text" name="creatorPhoneCode" inputmode="numeric" maxlength="6" placeholder="验证码" /><button class="btn-text" type="button" data-action="send-public-phone-code" data-public-phone-index="company">获取验证码</button></div><span class="public-code-hint" data-public-code-hint="company">需验证码校验</span></div><button class="btn btn-small btn-primary" type="submit">增加绑定</button></form></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">完成</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
  updatePublicPhoneMatch("company", "");
}

function openPublicContractModal(supplierId) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) return;
  const account = publicAccountsForSupplier(supplier)[0];
  const config = supplier.publicContractConfig || account?.publicContractConfig || { transferShare: 25, watchShare: 25, entrySubsidy: 0, authorizedWorks: [] };
  const works = config.authorizedWorks?.length ? `<div class="public-contract-work-list">${config.authorizedWorks.map((work) => `<div><span>${escapeHtml(work.project || "—")}</span><span>${escapeHtml(work.title || "—")}</span><span>${work.videos || 0} 个视频</span></div>`).join("")}</div>` : `<div class="public-empty-state">暂无授权作品清单</div>`;
  $("#modal-wrap").innerHTML = `<div class="modal public-management-modal public-contract-modal"><div class="modal-head"><div><h2>合同规则</h2><p>${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.publicContractNumber || account?.publicContractNumber || "模板合同")}</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="aigc-detail-grid"><div><span>合同类型</span><strong>${escapeHtml(supplier.publicContractType === "custom" ? "自定义合同" : "模版合同")}</strong></div><div><span>合同编号</span><strong>${escapeHtml(supplier.publicContractNumber || account?.publicContractNumber || "模板合同")}</strong></div><div><span>转发分成</span><strong>${config.transferShare || 0}%</strong></div><div><span>时长分成</span><strong>${config.watchShare || 0}%</strong></div><div><span>入驻补贴</span><strong>${formatMoney(config.entrySubsidy || 0)}</strong></div><div><span>合同状态</span><strong>${escapeHtml(supplier.publicContractStatus || account?.publicContractStatus || "待签署")}</strong></div></div><div class="incentive-modal-section"><div class="incentive-modal-section-head"><h4>授权作品清单</h4><span>共 ${config.authorizedWorks?.length || 0} 项</span></div>${works}</div></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function publicSupplierPreviewHtml(supplier) {
  if (!supplier) return `<div class="public-empty-state">请选择供应商后查询企业信息</div>`;
  const authors = supplier.associatedAuthors.length ? supplier.associatedAuthors.map((author) => `<span class="public-author-chip">${escapeHtml(author)}</span>`).join("") : `<span class="muted">暂无关联创作者账号，将进入新增入驻流程</span>`;
  const bankAccounts = publicSupplierBankAccounts(supplier);
  const selectedBankAccountId = supplier.selectedBankAccountId || bankAccounts[0].id;
  const bankAccountOptions = bankAccounts.map((account) => `<option value="${escapeHtml(account.id)}" ${account.id === selectedBankAccountId ? "selected" : ""}>${escapeHtml(account.label)}</option>`).join("");
  return `<div class="public-supplier-summary"><div><span>公司名称</span><strong>${escapeHtml(supplier.companyName)}</strong></div><div><span>企业代码</span><strong class="mono">${escapeHtml(supplier.enterpriseCode)}</strong></div><div class="public-bank-account-field"><span>收款央行账号</span><select class="field public-bank-account-select" name="bankAccountId" data-public-bank-account="${escapeHtml(supplier.id)}" aria-label="收款央行账号">${bankAccountOptions}</select></div><div><span>平台入驻状态</span><strong class="${supplier.platformStatus === "已入驻" ? "text-success" : "text-warning"}">${escapeHtml(supplier.platformStatus)}</strong></div><div class="public-supplier-associated"><span>已关联创作者账号</span><div>${authors}</div></div><div><span>对公合同状态</span><strong>${escapeHtml(supplier.publicContractStatus || "待签署")}</strong></div></div>`;
}

function publicSupplierBankAccounts(supplier) {
  if (Array.isArray(supplier?.bankAccounts) && supplier.bankAccounts.length) return supplier.bankAccounts;
  return [{ id: `${supplier?.id || "supplier"}-BANK-001`, label: supplier?.centralBankAccount || "—" }];
}

function publicPhoneRowHtml(index, phone = "") {
  return `<tr data-public-phone-row="${index}"><td><input class="field" type="tel" name="creatorPhone" data-public-phone data-public-phone-index="${index}" value="${escapeHtml(phone)}" placeholder="请输入手机号" maxlength="11" /><div class="public-code-row"><input class="field" type="text" name="creatorPhoneCode" data-public-phone-code inputmode="numeric" maxlength="6" placeholder="验证码" /><button class="btn-text" type="button" data-action="send-public-phone-code" data-public-phone-index="${index}">获取验证码</button><button class="btn-text primary-account-action" type="button" data-action="confirm-public-phone" data-public-phone-index="${index}">确认</button></div><span class="public-code-hint" data-public-code-hint="${index}">需验证码校验</span></td><td><div class="public-phone-result" data-public-phone-result="${index}">请输入手机号查询</div></td><td><label class="primary-choice"><input type="radio" name="primaryAuthorIndex" value="${index}" ${index === 0 ? "checked" : ""} /> 设为主账号</label>${index === 0 ? `<span class="primary-account-warning">主账号将收到企业总体的对账单</span>` : ""}</td><td><button class="btn-text danger" type="button" data-action="remove-public-phone" data-public-phone-index="${index}">移除</button></td></tr>`;
}

function publicContractOptionsHtml(query = "") {
  const keyword = String(query).trim().toLowerCase();
  const rows = publicContractCandidates.filter((item) => !keyword || `${item.name} ${item.number}`.toLowerCase().includes(keyword));
  return rows.length ? rows.map((item) => `<button type="button" class="public-contract-option" data-action="select-public-contract" data-contract-id="${escapeHtml(item.id)}"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.number)}</span></button>`).join("") : `<div class="public-contract-empty">未找到匹配合同</div>`;
}

function showPublicContractOptions(query = "") {
  const options = document.querySelector("[data-contract-options]");
  if (!options) return;
  options.innerHTML = publicContractOptionsHtml(query);
  options.classList.remove("hidden");
}

function selectPublicContract(contractId) {
  const contract = publicContractCandidates.find((item) => item.id === contractId);
  const picker = document.querySelector("[data-public-contract-picker]");
  if (!contract || !picker) return;
  const search = picker.querySelector("[data-contract-search]");
  const hidden = picker.querySelector("[data-contract-number]");
  const options = picker.querySelector("[data-contract-options]");
  if (search) search.value = `${contract.name} · ${contract.number}`;
  if (hidden) hidden.value = contract.number;
  if (options) options.classList.add("hidden");
}

function publicWorkRowHtml() {
  return `<tr><td><input class="field" name="workProject" placeholder="项目 ID / 名称" /></td><td><input class="field" name="workTitle" placeholder="作品名称" /></td><td><input class="field" type="number" name="workVideos" min="0" placeholder="0" /></td><td><button class="btn-text danger" type="button" data-action="remove-public-work-row">移除</button></td></tr>`;
}

function openPublicCreatorModal() {
  const supplierOptions = publicCreatorSuppliers.map((supplier) => `<option value="${supplier.id}">${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.enterpriseCode)} · ${escapeHtml(supplier.platformStatus)}</option>`).join("");
  $("#modal-wrap").innerHTML = `<div class="modal corporate-creator-modal"><div class="modal-head"><div><h2>新增对公创作者</h2><p>先选择供应商，再配置对公合同与关联创作者账号。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="public-creator"><div class="modal-body"><section class="public-step"><div class="public-step-title"><b>1</b><div><strong>选择候选供应商</strong><span>展示公司名称和企业代码</span></div></div><select class="field public-supplier-select" name="supplierId" data-public-supplier required><option value="">请选择可用供应商</option>${supplierOptions}</select><div id="public-supplier-preview">${publicSupplierPreviewHtml(null)}</div></section><section class="public-step"><div class="public-step-title"><b>2</b><div><strong>企业与入驻信息</strong><span>选中供应商后自动查询回显</span></div></div><div class="public-info-note">如企业已入驻，将显示已关联作者账号；如尚未入驻，则按新增入驻流程继续配置。</div></section><section class="public-step"><div class="public-step-title"><b>3</b><div><strong>配置签约合同</strong><span>合同参数将同步到对公合同记录</span></div></div><div class="public-contract-type"><label><input type="radio" name="contractType" data-public-contract-type value="template" checked /> 模版合同</label><label><input type="radio" name="contractType" data-public-contract-type value="custom" /> 自定义合同</label></div><div class="public-contract-template" data-public-contract-template><div class="form-grid"><div class="form-field"><label>A 转发分成（%）<em>*</em></label><input class="field" type="number" name="transferShare" min="0" max="100" value="25" required /></div><div class="form-field"><label>B 时长分成（%）<em>*</em></label><input class="field" type="number" name="watchShare" min="0" max="100" value="25" required /></div><div class="form-field"><label>C 入驻补贴（元）</label><input class="field" type="number" name="entrySubsidy" min="0" max="500000" value="0" /></div></div><div class="form-field"><label>D 授权作品清单</label><div class="public-work-table-wrap"><table class="public-work-table"><thead><tr><th>项目</th><th>作品名称</th><th>视频数量</th><th></th></tr></thead><tbody data-public-work-list>${publicWorkRowHtml()}</tbody></table></div><button class="btn btn-small" type="button" data-action="add-public-work-row">＋ 增加作品</button></div></div><div class="public-contract-custom hidden" data-public-contract-custom><div class="form-field"><label>合同编号<em>*</em></label><input class="field" name="contractNumber" placeholder="请输入自定义合同编号" /></div><div class="form-grid"><div class="form-field"><label>A 转发分成（%）<em>*</em></label><input class="field" type="number" name="customTransferShare" min="0" max="100" value="25" /></div><div class="form-field"><label>B 时长分成（%）<em>*</em></label><input class="field" type="number" name="customWatchShare" min="0" max="100" value="25" /></div><div class="form-field"><label>C 入驻补贴（元）</label><input class="field" type="number" name="customEntrySubsidy" min="0" max="500000" value="0" /></div></div><span class="form-hint">自定义合同也需要配置分成比例，且 A + B 不能超过 100%。</span></div></section><section class="public-step"><div class="public-step-title"><b>4</b><div><strong>关联作者账号</strong><span>输入手机号实时查询作者 ID、账号状态和已上传视频数量；可选择一个企业主账号</span></div></div><div class="public-phone-table-wrap"><table class="public-phone-table"><thead><tr><th>登录手机号 / 验证码</th><th>账号状态</th><th>主账号</th><th></th></tr></thead><tbody data-public-phone-list>${publicPhoneRowHtml(0)}</tbody></table></div><button class="btn btn-small" type="button" data-action="add-public-phone">＋ 增加手机号</button></section><section class="public-step public-confirm-step"><div class="public-step-title"><b>5</b><div><strong>确认新增入驻</strong><span>确认后将把企业信息同步到作者跟进列表，并将银行卡显示为 —</span></div></div></section></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认新增入驻</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
  document.querySelectorAll("[data-public-supplier] option[value]").forEach((option) => {
    const supplier = publicCreatorSuppliers.find((item) => item.id === option.value);
    if (supplier) option.textContent = `${supplier.companyName} · ${supplier.enterpriseCode}`;
  });
  updatePublicSupplierPreview("");
  updatePublicPhoneMatch(0, "");
}

function openPublicCreatorModalV2() {
  const supplierOptions = publicCreatorSuppliers.map((supplier) => `<option value="${supplier.id}">${escapeHtml(supplier.companyName)} · ${escapeHtml(supplier.enterpriseCode)} · ${escapeHtml(supplier.platformStatus)}</option>`).join("");
  const templateContract = `<div class="public-contract-template" data-public-contract-template><div class="form-grid"><div class="form-field"><label>A 转发分成（%）<em>*</em></label><input class="field" type="number" name="transferShare" data-public-share-input="template" min="0" max="100" value="25" required /></div><div class="form-field"><label>B 时长分成（%）<em>*</em></label><input class="field" type="number" name="watchShare" data-public-share-input="template" min="0" max="100" value="25" required /></div><div class="form-field"><label>C 入驻补贴（元）</label><input class="field" type="number" name="entrySubsidy" min="0" max="500000" value="0" /></div></div><div class="public-share-validation" data-public-share-validation></div><div class="form-field"><label>D 授权作品清单</label><div class="public-work-table-wrap"><table class="public-work-table"><thead><tr><th>项目</th><th>作品名称</th><th>视频数量</th><th></th></tr></thead><tbody data-public-work-list>${publicWorkRowHtml()}</tbody></table></div><button class="btn btn-small" type="button" data-action="add-public-work-row">＋ 增加作品</button></div></div>`;
  const customContract = `<div class="public-contract-custom hidden" data-public-contract-custom><div class="form-field"><label>合同编号<em>*</em></label><div class="public-contract-picker" data-public-contract-picker><input class="field" type="search" data-contract-search placeholder="搜索合同名称或编号" autocomplete="off" /><input type="hidden" name="contractNumber" data-contract-number /><div class="public-contract-options hidden" data-contract-options>${publicContractOptionsHtml()}</div></div></div><div class="form-grid"><div class="form-field"><label>A 转发分成（%）<em>*</em></label><input class="field" type="number" name="customTransferShare" data-public-share-input="custom" min="0" max="100" value="25" /></div><div class="form-field"><label>B 时长分成（%）<em>*</em></label><input class="field" type="number" name="customWatchShare" data-public-share-input="custom" min="0" max="100" value="25" /></div></div><div class="public-share-validation" data-public-share-validation></div></div>`;
  $("#modal-wrap").innerHTML = `<div class="modal corporate-creator-modal"><div class="modal-head"><div><h2>新增对公创作者</h2><p>先选择供应商，再配置对公合同与关联创作者账号。</p></div><button class="close-btn" data-action="close-modal">×</button></div><form data-form="public-creator"><div class="modal-body"><section class="public-step"><div class="public-step-title"><b>1</b><div><strong>选择候选供应商</strong><span>展示公司名称和企业代码</span></div></div><select class="field public-supplier-select" name="supplierId" data-public-supplier required><option value="">请选择可用供应商</option>${supplierOptions}</select><div id="public-supplier-preview">${publicSupplierPreviewHtml(null)}</div></section><section class="public-step"><div class="public-step-title"><b>2</b><div><strong>企业与入驻信息</strong><span>选中供应商后自动查询回显</span></div></div><div class="public-info-note">如企业已入驻，将显示已关联作者账号；如尚未入驻，则按新增入驻流程继续配置。</div></section><section class="public-step"><div class="public-step-title"><b>3</b><div><strong>配置签约合同</strong><span>合同参数将同步到对公合同记录</span></div></div><div class="public-contract-type"><label><input type="radio" name="contractType" data-public-contract-type value="template" checked /> 模版合同</label><label><input type="radio" name="contractType" data-public-contract-type value="custom" /> 自定义合同</label></div>${templateContract}${customContract}</section><section class="public-step"><div class="public-step-title"><b>4</b><div><strong>关联作者账号</strong><span>输入手机号实时查询作者 ID、账号状态和已上传视频数量；可选择一个企业主账号</span></div></div><div class="public-phone-table-wrap"><table class="public-phone-table"><thead><tr><th>登录手机号 / 验证码</th><th>账号状态</th><th>主账号</th><th></th></tr></thead><tbody data-public-phone-list>${publicPhoneRowHtml(0)}</tbody></table></div><button class="btn btn-small" type="button" data-action="add-public-phone">＋ 增加手机号</button></section><section class="public-step public-confirm-step"><div class="public-step-title"><b>5</b><div><strong>确认新增入驻</strong><span>确认后将把企业信息同步到作者跟进列表，并将银行卡显示为 —</span></div></div></section></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit">确认新增入驻</button></div></form></div>`;
  $("#modal-wrap").classList.remove("hidden");
  document.querySelectorAll("[data-public-supplier] option[value]").forEach((option) => {
    const supplier = publicCreatorSuppliers.find((item) => item.id === option.value);
    if (supplier) option.textContent = `${supplier.companyName} · ${supplier.enterpriseCode}`;
  });
  updatePublicSupplierPreview("");
  updatePublicPhoneMatch(0, "");
}

function updatePublicSupplierPreview(supplierId) {
  const node = $("#public-supplier-preview");
  if (!node) return;
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  node.innerHTML = publicSupplierPreviewHtml(supplier);
  const steps = document.querySelectorAll(".corporate-creator-modal .public-step");
  if (steps[1]) steps[1].classList.add("hidden");
  const isNewSupplier = supplier?.platformStatus === "尚未入驻";
  if (steps[2]) steps[2].classList.toggle("hidden", !isNewSupplier);
  if (steps[3]) steps[3].classList.toggle("hidden", !isNewSupplier);
  if (steps[4]) steps[4].classList.toggle("hidden", !isNewSupplier);
  const contractType = document.querySelector("[data-public-contract-type]:checked")?.value || "template";
  togglePublicContractType(isNewSupplier ? contractType : "template");
  const submitButton = document.querySelector("[data-form=\"public-creator\"] button[type=\"submit\"]");
  if (submitButton) submitButton.disabled = !isNewSupplier;
}

function updatePublicSupplierBankAccount(supplierId, bankAccountId) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier || !publicSupplierBankAccounts(supplier).some((item) => item.id === bankAccountId)) return;
  supplier.selectedBankAccountId = bankAccountId;
  updatePublicSupplierPreview(supplierId);
}

function updatePublicPhoneMatch(index, rawPhone) {
  const node = document.querySelector(`[data-public-phone-result="${index}"]`);
  if (!node) return;
  node.innerHTML = publicPhoneStatusHtml(rawPhone);
}

function resetPublicPhoneVerification(index, rawPhone) {
  const row = document.querySelector(`[data-public-phone-row="${index}"]`);
  if (!row) return;
  row.dataset.publicPhoneConfirmed = "false";
  row.dataset.publicPhoneConflict = "false";
  const result = row.querySelector(`[data-public-phone-result="${index}"]`);
  const hint = row.querySelector(`[data-public-code-hint="${index}"]`);
  const confirmButton = row.querySelector(`[data-action="confirm-public-phone"]`);
  if (result) result.innerHTML = rawPhone.trim() ? "请填写验证码并点击确认" : "请输入手机号查询";
  if (hint) hint.textContent = "需验证码校验";
  if (confirmButton) { confirmButton.disabled = false; confirmButton.textContent = "确认"; }
}

function confirmPublicPhone(index) {
  const row = document.querySelector(`[data-public-phone-row="${index}"]`);
  if (!row) return;
  const form = row.closest("form");
  const phone = String(row.querySelector("[data-public-phone]")?.value || "").replace(/\s/g, "");
  const code = String(row.querySelector('[name="creatorPhoneCode"]')?.value || "").trim();
  const hint = row.querySelector(`[data-public-code-hint="${index}"]`);
  const result = row.querySelector(`[data-public-phone-result="${index}"]`);
  const supplierId = form?.querySelector("[data-public-supplier]")?.value || "";
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  if (!supplier) { toast("请先选择候选供应商", "error"); return; }
  if (!/^1\d{10}$/.test(phone)) { if (hint) hint.textContent = "请填写有效的 11 位手机号"; toast("请先输入有效的 11 位手机号", "error"); return; }
  if (code !== PUBLIC_SMS_CODE) { if (hint) hint.textContent = "验证码无效，请重新输入"; toast("验证码校验失败，请输入 Demo 验证码 123456", "error"); return; }
  const matched = publicPhoneDirectory[phone];
  const account = matched?.authorId ? creatorAccounts.find((item) => item.authorId === matched.authorId) : null;
  const boundSupplier = account ? publicSupplierForAccount(account) : null;
  const boundEnterprise = boundSupplier?.companyName || (account && account.enterprise !== "个人主体" ? account.enterprise : "");
  const boundToOtherCompany = Boolean(account && boundEnterprise && (boundSupplier ? boundSupplier.id !== supplier.id : boundEnterprise !== supplier.companyName));
  if (boundToOtherCompany) {
    row.dataset.publicPhoneConfirmed = "false";
    row.dataset.publicPhoneConflict = "true";
    if (result) result.innerHTML = `<span class="pending-confirm">该账号已绑定企业：${escapeHtml(boundEnterprise)}，不可使用，请更换作者账号</span>`;
    if (hint) hint.textContent = "请更换作者账号";
    const confirmButton = row.querySelector(`[data-action="confirm-public-phone"]`);
    if (confirmButton) { confirmButton.disabled = true; confirmButton.textContent = "不可使用"; }
    toast("该手机号已绑定其他企业，请更换作者账号", "error");
    return;
  }
  row.dataset.publicPhoneConfirmed = "true";
  row.dataset.publicPhoneConflict = "false";
  updatePublicPhoneMatch(index, phone);
  if (hint) hint.textContent = "验证码校验通过";
  const confirmButton = row.querySelector(`[data-action="confirm-public-phone"]`);
  if (confirmButton) { confirmButton.disabled = true; confirmButton.textContent = "已确认"; }
  toast("手机号验证通过，已查询账号状态");
}

function sendPublicPhoneCode(index) {
  const row = document.querySelector(`[data-public-phone-row="${index}"]`);
  const input = row?.querySelector("[data-public-phone]") || document.querySelector(`[data-public-phone-index="${index}"]`);
  const hint = row?.querySelector(`[data-public-code-hint="${index}"]`) || document.querySelector(`[data-public-code-hint="${index}"]`);
  const phone = String(input?.value || "").replace(/\s/g, "");
  if (!/^1\d{10}$/.test(phone)) { toast("请先输入有效的 11 位手机号", "error"); return; }
  if (hint) hint.textContent = "验证码已发送（Demo：123456）";
  toast("验证码已发送");
}

function togglePublicContractType(type) {
  const template = $("[data-public-contract-template]");
  const custom = $("[data-public-contract-custom]");
  if (!template || !custom) return;
  const shareLimit = { transferShare: 60, watchShare: 25, customTransferShare: 60, customWatchShare: 25 };
  template.classList.toggle("hidden", type !== "template");
  custom.classList.toggle("hidden", type !== "custom");
  template.querySelectorAll("input").forEach((input) => { input.disabled = type !== "template"; input.required = type === "template" && ["transferShare", "watchShare"].includes(input.name); if (shareLimit[input.name]) input.max = shareLimit[input.name]; });
  custom.querySelectorAll("input").forEach((input) => { input.disabled = type !== "custom"; input.required = type === "custom" && input.type !== "hidden" && ["customTransferShare", "customWatchShare"].includes(input.name); if (shareLimit[input.name]) input.max = shareLimit[input.name]; });
  updatePublicShareValidation((type === "custom" ? custom : template).closest("form"));
}

function updatePublicShareValidation(form, transferValue = null, watchValue = null) {
  if (!form) return "valid";
  const custom = form.querySelector('[data-public-share-input="custom"]:not(:disabled)');
  const activeSection = custom ? custom.closest("[data-public-contract-custom]") : form.querySelector("[data-public-contract-template]");
  const node = activeSection?.querySelector("[data-public-share-validation]");
  if (!node) return "valid";
  const transferName = custom ? "customTransferShare" : "transferShare";
  const watchName = custom ? "customWatchShare" : "watchShare";
  const transfer = transferValue === null ? Number(form.querySelector(`[name="${transferName}"]`)?.value || 0) : Number(transferValue);
  const watch = watchValue === null ? Number(form.querySelector(`[name="${watchName}"]`)?.value || 0) : Number(watchValue);
  const commonTransfer = [0, 25, 35, 50, 60].includes(transfer);
  const commonWatch = [0, 25].includes(watch);
  node.className = "public-share-validation";
  if (transfer > 60 || watch > 25 || transfer < 0 || watch < 0 || transfer + watch > 100) {
    node.textContent = "分成比例超出平台规则，请重新调整";
    node.classList.add("is-error");
    return "blocked";
  }
  if (!commonTransfer || !commonWatch) {
    node.textContent = "当前不是常用分成比例，请再次确认数值与合同完全一致。";
    node.classList.add("is-warning");
    return "warning";
  }
  node.textContent = "";
  return "valid";
}

function addPublicPhoneRow() {
  const list = $("[data-public-phone-list]");
  if (!list) return;
  const index = Math.max(-1, ...[...list.querySelectorAll("[data-public-phone-row]")].map((row) => Number(row.dataset.publicPhoneRow))) + 1;
  list.insertAdjacentHTML("beforeend", publicPhoneRowHtml(index));
  updatePublicPhoneMatch(index, "");
}

function removePublicPhoneRow(index) {
  const list = $("[data-public-phone-list]");
  const row = list?.querySelector(`[data-public-phone-row="${index}"]`);
  if (!list || !row) return;
  if (list.querySelectorAll("tr").length === 1) { const input = row.querySelector("input"); if (input) input.value = ""; updatePublicPhoneMatch(index, ""); return; }
  row.remove();
}

function addPublicWorkRow() {
  const list = $("[data-public-work-list]");
  if (list) list.insertAdjacentHTML("beforeend", publicWorkRowHtml());
}

function openIncentiveRuleModal(authorId) {
  const account = creatorAccounts.find((item) => item.authorId === authorId);
  if (!account) return;
  const rule = incentiveRuleForAuthor(authorId);
  const tasks = incentiveTasksForAuthor(account);
  const effectiveConversion = rule.baseConversion + rule.bonusConversion;
  const effectiveWatch = rule.baseWatch + rule.bonusWatch;
  const source = rule.id === "RULE-1230-001" ? "作者专属规则" : rule.id === "RULE-1230-002" ? "作者圈层规则" : "平台默认规则";
  const taskContent = tasks.length ? `<div class="incentive-modal-task-list">${tasks.map((task) => `<div class="incentive-modal-task"><div><strong>${escapeHtml(task.name)}</strong><span>${escapeHtml(task.target)} · ${escapeHtml(task.period)}</span></div><div><b>${formatMoney(task.reward)}</b><span class="incentive-status ${task.tone}">${escapeHtml(task.status)}</span></div></div>`).join("")}</div>` : `<div class="incentive-modal-empty">当前没有匹配的临时激励任务</div>`;
  $("#modal-wrap").innerHTML = `<div class="modal incentive-rule-modal"><div class="modal-head"><div><h2>${escapeHtml(account.author)} · 激励规则</h2><p>${escapeHtml(account.authorId)} · 当前生效配置</p></div><button class="close-btn" data-action="close-modal">×</button></div><div class="modal-body"><div class="incentive-modal-rule-head"><div><strong>${escapeHtml(rule.name)}</strong><span>${source} · ${escapeHtml(rule.period)}</span></div><span class="incentive-status ${rule.tone}">${escapeHtml(rule.status)}</span></div><div class="incentive-rate-grid"><div><span>转化分成比例</span><strong>${effectiveConversion}%</strong><small>基础 ${rule.baseConversion}%${rule.bonusConversion ? ` + 临时加成 ${rule.bonusConversion}%` : ""}</small></div><div><span>时长分成比例</span><strong>${effectiveWatch}%</strong><small>基础 ${rule.baseWatch}%${rule.bonusWatch ? ` + 临时加成 ${rule.bonusWatch}%` : ""}</small></div></div><div class="incentive-modal-section"><div class="incentive-modal-section-head"><h4>可叠加激励任务</h4><span>奖励独立于分成发放</span></div>${taskContent}</div></div><div class="modal-foot"><button class="btn btn-primary" data-action="close-modal">关闭</button></div></div>`;
  $("#modal-wrap").classList.remove("hidden");
}

function closeAllOverlays() {
  $("#drawer").classList.add("hidden"); $("#overlay").classList.add("hidden"); $("#modal-wrap").classList.add("hidden"); state.confirmCallback = null;
}

function toast(message, type = "success") {
  const node = document.createElement("div"); node.className = `toast ${type === "error" ? "error" : ""}`; node.textContent = message; $("#toast-stack").appendChild(node); setTimeout(() => node.remove(), 2800);
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function createCsvBlob(rows, headers) {
  const keys = Object.keys(rows[0] || {});
  const lines = [headers.join(","), ...rows.map((row) => keys.map((key) => `"${String(row[key] ?? "").replace(/"/g, '""')}"`).join(","))];
  return new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
}

function wrapPdfLine(value, maxLength = 38) {
  const text = String(value ?? "");
  if (!text) return [""];
  const chars = Array.from(text);
  const lines = [];
  for (let index = 0; index < chars.length; index += maxLength) lines.push(chars.slice(index, index + maxLength).join(""));
  return lines;
}

function createImagePdfBlob(lines) {
  const canvas = document.createElement("canvas");
  const width = 1500;
  const lineHeight = 48;
  const padding = 82;
  const wrappedLines = lines.flatMap((line) => wrapPdfLine(line));
  canvas.width = width;
  canvas.height = Math.max(900, padding * 2 + wrappedLines.length * lineHeight);
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#26324d";
  context.font = "700 42px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  context.fillText(wrappedLines.shift() || "电子结算单", padding, padding + 10);
  context.strokeStyle = "#d9deeb";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(padding, padding + 38);
  context.lineTo(width - padding, padding + 38);
  context.stroke();
  context.fillStyle = "#3c465f";
  context.font = "26px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  wrappedLines.forEach((line, index) => context.fillText(line, padding, padding + 94 + index * lineHeight));

  const data = canvas.toDataURL("image/jpeg", 0.94).split(",")[1];
  const jpegBytes = Uint8Array.from(atob(data), (character) => character.charCodeAt(0));
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let byteLength = 0;
  const append = (value) => {
    const chunk = value instanceof Uint8Array ? value : encoder.encode(value);
    chunks.push(chunk);
    byteLength += chunk.length;
  };
  const appendObject = (number, body) => {
    offsets[number] = byteLength;
    append(`${number} 0 obj\n${body}\nendobj\n`);
  };
  append("%PDF-1.4\n%\n");
  appendObject(1, "<< /Type /Catalog /Pages 2 0 R >>");
  appendObject(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  appendObject(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
  offsets[4] = byteLength;
  append(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
  append(jpegBytes);
  append("\nendstream\nendobj\n");
  const pageWidth = 595;
  const pageHeight = 842;
  const scale = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
  const imageWidth = Math.round(canvas.width * scale);
  const imageHeight = Math.round(canvas.height * scale);
  const imageX = Math.round((pageWidth - imageWidth) / 2);
  const imageY = Math.round((pageHeight - imageHeight) / 2);
  const content = `q ${imageWidth} 0 0 ${imageHeight} ${imageX} ${imageY} cm /Im0 Do Q`;
  appendObject(5, `<< /Length ${encoder.encode(content).length} >>\nstream\n${content}\nendstream`);
  const xrefOffset = byteLength;
  append(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((number) => `${String(offsets[number]).padStart(10, "0")} 00000 n `).join("\n")}\ntrailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
  return new Blob(chunks, { type: "application/pdf" });
}

function publicSettlementPdfLines(row, bankAccount, primary) {
  const total = publicSettlementTotal(row);
  const lines = [
    "电子结算单",
    `结算单号：${row.no}`,
    `账期：${row.period}`,
    `打款状态：${row.statusText}`,
    "",
    "乙方收款主体信息",
    `企业名称：${row.beneficiary.companyName}`,
    `企业代码：${row.beneficiary.enterpriseCode}`,
    `收款账号：${bankAccount?.label || "—"}`,
    `乙方主账号：${publicPrimaryAccountLabel(primary)}`,
    "",
    "结算金额清单",
    "作品 / 账号 | 有效 GMV | 转化分成 | 时长分成 | 退款扣减 | 账号总结算"
  ];
  row.authors.forEach((author) => lines.push(`${author.author} ${author.authorId} | ${formatMoney(author.validGmv)} | ${formatMoney(author.conversionShare)} | ${formatMoney(author.watchShare)} | -${formatMoney(author.refund)} | ${formatMoney(author.total)}`));
  lines.push(`多个账号合计：${formatMoney(total)}`, "", "合同字段", `合同编号：${row.contractNumber}`, `转化分成比例：${row.conversionRate}`, `时长分成比例：${row.watchRate}`, "", "双方确认操作记录", `甲方发起：${row.initiatedBy.name} · ${row.initiatedBy.time} · ${row.initiatedBy.phone}`);
  lines.push(row.confirmedBy ? `乙方确认：${publicPrimaryAccountLabel(primary)} · ${row.confirmedBy.time} · ${primary?.phone || row.confirmedBy.phone}` : "乙方确认：待主账号确认");
  return lines;
}

function publicInvoicePdfLines(row) {
  const invoice = row.invoice;
  return [
    "电子发票（普通发票）",
    `发票号码：${invoice.code}`,
    "",
    `销售方：天天学教育科技有限公司`,
    `购买方：${invoice.title}`,
    `企业代码：${invoice.taxNo}`,
    `价税合计：${formatMoney(invoice.amount)}`,
    "",
    "本文件为 Demo 电子发票示例，仅用于产品流程演示。"
  ];
}

function downloadPublicSettlementPackage(supplierId, settlementNo) {
  const supplier = publicCreatorSuppliers.find((item) => item.id === supplierId);
  const row = publicSettlementRows.find((item) => item.supplierId === supplierId && item.no === settlementNo);
  if (!supplier || !row) return;
  const primary = primaryAccountForSupplier(supplier);
  const bankAccount = publicSupplierBankAccounts(supplier).find((item) => item.id === supplier.selectedBankAccountId) || publicSupplierBankAccounts(supplier)[0];
  const dailyRows = row.authors.flatMap((author) => author.daily.map((item) => ({
    date: item.date,
    author: author.author,
    authorId: author.authorId,
    orders: item.orders,
    gmv: item.gmv,
    conversionShare: item.share
  })));
  const downloads = [
    { filename: `${row.no}-电子结算单.pdf`, blob: createImagePdfBlob(publicSettlementPdfLines(row, bankAccount, primary)) },
    { filename: `${row.no}-金额明细.csv`, blob: createCsvBlob(dailyRows, ["日期", "作品账号", "账号 ID", "累计有效订单数", "订单 GMV", "转化分成金额"]) },
    { filename: `${row.no}-乙方电子发票.pdf`, blob: createImagePdfBlob(publicInvoicePdfLines(row)) }
  ];
  downloads.forEach((item, index) => setTimeout(() => downloadBlob(item.filename, item.blob), index * 180));
  toast("已开始下载电子结算单、金额明细和乙方电子发票");
}

function downloadCsv(filename, rows, headers) {
  const blob = createCsvBlob(rows, headers);
  const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
}

init();
