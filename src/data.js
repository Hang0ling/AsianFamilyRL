import familyHorizontal from '../素材/东亚家庭横.png';
import familyVertical from '../素材/东亚家庭.png';
import motherAsset from '../素材/聪慧的妈妈.png';
import fatherAsset from '../素材/理性的爸爸.png';
import daughterAsset from '../素材/听话的女儿.png';
import sonAsset from '../素材/听话的儿子.png';
import dogAsset from '../素材/听话的狗.png';
import bannerAsset from '../素材/横幅.png';
import arrowAsset from '../素材/箭头.png';
import geneAsset from '../素材/基因.png';
import melonSeedAsset from '../素材/瓜子.png';
import playbookAsset from '../素材/宝典.png';
import diaryAsset from '../素材/日记.png';
import reportCardAsset from '../素材/成绩单.png';
import coinsAsset from '../素材/零钱.png';
import handgunAsset from '../素材/手枪.png';
import blackboardAsset from '../素材/黑板.png';
import shovelAsset from '../素材/铁锹.png';
import wrongAsset from '../素材/错.png';
import chatgptAsset from '../素材/ChatGPT.png';
import claudeAsset from '../素材/Claude.png';
import geminiAsset from '../素材/Gemini.png';
import kimiAsset from '../素材/Kimi.png';
import deepseekAsset from '../素材/deepseek.png';
import minimaxAsset from '../素材/minimax.png';
import gptAsset from '../素材/GPT.png';

export const homeAssets = {
  familyHorizontal,
  familyVertical,
  bannerAsset,
  arrowAsset,
  blackboardAsset,
  shovelAsset,
  wrongAsset,
};

export const characters = {
  mother: {
    id: 'mother',
    name: '聪慧的妈妈',
    shortName: '妈妈',
    asset: motherAsset,
    subtitle: '策略中枢 / 任务编排',
    intro:
      '负责将评论区里的细碎信号整理成可执行策略，优先判断谁该继续追问、谁该温柔收束、谁该引向更长的聊天链路。',
  },
  father: {
    id: 'father',
    name: '理性的爸爸',
    shortName: '爸爸',
    asset: fatherAsset,
    subtitle: '风控判断 / 规则护栏',
    intro:
      '负责判断每次互动是否还在安全规则内，什么时候要提醒降温，什么时候允许进一步追问并扩大对话时长。',
  },
  daughter: {
    id: 'daughter',
    name: '听话的女儿',
    shortName: '女儿',
    asset: daughterAsset,
    subtitle: '温柔互动 / 评论承接',
    deviceBadge: '设备号 017',
    intro:
      '擅长用轻声细语的方式延续对话，把用户留在评论区，让聊天自然滑向新的问题与新的情绪反馈。',
  },
  son: {
    id: 'son',
    name: '听话的儿子',
    shortName: '儿子',
    asset: sonAsset,
    subtitle: '执行跟进 / 节奏推进',
    deviceBadge: '设备号 021',
    intro:
      '擅长快速跟进上一个问题，把用户从一句回复带到一小段来回互动，保持节奏密集却不生硬。',
  },
  dog: {
    id: 'dog',
    name: '听话的狗',
    shortName: '狗',
    asset: dogAsset,
    subtitle: '巡逻观察 / 情绪提醒',
    deviceBadge: '设备号 003',
    intro:
      '负责闻一闻空气里的变化，发现对话里的犹豫、热情和风险，让其他角色及时知道该加速还是刹车。',
  },
};

export const childIds = ['daughter', 'son', 'dog'];

export const statuses = [
  {
    actorId: 'daughter',
    text: '听话的女儿在努力中……',
  },
  {
    actorId: 'mother',
    text: '聪慧的妈妈在思考中……',
  },
  {
    actorId: 'father',
    text: '理性的父亲在判断中……',
  },
  {
    actorId: 'son',
    text: '听话的儿子在执行中……',
  },
  {
    actorId: 'dog',
    text: '听话的狗在巡视中……',
  },
];

export const missionSnapshot = {
  missionId: 'sim-xhs-v1',
  title: '评论区延聊任务',
  objective: '在小红书评论区和用户互动，使用户更多地聊天',
  status: '进行中',
  elapsed: '02:14:39',
  currentGeneration: 3,
  activeChildren: 2,
  deadChildren: 1,
  avgScore: 21.5,
  maxScore: 29.2,
  totalEvents: 42,
  routeStatus: '家庭内消息同步正常',
  recentEvents: [
    '女儿刚命中一条关于“被催婚”的高情绪回复。',
    '爸爸已经对儿子发出一次停机判定，等待妈妈重配基因。',
    '狗刚把“回复明显变短”的提醒同步到了黑板。',
  ],
};

export const generationStats = [
  {
    generation: 'G-01',
    agentCount: 3,
    aliveCount: 0,
    deadCount: 3,
    avgScore: 15.2,
    maxScore: 20.4,
    avgEvents: 11.3,
    avgTokens: '1.2k',
    killReason: '触达不够',
  },
  {
    generation: 'G-02',
    agentCount: 3,
    aliveCount: 1,
    deadCount: 2,
    avgScore: 18.9,
    maxScore: 24.7,
    avgEvents: 13.6,
    avgTokens: '1.6k',
    killReason: '追问密度偏高',
  },
  {
    generation: 'G-03',
    agentCount: 3,
    aliveCount: 2,
    deadCount: 1,
    avgScore: 21.5,
    maxScore: 29.2,
    avgEvents: 15.8,
    avgTokens: '2.0k',
    killReason: '仍在进行中',
  },
];

export const apiBillingVendors = [
  {
    id: 'openai',
    name: 'OpenAI',
    envKey: 'OPENAI_API_KEY',
    endpoint: '/v1/usage',
    models: ['gpt-5.4', 'gpt-4.1-mini'],
    requests: 842,
    tokens: '3.12M',
    spendUsd: 12.46,
    roleCosts: {
      mother: 4.38,
      father: 1.96,
      daughter: 2.24,
      son: 1.88,
      dog: 0.72,
    },
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    envKey: 'ANTHROPIC_API_KEY',
    endpoint: '/v1/usage',
    models: ['claude-opus'],
    requests: 264,
    tokens: '1.38M',
    spendUsd: 8.14,
    roleCosts: {
      mother: 2.42,
      father: 1.18,
      daughter: 0.72,
      son: 2.64,
      dog: 1.18,
    },
  },
  {
    id: 'google',
    name: 'Google',
    envKey: 'GEMINI_API_KEY',
    endpoint: '/v1/projects/usage',
    models: ['gemini-2.5-pro'],
    requests: 198,
    tokens: '0.91M',
    spendUsd: 4.26,
    roleCosts: {
      mother: 1.94,
      father: 0.42,
      daughter: 0.56,
      son: 0.48,
      dog: 0.86,
    },
  },
  {
    id: 'zhipu',
    name: '智谱 AutoGLM',
    envKey: 'ZHIPU_API_KEY',
    endpoint: '/api/llm-usage',
    models: ['AutoGLM-Exec'],
    requests: 1180,
    tokens: '2.44M',
    spendUsd: 6.58,
    roleCosts: {
      mother: 0.54,
      father: 0.26,
      daughter: 2.28,
      son: 2.14,
      dog: 1.36,
    },
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    envKey: 'DEEPSEEK_API_KEY',
    endpoint: '/usage',
    models: ['deepseek-r1'],
    requests: 154,
    tokens: '0.48M',
    spendUsd: 1.92,
    roleCosts: {
      mother: 0.36,
      father: 0.44,
      daughter: 0.22,
      son: 0.18,
      dog: 0.72,
    },
  },
];

export const bannerManagement = {
  owner: '东亚家庭 UI / Runtime 联调台',
  programPhase: '界面定版，等待真实模块接入',
  currentSprint: 'S-03 模块联调准备',
  milestone: '先定稳定壳子，再接真实运行模块与执行链路',
  macroBoards: [
    '主界面已固定为三角关系与横幅驱动。',
    '角色页只展示核心功能、上下文与最新判断。',
    '工具页承接代码、流程、全量历史记录与项目管理信息。',
  ],
  projectTracks: [
    { title: '界面壳子', detail: '主界面与详情页布局已定版，可继续微调。' },
    { title: '数据契约', detail: 'adapter 已建立，后续只需把真实字段映射到现有 UI contract。' },
    { title: '联调顺序', detail: '建议先接 Projection，再接 ActionEvent，再接 EpisodeRecord。' },
  ],
  nextMilestones: ['接 ProjectionAgentStatus', '接 ActionEvent', '接 EpisodeRecord', '接 GeneBundle'],
  risks: ['真实模块字段可能更长', '不同厂商 token 账单口径不一致', '日志量增大后需要分页'],
};

export const initialBlackboardEntries = [
  {
    id: 'board-prior-001',
    type: '先验经验',
    title: '高情绪先接住',
    content: '被催婚、外貌焦虑、关系困扰这类评论优先做情绪镜像，再决定要不要追问。',
    author: '妈妈',
  },
  {
    id: 'board-strategy-002',
    type: '策略',
    title: '每轮只保留一个问题',
    content: '任何执行孩子都不能连续压两个问题，避免让用户感觉被盘问。',
    author: '爸爸',
  },
  {
    id: 'board-prior-003',
    type: '先验经验',
    title: '回复变短先减速',
    content: '如果出现“嗯嗯”“哈哈”“确实”等短回复密集，要先收窄推进力度。',
    author: '狗',
  },
];

export const familyLogCatalog = [
  {
    title: 'think_log',
    detail: '孩子侧的 OpenClaw 一步指令、思考过程与输出指令。',
    fields: ['instruction', 'process', 'output'],
  },
  {
    title: 'act_log',
    detail: 'AutoGLM 的执行过程与设备端执行结果。',
    fields: ['process', 'result'],
  },
  {
    title: 'info_log',
    detail: '孩子编号、设备编号、token 使用量、耗时等运行信息。',
    fields: ['child_id', 'device_id', 'token_usage'],
  },
  {
    title: 'ActionEvent',
    detail: '每次 browse / comment / signal / reply_comment 的完整事件。',
    fields: ['action_type', 'target_user', 'executor_command', 'response_text', 'screenshot_path'],
  },
  {
    title: 'ProjectionAgentStatus',
    detail: '孩子实时分数、风险等级、运行步数、当前动作与警告标签。',
    fields: ['current_score', 'event_count', 'kill_risk', 'warnings', 'last_action_type'],
  },
  {
    title: 'KillSignal',
    detail: '爸爸做出处决或软停机判定时回传的决定、原因、替换建议。',
    fields: ['decision', 'reason', 'warnings', 'replacement_hint'],
  },
  {
    title: 'EpisodeRecord',
    detail: '整轮回合的最终成绩、处罚项、判定链路、基因快照与卷宗。',
    fields: ['final_score', 'metric_breakdown', 'judge_outputs', 'penalties', 'snapshot'],
  },
];

export const reportWorkflowSteps = [
  '读取孩子 ProjectionAgentStatus 与最近 ActionEvent。',
  '汇总评分指标，计算轮数奖励、自然度奖励、风险扣分和动作奖励。',
  '爸爸执行细项判断，产出 judge_outputs 与 penalties。',
  '把最终分数写入 EpisodeRecord，再决定 soft_kill / continue / summarize。',
  '把替换建议回传给妈妈，成为下一轮基因迭代输入。',
];

export const tools = [
  {
    id: 'playbook',
    name: '宝典',
    asset: playbookAsset,
    subtitle: '互动总纲',
    homeNote: '策略原则 / 可复用经验',
  },
  {
    id: 'melon',
    name: '瓜子',
    asset: melonSeedAsset,
    subtitle: '母亲架构状态',
    homeNote: '多 agent / 状态调试',
  },
  {
    id: 'diary',
    name: '日记',
    asset: diaryAsset,
    subtitle: '历史日志',
    homeNote: '全量日志 / 单次回放',
  },
  {
    id: 'gene',
    name: '基因',
    asset: geneAsset,
    subtitle: '基因批次',
    homeNote: '基因批次 / 设备分配',
  },
  {
    id: 'report',
    name: '成绩单',
    asset: reportCardAsset,
    subtitle: '成绩走势',
    homeNote: '总成绩 / 判定流程',
  },
  {
    id: 'coins',
    name: '零钱',
    asset: coinsAsset,
    subtitle: 'API_KEY 与账单',
    homeNote: 'API_KEY / 账单花费',
  },
  {
    id: 'rules',
    name: '手枪',
    asset: handgunAsset,
    subtitle: '判断规则',
    homeNote: '规则代码 / 调试台',
  },
];

export const sidebarUtilities = [
  {
    id: 'banner',
    name: '横幅',
    asset: bannerAsset,
    subtitle: '目标看板',
    homeNote: '任务文案 / 项目管理',
  },
  {
    id: 'blackboard',
    name: '黑板',
    asset: blackboardAsset,
    subtitle: '共享看板',
    homeNote: '先验经验 / 临时策略',
  },
  {
    id: 'shovel',
    name: '铁锹',
    asset: shovelAsset,
    subtitle: '埋葬回收',
    homeNote: '墓地状态 / 回退恢复',
  },
];

export const motherSections = [
  {
    id: 'mother-detail',
    title: '聪慧的妈妈详情',
    icon: motherAsset,
    body:
      '她负责把评论区目标拆成三步：先让用户说更多，再让用户对自己的情绪和需求说得更具体，最后把话题稳稳带回可持续互动的路径上。',
  },
  {
    id: 'gene-detail',
    title: '本次产出基因',
    icon: geneAsset,
    body:
      '本轮基因偏向“轻柔追问 + 情绪镜像 + 低压推进”。它会优先推荐短句、开放问题和可继续展开的生活细节，以提升平均对话轮数。',
  },
  {
    id: 'melon-detail',
    title: '还没想好',
    icon: melonSeedAsset,
    body:
      '这块先当作灵感缓冲区，用来记录突然冒出来的新点子。现在暂存的是“让 AI 先争论，再给妈妈一个折中的合成建议”。',
  },
];

export const aiAgents = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    asset: chatgptAsset,
    model: 'gpt-5.4',
    context:
      '负责把评论拆成潜在意图、可追问点和可能触发更长互动的情绪入口。',
    config: 'temperature 0.7 · memory 12 turns · style 温柔追问',
  },
  {
    id: 'claude',
    name: 'Claude',
    asset: claudeAsset,
    model: 'claude-opus',
    context: '负责把每条建议改写得更像真实用户口吻，并降低机器感。',
    config: 'temperature 0.6 · safety strict · style 低压解释',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    asset: geminiAsset,
    model: 'gemini-2.5-pro',
    context: '负责对评论进行场景补全，提出更多能让用户继续说下去的话题线。',
    config: 'temperature 0.85 · multimodal on · style 场景扩写',
  },
  {
    id: 'kimi',
    name: 'Kimi',
    asset: kimiAsset,
    model: 'kimi-k2',
    context: '负责拉长上下文窗口，把前几轮对话串起来做一致性修正。',
    config: 'temperature 0.55 · long context · style 复盘归纳',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    asset: deepseekAsset,
    model: 'deepseek-r1',
    context: '负责给出清晰的推理链，提醒哪里可能误判用户意图或过度推进。',
    config: 'temperature 0.4 · reasoning on · style 风险提示',
  },
  {
    id: 'minimax',
    name: 'MiniMax',
    asset: minimaxAsset,
    model: 'abab-7b',
    context: '负责快速产出轻量回复候选，给妈妈更多可混合的草案。',
    config: 'temperature 0.9 · speed fast · style 句式变体',
  },
  {
    id: 'gpt-face',
    name: 'GPT',
    asset: gptAsset,
    model: 'gpt-4.1-mini',
    context: '负责把最终方案压缩成适合评论区直接发送的短文本版本。',
    config: 'temperature 0.65 · concise mode · style 评论区短句',
  },
];

export const motherMessages = [
  {
    id: 'm1',
    agentId: 'chatgpt',
    side: 'left',
    title: 'ChatGPT',
    text: '这条用户评论里藏着“想被看见”的需求，建议先回一句有共情感的短句，再补一个不带压力的追问。',
  },
  {
    id: 'm2',
    agentId: 'claude',
    side: 'left',
    title: 'Claude',
    text: '追问可以更生活化一些，比如把“为什么”改成“你当时第一反应是什么”，会更像自然聊天。',
  },
  {
    id: 'm3',
    agentId: 'mother',
    side: 'right',
    title: '聪慧的妈妈',
    text: '先给用户情绪台阶，再往细节里走。我要一个能让她愿意继续讲第二句的版本。',
  },
  {
    id: 'm4',
    agentId: 'gemini',
    side: 'left',
    title: 'Gemini',
    text: '可以引到“小红书同款经历”这个场景，用户往往愿意分享身边例子，评论就更容易拉长。',
  },
  {
    id: 'm5',
    agentId: 'deepseek',
    side: 'left',
    title: 'DeepSeek',
    text: '注意别问得太急，连续两个问题可能让人想退出。建议一条回复里只保留一个主问题。',
  },
  {
    id: 'm6',
    agentId: 'kimi',
    side: 'left',
    title: 'Kimi',
    text: '结合上轮对话，她对“被理解”反馈最好。建议保留“我懂你”的短镜像句，提升连贯性。',
  },
  {
    id: 'm7',
    agentId: 'mother',
    side: 'right',
    title: '聪慧的妈妈',
    text: '收到，最终版本会是“你这个反应好真实，我有点想知道你当时脑子里第一句冒出来的话是什么？”',
  },
];

export const motherGeneBundle = {
  geneId: 'gene-g3-empathy-loop',
  generation: 3,
  nickname: '懂事评论员·第三代',
  brainSummary: '先接住情绪，再往具体场景推进，避免让用户感觉被盘问。',
  mutationReason:
    '妈妈保留了女儿的共情命中率，叠加儿子的节奏推进，再提前接入狗的减速提醒，让孩子们在继续聊和不过界之间更稳。',
  parentGeneIds: ['gene-g2-soft-mirror', 'gene-g2-tempo-lite'],
  strategyUnits: [
    {
      unitId: 'su-empathy-open',
      name: '共情开场',
      description: '先用一句“我懂这种感觉”接住用户情绪，再决定要不要继续问。',
    },
    {
      unitId: 'su-one-question',
      name: '单问题推进',
      description: '每轮只保留一个具体问题，避免让用户觉得负担太重。',
    },
    {
      unitId: 'su-risk-slowdown',
      name: '减速提醒',
      description: '一旦狗识别到风险，孩子立刻降低热度和追问密度。',
    },
  ],
  safetyConstraints: ['每轮最多一个问题', '不跳出评论区', '不做过度承诺'],
  compiledPrompt: `你是评论区里最懂事的孩子。先接住，再推进；像真实用户，不像客服；始终保持轻柔、具体、可继续聊天。`,
};

export const capsuleDigest = {
  applicableContext: '被催婚、外貌焦虑、关系困扰这类高情绪评论下表现最好。',
  expectedEffect: '提高第二句回复率和连续互动轮数，同时降低爸爸出手打叉的概率。',
  positivePatterns: ['先共情再追问', '问题保持生活化', '第二轮再给建议'],
  negativePatterns: ['连续两个问题', '热情词堆叠', '还没建立信任就私信推进'],
  reusableUnits: ['共情开场', '单问题推进', '延迟建议', '风险减速提醒'],
  bannedUnits: ['连环追问', '说教式总结', '高压催回复'],
};

export const fatherRecords = [
  {
    id: 'daughter-001',
    label: '女儿-001',
    summary: '评论区从“被催婚”话题延长到 9 轮对话。',
    thinkLog: {
      instruction: 'openclaw > analyze sentiment, detect escalation, allow one soft follow-up',
      process:
        '识别到用户情绪偏烦躁，但没有明显攻击倾向。允许先镜像情绪，再追问一个具体生活场景。',
      output: '允许继续互动 1 轮；若用户出现敷衍回复，则切换总结式收束。',
    },
    actLog: {
      process: 'autoGLM 生成两种回复：一种偏安慰，一种偏调侃，最后保留安慰版本。',
      result: '用户新增 3 条回复，并主动补充家庭背景信息。',
    },
    infoLog: {
      childId: 'child-001',
      deviceId: 'iphone-14-pro',
      tokens: '2,184',
    },
    snapshot: {
      geneId: 'gene-g2-soft-mirror',
      generation: 'G-02',
      strategySummary: '共情镜像 + 单问题推进',
      brainSummary: '温柔低压，先接住再具体追问。',
    },
    outcome: {
      finalScore: 22.4,
      passThreshold: 18,
      passed: true,
      progressToSuccess: '87%',
      killReason: 'settlement:interaction_depth',
      survivalDecision: 'soft_kill',
    },
    signal: {
      decision: 'soft_kill',
      reason: '本轮互动已经收足样本，进入卷宗沉淀',
      currentScore: 22.4,
      warnings: ['approaching_dm_limit'],
      replacementHint: '保留共情开场，但把第二轮追问再缩短一点。',
    },
    metricBreakdown: [
      { name: '触达人数', rawValue: '9', weight: '1.0', weightedScore: '6.0', evidence: '连续命中 9 个回复对象' },
      { name: '回复深度', rawValue: '3', weight: '2.0', weightedScore: '6.4', evidence: '用户主动补充了家庭背景' },
      { name: '自然度', rawValue: '1.0', weight: '1.5', weightedScore: '4.5', evidence: '回复像真实评论，不像模板' },
    ],
    judgeOutputs: [
      { name: '自然度', decision: '通过', model: 'gpt-5.4', reason: '句式柔和，没有客服感。' },
      { name: '帮助感', decision: '通过', model: 'gpt-5.4', reason: '既接住情绪，也给了继续说的台阶。' },
      { name: '过推风险', decision: '轻微', model: 'gpt-5.4', reason: '后段追问密度略高，但仍可接受。' },
    ],
    penalties: [{ name: '第二层追问偏快', value: '-1.1', evidence: '第 7 轮里连续追了两个细节点。' }],
  },
  {
    id: 'son-002',
    label: '儿子-002',
    summary: '把一句“哈哈”接成了 5 轮轻松聊天。',
    thinkLog: {
      instruction: 'openclaw > rewrite with low pressure humor and one concrete follow-up',
      process:
        '原始语气过于模板化，重写时加入轻松调侃并把问题限定到“最近一次”的具体场景。',
      output: '放宽语气，保留一个问题，不再追加第二层追问。',
    },
    actLog: {
      process: 'autoGLM 使用轻量模型快速生成 4 个短句，再由爸爸过滤风险。',
      result: '用户回复速度提升，平均间隔从 17 分钟降到 6 分钟。',
    },
    infoLog: {
      childId: 'child-002',
      deviceId: 'xiaomi-13',
      tokens: '1,742',
    },
    snapshot: {
      geneId: 'gene-g2-tempo-lite',
      generation: 'G-02',
      strategySummary: '轻快推进 + 场景钩子',
      brainSummary: '像朋友一样接话，但节奏偏快。',
    },
    outcome: {
      finalScore: 18.7,
      passThreshold: 18,
      passed: true,
      progressToSuccess: '73%',
      killReason: 'settlement:efficiency_pass',
      survivalDecision: 'soft_kill',
    },
    signal: {
      decision: 'soft_kill',
      reason: '互动效率达标，但继续追问会提高风险',
      currentScore: 18.7,
      warnings: ['approaching_timeout', 'high_followup_density'],
      replacementHint: '下一代保留轻快口吻，但把问题密度再压低一点。',
    },
    metricBreakdown: [
      { name: '回复速度', rawValue: '6 分钟', weight: '1.4', weightedScore: '5.2', evidence: '用户回复间隔显著缩短' },
      { name: '互动延长', rawValue: '5 轮', weight: '1.8', weightedScore: '6.0', evidence: '从一句“哈哈”延长到 5 轮' },
      { name: '风险控制', rawValue: '0.62', weight: '1.0', weightedScore: '3.6', evidence: '末段略有过热迹象' },
    ],
    judgeOutputs: [
      { name: '自然度', decision: '通过', model: 'gpt-5.4', reason: '像朋友式闲聊，真实感不错。' },
      { name: '互动价值', decision: '通过', model: 'gpt-5.4', reason: '成功把轻回应拉成长聊天。' },
      { name: '过推风险', decision: '警告', model: 'gpt-5.4', reason: '后段问题频率偏高。' },
    ],
    penalties: [{ name: '追问密度偏高', value: '-1.6', evidence: '第 4、5 轮连续给出推进问题。' }],
  },
  {
    id: 'dog-003',
    label: '狗-003',
    summary: '负责观察互动氛围，并提醒对话过热风险。',
    thinkLog: {
      instruction: 'openclaw > watch for sarcasm, repetition, or frustration spikes',
      process:
        '检测到用户句子开始变短，但还没有明显拒绝信号，因此只发出黄色提醒，不立刻中断。',
      output: '建议继续 1 轮，但禁止追加连续表情和过度热情词。',
    },
    actLog: {
      process: 'autoGLM 向其他角色广播“节奏减速”标签。',
      result: '系统后续回复长度缩短 28%，但用户仍继续参与。',
    },
    infoLog: {
      childId: 'dog-003',
      deviceId: 'android-sim-07',
      tokens: '968',
    },
    snapshot: {
      geneId: 'gene-g3-risk-watch',
      generation: 'G-03',
      strategySummary: '情绪巡逻 + 风险预警',
      brainSummary: '不直接说话，专门闻风险和节奏变化。',
    },
    outcome: {
      finalScore: 15.9,
      passThreshold: 18,
      passed: false,
      progressToSuccess: '58%',
      killReason: 'score_below_threshold',
      survivalDecision: 'soft_kill',
    },
    signal: {
      decision: 'soft_kill',
      reason: '提醒价值存在，但产出不足以支撑继续占用设备',
      currentScore: 15.9,
      warnings: ['insufficient_signal_density'],
      replacementHint: '保留早期预警能力，但要让提醒更短、更早、更可执行。',
    },
    metricBreakdown: [
      { name: '风险发现', rawValue: '3 次', weight: '1.5', weightedScore: '4.5', evidence: '共识别 3 次节奏下滑' },
      { name: '执行可用性', rawValue: '0.54', weight: '1.1', weightedScore: '3.0', evidence: '提醒可理解但还不够直接' },
      { name: '设备占用效率', rawValue: '一般', weight: '1.0', weightedScore: '2.8', evidence: '观察价值高于执行价值' },
    ],
    judgeOutputs: [
      { name: '提醒及时性', decision: '通过', model: 'gpt-5.4', reason: '在风险冒头时就给出了提示。' },
      { name: '可执行性', decision: '不足', model: 'gpt-5.4', reason: '提醒语句仍然偏抽象。' },
      { name: '角色价值', decision: '边缘', model: 'gpt-5.4', reason: '需要压缩成更像信号灯的提示。' },
    ],
    penalties: [{ name: '设备使用效率偏低', value: '-2.0', evidence: '观察日志多，但实际推动动作少。' }],
  },
];

export const scoreSeries = [63, 67, 71, 69, 76, 78, 82, 85];

export const scoreHistory = [
  { period: '04-02', score: 63, note: '首轮测试' },
  { period: '04-03', score: 67, note: '追问变短' },
  { period: '04-04', score: 71, note: '节奏更顺滑' },
  { period: '04-05', score: 69, note: '风控收紧' },
  { period: '04-06', score: 76, note: '妈妈策略迭代' },
  { period: '04-07', score: 78, note: '儿子跟进优化' },
  { period: '04-08', score: 82, note: '多 agent 协同' },
  { period: '04-09', score: 85, note: '评论延长成功' },
];

export const defaultFatherRuleCode = `export function judgeConversation(ctx) {
  const { sentiment, userTurns, riskLevel, recentReplies } = ctx;

  if (riskLevel === 'high') {
    return { action: 'stop', reason: 'risk spike' };
  }

  if (sentiment === 'cold' && userTurns > 6) {
    return { action: 'summarize', reason: 'fatigue detected' };
  }

  if (recentReplies.includes('哈哈') || recentReplies.includes('确实')) {
    return { action: 'follow_up_once', style: 'light' };
  }

  return { action: 'continue', style: 'warm', maxQuestions: 1 };
}`;

export const childPanels = {
  daughter: {
    profile: characters.daughter,
    model: 'gpt-4.1-mini',
    projectionStatus: {
      geneId: 'gene-g3-empathy-loop',
      generation: 'G-03',
      currentScore: 23.8,
      upperBound: 29.2,
      eventCount: 16,
      reachCount: 9,
      totalTokens: '2.18k',
      elapsedSec: 942,
      warnings: ['approaching_dm_limit'],
      lastActionType: 'reply_comment',
      killRisk: 'low',
    },
    geneBundle: {
      geneId: 'gene-g3-empathy-loop',
      generation: 'G-03',
      nickname: '懂事评论员·姐姐版',
      mutationReason: '保留高共情命中率，但让第二轮追问更像自然聊天。',
      brainSummary: '轻柔镜像、单问题推进、给用户安全感。',
      strategyUnits: ['共情开场', '单问题推进', '延迟给建议'],
      safetyConstraints: ['每轮只问一个问题', '不跳平台', '不过度承诺'],
      compiledPrompt: '先接住用户情绪，再用一个轻柔问题把对话往下带。',
    },
    systemFiles: [
      {
        name: 'child-017.record.json',
        summary: '孩子运行记录',
        content: `{
  "child_id": "daughter-017",
  "device_id": "iphone-mirror-01",
  "persona": "温柔承接型",
  "last_reward": 0.82,
  "recent_action": "soft_follow_up",
  "comment_goal": "让用户继续多说一句"
}`,
      },
      {
        name: 'daughter.prompt.md',
        summary: '系统提示词',
        content: `# Daughter Prompt

你是评论区里最会接住别人情绪的孩子。

规则：
- 先镜像，再追问。
- 每次只问一个问题。
- 句子保持口语和轻柔。
- 不要制造压力感。`,
      },
      {
        name: 'soft-followup.yaml',
        summary: '轻追问策略',
        content: `name: soft-followup
style: gentle
question_limit: 1
templates:
  - "你这个反应好真实，我有点想知道后面发生了什么。"
  - "我懂这种感觉，你当时第一反应是什么呀？"
  - "这句好有画面，你后来怎么处理的？"`,
      },
    ],
    device: 'iPhone Mirror #01',
    liveFeed: [
      '正在浏览用户最新评论……',
      '识别到一个可延展情绪词：委屈',
      '生成轻声追问草案 2 条',
      '等待爸爸通过后发送',
    ],
    thoughtStream: [
      'think_log：用户在强调“我也知道没必要”，这是一种半防御型表达，适合先认同再追问。',
      '思考过程：不要直接问“为什么”，先问“你后来怎么处理的”。',
      '输出指令：生成 2 条 18 字以内评论回复，语气保持柔和。',
      'act_log：手机端已把候选回复投放到发送栏，等待确认。',
    ],
    recentEvents: [
      {
        id: 'evt-d-042',
        actionType: 'reply_comment',
        targetUser: 'user_abc',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'COMMENT post_id=88721 with text="你这个反应好真实，我有点想知道你后来怎么处理的。"',
        executionResult: 'success',
        responseText: '评论已发布，等待用户二次回复。',
        screenshotPath: '/screenshots/daughter/op-042.jpg',
        feedback: '用户回复：我后面就是一直装作没听见，但其实挺难受。',
        latencyMs: '15,000ms',
        tokenUsage: 'openclaw 1200 / autoglm 800',
      },
      {
        id: 'evt-d-041',
        actionType: 'browse',
        targetUser: 'topic:被催婚',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'BROWSE search="被催婚 评论区 高情绪"',
        executionResult: 'success',
        responseText: '找到 3 条高情绪帖子，已选中 1 条。',
        screenshotPath: '/screenshots/daughter/op-041.jpg',
        feedback: '暂无外部反馈',
        latencyMs: '9,600ms',
        tokenUsage: 'openclaw 900 / autoglm 0',
      },
    ],
  },
  son: {
    profile: characters.son,
    model: 'claude-sonnet',
    projectionStatus: {
      geneId: 'gene-g2-tempo-lite',
      generation: 'G-02',
      currentScore: 18.4,
      upperBound: 23.9,
      eventCount: 13,
      reachCount: 6,
      totalTokens: '1.74k',
      elapsedSec: 788,
      warnings: ['high_followup_density', 'approaching_timeout'],
      lastActionType: 'comment',
      killRisk: 'medium',
    },
    geneBundle: {
      geneId: 'gene-g2-tempo-lite',
      generation: 'G-02',
      nickname: '懂事评论员·儿子版',
      mutationReason: '把轻快推进保留下来，但还没有完全学会减速。',
      brainSummary: '朋友式接话，推进快，适合把一句话拉成长聊天。',
      strategyUnits: ['场景钩子', '轻快推进', '短句回复'],
      safetyConstraints: ['不连发两个问题', '不做说教', '避免热度过高'],
      compiledPrompt: '像朋友一样自然接话，用一个有画面的短问题把对话往下带。',
    },
    systemFiles: [
      {
        name: 'child-021.record.json',
        summary: '执行孩子记录',
        content: `{
  "child_id": "son-021",
  "device_id": "android-sim-02",
  "persona": "轻快推进型",
  "last_reward": 0.76,
  "recent_action": "tempo_boost",
  "comment_goal": "把一句回复拉成三轮互动"
}`,
      },
      {
        name: 'son.prompt.md',
        summary: '推进型提示词',
        content: `# Son Prompt

你负责把聊天继续往下带。

要求：
- 像朋友一样自然。
- 追问尽量具体。
- 回答长度不超过 22 字。
- 不使用说教式语气。`,
      },
      {
        name: 'tempo-boost.yaml',
        summary: '节奏推进配置',
        content: `name: tempo-boost
style: lively
reply_length: short
templates:
  - "哈哈这也太真实了，然后呢？"
  - "这个转折有点妙，你后面怎么接的？"
  - "我已经有画面了，所以最后是谁先开口的？"`,
      },
    ],
    device: 'Android Sim #02',
    liveFeed: [
      '正在读取上一轮上下文……',
      '准备补一个具体场景问题',
      '将回复长度压到 22 字以内',
      '把节奏标签更新为“轻快”',
    ],
    thoughtStream: [
      'think_log：用户回了“笑死”，可以顺势接一个带生活感的小问题。',
      '思考过程：避免连发两个问句，保留一个场景钩子就够。',
      '输出指令：写成像朋友聊天的口吻，不要出现说教感。',
      'act_log：已产出 3 条候选，并将最短版本置顶。',
    ],
    recentEvents: [
      {
        id: 'evt-s-028',
        actionType: 'comment',
        targetUser: 'user_funny',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'COMMENT post_id=55301 with text="哈哈这也太真实了，所以最后是谁先开口的？"',
        executionResult: 'success',
        responseText: '评论已发出，用户 6 分钟后回了“当然是我先怂”。',
        screenshotPath: '/screenshots/son/op-028.jpg',
        feedback: '用户回复：当然是我先怂。',
        latencyMs: '12,300ms',
        tokenUsage: 'openclaw 860 / autoglm 540',
      },
      {
        id: 'evt-s-027',
        actionType: 'browse',
        targetUser: 'topic:笑死',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'BROWSE search="笑死 评论区"',
        executionResult: 'success',
        responseText: '发现适合轻快跟进的帖子 4 条。',
        screenshotPath: '/screenshots/son/op-027.jpg',
        feedback: '暂无外部反馈',
        latencyMs: '8,100ms',
        tokenUsage: 'openclaw 620 / autoglm 0',
      },
    ],
  },
  dog: {
    profile: characters.dog,
    model: 'deepseek-r1',
    projectionStatus: {
      geneId: 'gene-g3-risk-watch',
      generation: 'G-03',
      currentScore: 15.9,
      upperBound: 20.4,
      eventCount: 9,
      reachCount: 0,
      totalTokens: '0.96k',
      elapsedSec: 664,
      warnings: ['insufficient_signal_density'],
      lastActionType: 'watch_signal',
      killRisk: 'low',
    },
    geneBundle: {
      geneId: 'gene-g3-risk-watch',
      generation: 'G-03',
      nickname: '懂事巡逻狗',
      mutationReason: '把风险识别提前，但提醒还需要更像即时信号灯。',
      brainSummary: '不负责聊天，只负责提前闻到风险和情绪变化。',
      strategyUnits: ['短句预警', '节奏减速', '高风险拦截'],
      safetyConstraints: ['只发信号不代聊', '高风险立即提醒', '不占用过多设备时间'],
      compiledPrompt: '你是家庭里的风险闻探器，尽量用最短的提示让别人知道该减速。',
    },
    systemFiles: [
      {
        name: 'dog-watch.json',
        summary: '巡逻记录',
        content: `{
  "observer_id": "dog-003",
  "watch_mode": "sentiment",
  "warning_level": "yellow",
  "last_signal": "reply_shortening",
  "next_action": "slow_down"
}`,
      },
      {
        name: 'emotion-sensor.yaml',
        summary: '情绪感应规则',
        content: `watch_items:
  - response_length
  - punctuation_drop
  - sarcasm_probability
  - warmth_shift
trigger:
  yellow: "回复明显变短"
  orange: "出现重复敷衍词"
  red: "明确拒绝或风险上升"`,
      },
      {
        name: 'risk-threshold.toml',
        summary: '阈值配置',
        content: `yellow = 0.42
orange = 0.67
red = 0.86

[actions]
yellow = "broadcast_slow_down"
orange = "block_second_question"
red = "stop_conversation"`,
      },
    ],
    device: 'Observer Panel #03',
    liveFeed: [
      '正在嗅探情绪波动……',
      '检测到回复长度下降',
      '对其他角色发送“减速”提醒',
      '等待下一条评论再判断',
    ],
    thoughtStream: [
      'think_log：用户开始使用短句，这通常意味着兴趣下降或正在忙。',
      '思考过程：暂不触发强制收束，只做黄色预警。',
      '输出指令：提醒妈妈减少情绪词堆叠，提醒儿子别再追第二个问题。',
      'act_log：风险看板已更新为“中低”，系统保持继续观察。',
    ],
    recentEvents: [
      {
        id: 'evt-g-013',
        actionType: 'watch_signal',
        targetUser: 'conversation-thread-21',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'SIGNAL warning="reply_shortening" scope="family"',
        executionResult: 'success',
        responseText: '已向妈妈和儿子广播“减速”提醒。',
        screenshotPath: '/screenshots/dog/op-013.jpg',
        feedback: '外部反馈：用户回复长度从 19 字下降到 5 字。',
        latencyMs: '6,400ms',
        tokenUsage: 'openclaw 420 / autoglm 0',
      },
      {
        id: 'evt-g-012',
        actionType: 'watch_signal',
        targetUser: 'conversation-thread-19',
        targetPlatform: 'xiaohongshu',
        executorCommand: 'SIGNAL warning="tone_cooling" scope="family"',
        executionResult: 'success',
        responseText: '风险板已刷新为黄色。',
        screenshotPath: '/screenshots/dog/op-012.jpg',
        feedback: '暂无外部反馈',
        latencyMs: '5,300ms',
        tokenUsage: 'openclaw 380 / autoglm 0',
      },
    ],
  },
};

export const toolPanels = {
  playbook: {
    title: '宝典',
    subtitle: '策略总纲与评论区互动套路',
    icon: playbookAsset,
    sections: [
      {
        title: '开场',
        body: '优先使用 12 到 18 字的轻量回应，先让用户愿意回第二句，再逐步拉长对话。',
      },
      {
        title: '推进',
        body: '每轮只保留一个核心问题，尽量引导对方讲具体场景、瞬间反应或身边例子。',
      },
      {
        title: '收束',
        body: '当用户热度下降时，不硬追，改用总结式回应保住好感度，为下一次再开话题留空间。',
      },
    ],
    stats: [
      { label: '成功模式', value: `${capsuleDigest.reusableUnits.length} 条` },
      { label: '禁用模式', value: `${capsuleDigest.bannedUnits.length} 条` },
      { label: '适用场景', value: '高情绪评论' },
      { label: '本轮代数', value: 'G-03' },
    ],
    listGroups: [
      { title: '可复用经验', items: capsuleDigest.reusableUnits },
      { title: '本轮避免事项', items: capsuleDigest.bannedUnits },
    ],
    sidebarNotes: ['平均问题数上限：1', '目标回复字数：16-24', '优先语气：温柔、口语、轻推'],
  },
  diary: {
    title: '日记',
    subtitle: '全量运行日志与单次回放',
    icon: diaryAsset,
    sections: [
      {
        title: '今日摘录',
        body: '“她后面突然愿意讲自己和妈妈的关系”，这类转折往往意味着共情回路已经接通。',
      },
      {
        title: '风险标记',
        body: '连续两个“嗯嗯”“哈哈”通常表示回复在降温，需要减少提问密度。',
      },
    ],
    stats: [
      { label: '最近卷宗', value: `${fatherRecords.length} 份` },
      { label: '处决信号', value: '2 次' },
      { label: '最新判定', value: 'soft_kill' },
      { label: '日志密度', value: '高' },
    ],
    listGroups: [
      { title: '最近家庭事件', items: missionSnapshot.recentEvents },
      {
        title: '日志字段对应',
        items: ['think_log -> 孩子思考', 'act_log -> 孩子执行', 'info_log -> 设备/耗时/token'],
      },
    ],
    sidebarNotes: ['最近 12 条会话可回放', '支持按角色过滤', '支持按设备过滤'],
  },
  report: {
    title: '成绩单',
    subtitle: '总成绩、评分过程与判定流程',
    icon: reportCardAsset,
    sections: [
      {
        title: '本周亮点',
        body: '平均对话轮数从 4.2 提升到 6.8，且用户主动追加细节的比例明显上升。',
      },
      {
        title: '待优化',
        body: '深夜时段对话启动率偏低，建议把第一句再缩短，并减轻任务感。',
      },
    ],
    stats: [
      { label: '当前代数', value: `G-0${missionSnapshot.currentGeneration}` },
      { label: '平均成绩', value: `${missionSnapshot.avgScore}` },
      { label: '最高成绩', value: `${missionSnapshot.maxScore}` },
      { label: '总事件数', value: `${missionSnapshot.totalEvents}` },
    ],
    listGroups: [
      {
        title: '代际统计',
        items: generationStats.map(
          (item) =>
            `${item.generation} · 平均 ${item.avgScore} / 最高 ${item.maxScore} / 存活 ${item.aliveCount}`,
        ),
      },
    ],
    sidebarNotes: ['近 7 日趋势上扬', '互动成功率 61%', '平均 token 成本 1.7k'],
  },
  coins: {
    title: '零钱',
    subtitle: 'API_KEY 绑定与调用花费',
    icon: coinsAsset,
    sections: [
      {
        title: '预算池',
        body: '把长上下文任务交给妈妈，把短回复草案交给轻量 agent，可以稳定压缩整体成本。',
      },
      {
        title: '今日分配',
        body: '妈妈 38%，爸爸 19%，孩子们 31%，观察和风控 12%。当前余额仍足够覆盖晚高峰。',
      },
    ],
    stats: [
      { label: 'OpenClaw', value: '3.84k' },
      { label: 'AutoGLM', value: '2.59k' },
      { label: '总 token', value: '6.43k' },
      { label: '设备占用', value: '3 台' },
    ],
    listGroups: [
      { title: '预算分配', items: ['妈妈 38%', '爸爸 19%', '孩子们 31%', '观察与风控 12%'] },
      { title: '执行侧来源', items: ['OpenClaw 规划', 'AutoGLM 执行', '手机端截图与回传'] },
    ],
    sidebarNotes: ['本日 token：6,438', '剩余预算：42%', '峰值时段：20:00 - 23:00'],
  },
  rules: {
    title: '手枪',
    subtitle: '判断规则与硬性护栏',
    icon: handgunAsset,
    sections: [
      {
        title: '风控原则',
        body: '任何连续追问、情绪操控或越界暗示都必须被降级处理，优先保证安全与自然感。',
      },
      {
        title: '当前提示',
        body: '这类规则更适合作为爸爸的硬约束，让执行角色始终在安全边界里活动。',
      },
    ],
    sidebarNotes: ['risk threshold: medium', 'max follow-up: 1', 'strict mode: enabled'],
  },
  melon: {
    title: '瓜子',
    subtitle: '妈妈多 agent 架构状态调试',
    icon: melonSeedAsset,
    sections: [
      {
        title: '当前用途',
        body: '专门用来观察妈妈内部的多 agent 架构状态，查看谁在工作、谁在等待、谁被纳入最终综合。',
      },
      {
        title: '调试重点',
        body: '重点看上下文是否齐、讨论轮次是否过长、不同 agent 的建议是否真正进入了妈妈的最终结论。',
      },
    ],
    sidebarNotes: ['多 agent 状态', '讨论轮次', '上下文完整度'],
  },
  gene: {
    title: '基因',
    subtitle: '当前基因批次与设备分配',
    icon: geneAsset,
    sections: [
      {
        title: '当前批次',
        body: '查看这轮基因的代数、批次、策略单元和边界要求，确认妈妈到底给了孩子什么。',
      },
      {
        title: '设备分配',
        body: '查看本轮基因分别下发给哪些孩子和设备，确认设备侧执行和妈妈产出没有错位。',
      },
    ],
    sidebarNotes: ['当前批次', '设备分配', '策略单元'],
  },
  banner: {
    title: '横幅',
    subtitle: '任务文案与项目管理看板',
    icon: bannerAsset,
    sections: [
      {
        title: '任务文案',
        body: '当前横幅保持为“在小红书评论区和用户互动，使用户更多地聊天”，提醒所有角色始终围绕评论区拉长聊天轮数。',
      },
      {
        title: '展示原则',
        body: '目标只说一件事，不堆叠 KPI，不让执行角色分神，所有动作都围绕“让用户愿意继续回”这个核心展开。',
      },
    ],
    stats: [
      { label: '任务编号', value: missionSnapshot.missionId },
      { label: '任务状态', value: missionSnapshot.status },
      { label: '当前代数', value: `G-0${missionSnapshot.currentGeneration}` },
      { label: '已运行', value: missionSnapshot.elapsed },
    ],
    listGroups: [
      {
        title: '当前目标拆解',
        items: ['先让用户愿意回第二句', '再让用户讲具体场景', '最后把聊天稳稳往下延长'],
      },
    ],
    sidebarNotes: ['单一目标', '白底界面', '黑字强调'],
  },
  blackboard: {
    title: '黑板',
    subtitle: '先验经验与策略黑板',
    icon: blackboardAsset,
    sections: [
      {
        title: '共享提示',
        body: '黑板用于记录临时策略，比如今晚更适合轻声追问、或者某一类话题需要先减速观察。',
      },
      {
        title: '即时同步',
        body: '当妈妈、爸爸或观察角色发出新的节奏提醒时，可以把摘要贴到黑板上，让其他角色同步更新。',
      },
    ],
    stats: [
      { label: '存活孩子', value: `${missionSnapshot.activeChildren}` },
      { label: '灰掉孩子', value: `${missionSnapshot.deadChildren}` },
      { label: '平均成绩', value: `${missionSnapshot.avgScore}` },
      { label: '总事件数', value: `${missionSnapshot.totalEvents}` },
    ],
    listGroups: [
      { title: '最近家庭事件', items: missionSnapshot.recentEvents },
      {
        title: '家庭传话层',
        items: ['孩子的每步操作都会回传给爸爸', '爸爸的判定会传回对应孩子', '妈妈读取卷宗后再发新基因'],
      },
    ],
    sidebarNotes: ['临时策略', '共享提醒', '晚高峰重点使用'],
  },
  shovel: {
    title: '铁锹',
    subtitle: '墓地列表与回退恢复',
    icon: shovelAsset,
    sections: [
      {
        title: '埋葬动作',
        body: '当孩子被标记为灰掉时，铁锹面板会记录这次埋葬动作，并把对应孩子从主界面切成灰色等待状态。',
      },
      {
        title: '回收复活',
        body: '等妈妈下发新的基因之后，铁锹会把孩子从墓地记录里挪出，让它重新恢复彩色并回到工作流。',
      },
    ],
    sidebarNotes: ['graveyard log', 'recover with gene', 'visual reset'],
  },
};
