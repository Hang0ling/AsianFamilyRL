import {
  apiBillingVendors,
  aiAgents,
  bannerManagement,
  capsuleDigest,
  characters,
  childIds,
  childPanels,
  defaultFatherRuleCode,
  fatherRecords,
  generationStats,
  homeAssets,
  familyLogCatalog,
  initialBlackboardEntries,
  missionSnapshot,
  motherMessages,
  motherGeneBundle,
  motherSections,
  reportWorkflowSteps,
  scoreHistory,
  scoreSeries,
  sidebarUtilities,
  statuses,
  toolPanels,
  tools,
} from '../data.js';

export {
  apiBillingVendors,
  aiAgents,
  bannerManagement,
  capsuleDigest,
  characters,
  childIds,
  childPanels,
  defaultFatherRuleCode,
  fatherRecords,
  generationStats,
  familyLogCatalog,
  homeAssets,
  initialBlackboardEntries,
  missionSnapshot,
  motherMessages,
  motherGeneBundle,
  motherSections,
  reportWorkflowSteps,
  scoreHistory,
  scoreSeries,
  sidebarUtilities,
  statuses,
  toolPanels,
  tools,
};

const orderedHomeToolIds = [
  'banner',
  'playbook',
  'blackboard',
  'rules',
  'melon',
  'shovel',
  'coins',
  'diary',
  'gene',
];

export const panelIds = new Set([
  ...Object.keys(characters),
  ...tools.map((tool) => tool.id),
  ...sidebarUtilities.map((tool) => tool.id),
]);

export function getInitialPanel(search = typeof window === 'undefined' ? '' : window.location.search) {
  const panel = new URLSearchParams(search).get('panel');
  return panel && panelIds.has(panel) ? panel : null;
}

export function getSelectedAgent(selectedAgentId) {
  return aiAgents.find((agent) => agent.id === selectedAgentId) ?? aiAgents[0];
}

export function getSelectedRecord(selectedRecordId) {
  return fatherRecords.find((record) => record.id === selectedRecordId) ?? fatherRecords[0];
}

export function getDisplayStatus(activeStatus, deadChildren) {
  if (childIds.includes(activeStatus.actorId) && deadChildren.has(activeStatus.actorId)) {
    return {
      ...activeStatus,
      text: `${characters[activeStatus.actorId].name} 已灰掉，等待新基因……`,
    };
  }

  return activeStatus;
}

export function getHomeTools() {
  const allTools = [...tools, ...sidebarUtilities];
  const toolMap = new Map(allTools.map((tool) => [tool.id, tool]));
  return orderedHomeToolIds.map((toolId) => toolMap.get(toolId)).filter(Boolean);
}

export function getHomeViewModel({ statusIndex, deadChildIds }) {
  const activeStatus = statuses[statusIndex];
  const deadChildren = deadChildIds instanceof Set ? deadChildIds : new Set(deadChildIds);

  return {
    activeStatus,
    childTransmission: childIds.includes(activeStatus.actorId) && !deadChildren.has(activeStatus.actorId),
    displayStatus: getDisplayStatus(activeStatus, deadChildren),
    homeTools: getHomeTools(),
  };
}

export function getPanelMeta(selectedPanel) {
  if (selectedPanel === 'mother') {
    return {
      eyebrow: 'Mother Console',
      title: '聪慧的妈妈详情',
      summary:
        '左侧看本次产出基因与设备分配，中间看多 agent 架构与上下文，右侧回放本轮多 agent 讨论。',
    };
  }

  if (selectedPanel === 'father') {
    return {
      eyebrow: 'Father Console',
      title: '理性的爸爸详情',
      summary: '查看单次判断链路、完整成绩曲线、判断原理和最新上下文记录，把每次判定都留成可复盘的卷宗。',
    };
  }

  if (selectedPanel && childPanels[selectedPanel]) {
    return {
      eyebrow: 'Child Console',
      title: `${childPanels[selectedPanel].profile.name}详情`,
      summary: '左边看核心文件和执行链路，中间看手机投影，右边看实时 think_log，方便追踪设备端的即时状态。',
    };
  }

  if (selectedPanel === 'rules') {
    return {
      eyebrow: 'Rule Debugger',
      title: '手枪详情',
      summary: '一边改爸爸的硬规则，一边往里注入调试上下文，再实时查看成绩计算工作流。',
    };
  }

  if (selectedPanel === 'melon') {
    return {
      eyebrow: 'Mother Debugger',
      title: '瓜子详情',
      summary: '这里专门调试妈妈的多 agent 架构状态，查看谁在工作、谁在等待、谁被纳入最终综合。',
    };
  }

  if (selectedPanel === 'gene') {
    return {
      eyebrow: 'Gene Console',
      title: '基因详情',
      summary: '这里专门查看当前基因批次、策略单元和设备分配，确认妈妈的产出与孩子执行是否一致。',
    };
  }

  if (selectedPanel === 'shovel') {
    return {
      eyebrow: 'Recovery Console',
      title: '铁锹详情',
      summary: '这里会展示墓地中的孩子、他们死前最后做了什么，以及回退和恢复操作。',
    };
  }

  const tool = toolPanels[selectedPanel];
  return {
    eyebrow: 'Tool Surface',
    title: tool.title,
    summary: `${tool.subtitle}，在抽屉里延续同一套极简白色界面风格。`,
  };
}

const runtimeAdapter = {
  name: 'mock-runtime-adapter',
  apiBillingVendors,
  aiAgents,
  bannerManagement,
  capsuleDigest,
  characters,
  childIds,
  childPanels,
  defaultFatherRuleCode,
  fatherRecords,
  generationStats,
  familyLogCatalog,
  homeAssets,
  initialBlackboardEntries,
  missionSnapshot,
  motherMessages,
  motherGeneBundle,
  motherSections,
  panelIds,
  reportWorkflowSteps,
  scoreHistory,
  scoreSeries,
  sidebarUtilities,
  statuses,
  toolPanels,
  tools,
  getDisplayStatus,
  getHomeTools,
  getHomeViewModel,
  getInitialPanel,
  getPanelMeta,
  getSelectedAgent,
  getSelectedRecord,
};

export default runtimeAdapter;
