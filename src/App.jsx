import { startTransition, useEffect, useRef, useState } from 'react';
import runtimeAdapter, {
  apiBillingVendors,
  aiAgents,
  bannerManagement,
  characters,
  childIds,
  childPanels,
  defaultFatherRuleCode,
  fatherRecords,
  familyLogCatalog,
  generationStats,
  homeAssets,
  initialBlackboardEntries,
  missionSnapshot,
  motherMessages,
  motherGeneBundle,
  motherSections,
  reportWorkflowSteps,
  scoreSeries,
  sidebarUtilities,
  statuses,
  toolPanels,
  tools,
} from './adapters/index.js';

function App() {
  const [statusIndex, setStatusIndex] = useState(0);
  const [selectedPanel, setSelectedPanel] = useState(() => runtimeAdapter.getInitialPanel());
  const [selectedAgentId, setSelectedAgentId] = useState(aiAgents[0].id);
  const [selectedRecordId, setSelectedRecordId] = useState(fatherRecords[0].id);
  const [fatherRuleCode, setFatherRuleCode] = useState(defaultFatherRuleCode);
  const [liveTick, setLiveTick] = useState(0);
  const [deadChildIds, setDeadChildIds] = useState([]);
  const [geneBatch, setGeneBatch] = useState(7);
  const [graveyardLog, setGraveyardLog] = useState([]);
  const [bannerText, setBannerText] = useState(missionSnapshot.objective);
  const [blackboardEntries, setBlackboardEntries] = useState(initialBlackboardEntries);
  const [apiBindings, setApiBindings] = useState(() =>
    Object.fromEntries(apiBillingVendors.map((vendor) => [vendor.id, ''])),
  );
  const demoChildCursorRef = useRef(0);

  useEffect(() => {
    const statusTimer = window.setInterval(() => {
      setStatusIndex((currentIndex) => (currentIndex + 1) % statuses.length);
    }, 3400);

    const liveTimer = window.setInterval(() => {
      setLiveTick((currentTick) => currentTick + 1);
    }, 2600);

    return () => {
      window.clearInterval(statusTimer);
      window.clearInterval(liveTimer);
    };
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedPanel) {
      url.searchParams.set('panel', selectedPanel);
    } else {
      url.searchParams.delete('panel');
    }
    window.history.replaceState({}, '', url);
  }, [selectedPanel]);

  const deadChildren = new Set(deadChildIds);
  const { activeStatus, childTransmission, homeTools } = runtimeAdapter.getHomeViewModel({
    deadChildIds,
    statusIndex,
  });
  const detailOpen = selectedPanel !== null;
  const selectedRecord = runtimeAdapter.getSelectedRecord(selectedRecordId);
  const selectedAgent = runtimeAdapter.getSelectedAgent(selectedAgentId);

  const openPanel = (panelId) => {
    startTransition(() => {
      setSelectedPanel(panelId);
    });
  };

  const goHome = () => {
    startTransition(() => {
      setSelectedPanel(null);
    });
  };

  const killChild = (childId) => {
    if (!childIds.includes(childId) || deadChildren.has(childId)) {
      return;
    }

    setDeadChildIds((current) => [...current, childId]);
    setGraveyardLog((current) => [
      createGraveyardEntry({
        type: 'bury',
        childId,
        detail: `${characters[childId].deviceBadge} 已灰掉，等待妈妈下发新的基因。`,
      }),
      ...current,
    ]);
  };

  const reviveChildrenWithGene = () => {
    if (!deadChildIds.length) {
      return;
    }

    const revivedNames = deadChildIds.map((childId) => characters[childId].shortName).join('、');
    const nextGeneBatch = geneBatch + 1;

    setDeadChildIds([]);
    setGeneBatch(nextGeneBatch);
    setGraveyardLog((current) => [
      createGraveyardEntry({
        type: 'revive',
        detail: `妈妈下发 ${formatGeneBatch(nextGeneBatch)}，${revivedNames} 恢复彩色并重新加入工作流。`,
      }),
      ...current,
    ]);
  };

  const rollbackLastChild = () => {
    if (!deadChildIds.length) {
      return;
    }

    const lastBuried = graveyardLog.find(
      (entry) => entry.type === 'bury' && entry.childId && deadChildIds.includes(entry.childId),
    );
    const targetChildId = lastBuried?.childId ?? deadChildIds[deadChildIds.length - 1];

    setDeadChildIds((current) => current.filter((childId) => childId !== targetChildId));
    setGraveyardLog((current) => [
      createGraveyardEntry({
        type: 'rollback',
        childId: targetChildId,
        detail: `${characters[targetChildId].shortName} 的最近一次处决已回退，设备重新回到彩色运行状态。`,
      }),
      ...current,
    ]);
  };

  const addBlackboardEntry = ({ type, title, content }) => {
    setBlackboardEntries((current) => [
      {
        id: `board-${Date.now()}`,
        type,
        title,
        content,
        author: '手动添加',
      },
      ...current,
    ]);
  };

  const removeBlackboardEntry = (entryId) => {
    setBlackboardEntries((current) => current.filter((entry) => entry.id !== entryId));
  };

  const updateApiBinding = (vendorId, value) => {
    setApiBindings((current) => ({ ...current, [vendorId]: value }));
  };

  useEffect(() => {
    if (activeStatus.actorId === 'father') {
      const targetChildId = childIds[demoChildCursorRef.current % childIds.length];
      demoChildCursorRef.current = (demoChildCursorRef.current + 1) % childIds.length;

      if (deadChildIds.length === 1 && deadChildIds[0] === targetChildId) {
        return;
      }

      setDeadChildIds((current) => (current.includes(targetChildId) ? current : [targetChildId]));
      setGraveyardLog((current) => [
        createGraveyardEntry({
          type: 'bury',
          childId: targetChildId,
          detail: `爸爸刚完成一次判断，${characters[targetChildId].shortName} 被打叉并灰掉，等待妈妈补发新的基因。`,
        }),
        ...current,
      ]);
      return;
    }

    if (activeStatus.actorId === 'mother' && deadChildIds.length) {
      const revivedNames = deadChildIds.map((childId) => characters[childId].shortName).join('、');
      const nextGeneBatch = geneBatch + 1;

      setDeadChildIds([]);
      setGeneBatch(nextGeneBatch);
      setGraveyardLog((current) => [
        createGraveyardEntry({
          type: 'revive',
          detail: `妈妈完成一次基因重配，发出 ${formatGeneBatch(nextGeneBatch)}，${revivedNames} 恢复彩色继续运行。`,
        }),
        ...current,
      ]);
    }
  }, [statusIndex]);

  return (
    <div className={`app-shell ${detailOpen ? 'is-detail-open' : ''}`}>
      {!detailOpen ? (
        <HomeStage
          activeStatus={activeStatus}
          bannerText={bannerText}
          childTransmission={childTransmission}
          deadChildren={deadChildren}
          homeTools={homeTools}
          onOpenPanel={openPanel}
        />
      ) : (
        <div className="detail-stage">
          <Sidebar
            activeStatus={activeStatus}
            deadChildren={deadChildren}
            selectedPanel={selectedPanel}
            onOpenPanel={openPanel}
            onGoHome={goHome}
          />
          <DetailDrawer
            deadChildIds={deadChildIds}
            fatherRuleCode={fatherRuleCode}
            bannerText={bannerText}
            blackboardEntries={blackboardEntries}
            geneBatch={geneBatch}
            graveyardLog={graveyardLog}
            liveTick={liveTick}
            apiBindings={apiBindings}
            selectedAgent={selectedAgent}
            selectedAgentId={selectedAgentId}
            selectedPanel={selectedPanel}
            selectedRecord={selectedRecord}
            selectedRecordId={selectedRecordId}
            onApiBindingChange={updateApiBinding}
            onAgentChange={setSelectedAgentId}
            onBannerTextChange={setBannerText}
            onAddBlackboardEntry={addBlackboardEntry}
            onKillChild={killChild}
            onRemoveBlackboardEntry={removeBlackboardEntry}
            onRecordChange={setSelectedRecordId}
            onReviveChildren={reviveChildrenWithGene}
            onRollbackLastChild={rollbackLastChild}
            onRuleCodeChange={setFatherRuleCode}
          />
        </div>
      )}
    </div>
  );
}

function HomeStage({
  activeStatus,
  bannerText,
  childTransmission,
  deadChildren,
  homeTools,
  onOpenPanel,
}) {
  return (
    <div className="home-stage">
      <div className="brand-stack">
        <button className="plaque-frame" onClick={() => onOpenPanel('mother')} type="button">
          <img
            className="plaque-horizontal"
            src={homeAssets.familyHorizontal}
            alt="东亚家庭横向牌匾"
          />
        </button>
        <MissionBoard bannerText={bannerText} />
      </div>

      <div className="triangle-scene">
        <div className="scene-canvas">
          <CharacterNode
            id="mother"
            className="node-mother"
            character={characters.mother}
            isWorking={activeStatus.actorId === 'mother'}
            onClick={onOpenPanel}
          />

          <div className="connection-layer" aria-hidden="true">
            <img
              className={`arrow arrow-left-down ${
                activeStatus.actorId === 'mother' ? 'is-transmitting' : ''
              }`}
              src={homeAssets.arrowAsset}
              alt=""
            />
            <img
              className={`arrow arrow-right-down ${
                activeStatus.actorId === 'father' ? 'is-transmitting' : ''
              }`}
              src={homeAssets.arrowAsset}
              alt=""
            />
            <img
              className={`arrow arrow-bottom ${childTransmission ? 'is-transmitting' : ''}`}
              src={homeAssets.arrowAsset}
              alt=""
            />
          </div>

          <div className="child-cluster">
            {childIds.map((childId) => (
              <CharacterNode
                key={childId}
                id={childId}
                className="node-child"
                compact
                character={characters[childId]}
                isDead={deadChildren.has(childId)}
                isWorking={activeStatus.actorId === childId && !deadChildren.has(childId)}
                metaLabel={characters[childId].deviceBadge}
                onClick={onOpenPanel}
              />
            ))}
          </div>

          <CharacterNode
            id="father"
            className="node-father"
            character={characters.father}
            isWorking={activeStatus.actorId === 'father'}
            onClick={onOpenPanel}
          />

          <div className="banner-wrap">
            <img className="banner-image" src={homeAssets.bannerAsset} alt="任务横幅" />
            <div className="banner-copy">{bannerText}</div>
          </div>

          <div className="tool-row">
            {homeTools.map((tool) => (
              <button
                key={tool.id}
                className="tool-button"
                onClick={() => onOpenPanel(tool.id)}
                type="button"
              >
                <img src={tool.asset} alt={tool.name} />
                <strong>{tool.name}</strong>
                <span>{tool.homeNote ?? tool.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MissionBoard({ bannerText }) {
  const summaryItems = [
    ['任务编号', missionSnapshot.missionId],
    ['当前代数', `G-0${missionSnapshot.currentGeneration}`],
    ['孩子状态', `${missionSnapshot.activeChildren} 存活 / ${missionSnapshot.deadChildren} 灰掉`],
    ['平均成绩', `${missionSnapshot.avgScore}`],
  ];

  return (
    <section className="mission-board">
      <div className="mission-board-head">
        <div>
          <strong>{missionSnapshot.title}</strong>
          <p>{bannerText}</p>
        </div>
        <span className="status-tag">{missionSnapshot.status}</span>
      </div>
      <div className="mission-kpi-grid">
        {summaryItems.map(([label, value]) => (
          <div key={label} className="mission-kpi-card">
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <p className="mission-route">{missionSnapshot.routeStatus}</p>
    </section>
  );
}

function CharacterNode({
  character,
  id,
  onClick,
  isWorking,
  isDead = false,
  className,
  compact = false,
  metaLabel,
}) {
  return (
    <button
      className={`character-node ${className} ${compact ? 'is-compact' : ''} ${
        isWorking ? 'is-working' : ''
      } ${isDead ? 'is-dead' : ''}`}
      onClick={() => onClick(id)}
      type="button"
    >
      <div className="character-image-wrap">
        <img src={character.asset} alt={character.name} />
        {isDead ? (
          <span className="death-mark" aria-hidden="true">
            <img src={homeAssets.wrongAsset} alt="" />
          </span>
        ) : null}
      </div>
      <div className="character-copy">
        <strong>{character.name}</strong>
        <span>{metaLabel ?? character.subtitle}</span>
      </div>
    </button>
  );
}

function Sidebar({ selectedPanel, onGoHome, onOpenPanel, activeStatus, deadChildren }) {
  return (
    <aside className="family-sidebar">
      <button
        className={`sidebar-plaque ${selectedPanel === null ? 'is-selected' : ''}`}
        onClick={onGoHome}
        title="返回主界面"
        type="button"
      >
        <img src={homeAssets.familyVertical} alt="东亚家庭" />
      </button>

      <div className="sidebar-group">
        {['mother', 'daughter', 'son', 'dog', 'father'].map((panelId) => {
          const character = characters[panelId];
          const isDead = childIds.includes(panelId) && deadChildren.has(panelId);

          return (
            <button
              key={panelId}
              className={`sidebar-icon ${selectedPanel === panelId ? 'is-selected' : ''} ${
                activeStatus.actorId === panelId && !isDead ? 'is-working' : ''
              } ${isDead ? 'is-dead' : ''}`}
              onClick={() => onOpenPanel(panelId)}
              title={character.name}
              type="button"
            >
              <span className="sidebar-icon-art">
                <img src={character.asset} alt={character.name} />
                {isDead ? (
                  <span className="death-mark sidebar-death-mark" aria-hidden="true">
                    <img src={homeAssets.wrongAsset} alt="" />
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-group">
        {runtimeAdapter.getHomeTools().map((tool) => (
          <button
            key={tool.id}
            className={`sidebar-icon ${selectedPanel === tool.id ? 'is-selected' : ''}`}
            onClick={() => onOpenPanel(tool.id)}
            title={tool.name}
            type="button"
          >
            <span className="sidebar-icon-art">
              <img src={tool.asset} alt={tool.name} />
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

function DetailDrawer({
  apiBindings,
  bannerText,
  blackboardEntries,
  deadChildIds,
  fatherRuleCode,
  geneBatch,
  graveyardLog,
  liveTick,
  onAddBlackboardEntry,
  onApiBindingChange,
  onAgentChange,
  onBannerTextChange,
  onKillChild,
  onRemoveBlackboardEntry,
  onRecordChange,
  onReviveChildren,
  onRollbackLastChild,
  onRuleCodeChange,
  selectedAgent,
  selectedAgentId,
  selectedPanel,
  selectedRecord,
  selectedRecordId,
}) {
  const detailMeta = runtimeAdapter.getPanelMeta(selectedPanel);

  return (
    <div className="detail-drawer">
      <header className="drawer-header">
        <div>
          <p className="eyebrow">{detailMeta.eyebrow}</p>
          <h1>{detailMeta.title}</h1>
        </div>
        <p className="drawer-summary">{detailMeta.summary}</p>
      </header>

      <div className="drawer-body">
        {selectedPanel === 'mother' ? (
          <MotherPanel selectedAgent={selectedAgent} selectedAgentId={selectedAgentId} onAgentChange={onAgentChange} />
        ) : null}

        {selectedPanel === 'father' ? (
          <FatherPanel selectedRecord={selectedRecord} selectedRecordId={selectedRecordId} onRecordChange={onRecordChange} />
        ) : null}

        {selectedPanel && childPanels[selectedPanel] ? (
          <ChildPanel
            childId={selectedPanel}
            geneBatch={geneBatch}
            isDead={deadChildIds.includes(selectedPanel)}
            liveTick={liveTick}
            onKillChild={onKillChild}
          />
        ) : null}

        {selectedPanel === 'rules' ? (
          <RulesPanel fatherRuleCode={fatherRuleCode} onRuleCodeChange={onRuleCodeChange} />
        ) : null}

        {selectedPanel === 'shovel' ? (
          <ShovelPanel
            deadChildIds={deadChildIds}
            geneBatch={geneBatch}
            graveyardLog={graveyardLog}
            onRollbackLastChild={onRollbackLastChild}
            onReviveChildren={onReviveChildren}
          />
        ) : null}

        {selectedPanel === 'coins' ? (
          <CoinsPanel apiBindings={apiBindings} onApiBindingChange={onApiBindingChange} />
        ) : null}

        {selectedPanel === 'melon' ? (
          <MelonPanel
            selectedAgent={selectedAgent}
            selectedAgentId={selectedAgentId}
            onAgentChange={onAgentChange}
          />
        ) : null}

        {selectedPanel === 'diary' ? <DiaryPanel /> : null}

        {selectedPanel === 'gene' ? <GenePanel /> : null}

        {selectedPanel === 'report' ? <ReportPanel /> : null}

        {selectedPanel === 'banner' ? (
          <BannerPanel bannerText={bannerText} onBannerTextChange={onBannerTextChange} />
        ) : null}

        {selectedPanel === 'blackboard' ? (
          <BlackboardPanel
            entries={blackboardEntries}
            onAddEntry={onAddBlackboardEntry}
            onRemoveEntry={onRemoveBlackboardEntry}
          />
        ) : null}

        {selectedPanel &&
        toolPanels[selectedPanel] &&
        selectedPanel !== 'rules' &&
        selectedPanel !== 'shovel' &&
        selectedPanel !== 'coins' &&
        selectedPanel !== 'melon' &&
        selectedPanel !== 'diary' &&
        selectedPanel !== 'gene' &&
        selectedPanel !== 'report' &&
        selectedPanel !== 'banner' &&
        selectedPanel !== 'blackboard' ? (
          <ToolPanel panelId={selectedPanel} />
        ) : null}
      </div>
    </div>
  );
}

function MotherPanel({ selectedAgent, selectedAgentId, onAgentChange }) {
  const geneDetail = motherSections.find((section) => section.id === 'gene-detail');
  const geneRecipients = childIds.map((childId) => ({
    id: childId,
    name: characters[childId].name,
    device: characters[childId].deviceBadge,
    subtitle: characters[childId].subtitle,
  }));

  return (
    <div className="panel-grid mother-layout">
      <div className="panel-column">
        <section className="panel-card gene-action-card">
          <div className="panel-card-header">
            <div>
              <h2>{geneDetail.title}</h2>
              <p>{motherGeneBundle.geneId}</p>
            </div>
          </div>
          <p className="muted-paragraph">{geneDetail.body}</p>
          <div className="gene-stat-row">
            <div>
              <span>当前代数</span>
              <strong>{`G-0${motherGeneBundle.generation}`}</strong>
            </div>
            <div>
              <span>本轮昵称</span>
              <strong>{motherGeneBundle.nickname}</strong>
            </div>
          </div>
          <div className="detail-block">
            <strong>为什么会产出这轮基因</strong>
            <p>{motherGeneBundle.mutationReason}</p>
          </div>
          <div className="detail-block">
            <strong>孩子核心倾向</strong>
            <p>{motherGeneBundle.brainSummary}</p>
          </div>
          <div className="detail-block">
            <strong>策略单元</strong>
            <div className="architecture-list">
              {motherGeneBundle.strategyUnits.map((unit) => (
                <article key={unit.unitId} className="architecture-row">
                  <div className="architecture-row-head">
                    <strong>{unit.name}</strong>
                    <span>{unit.unitId}</span>
                  </div>
                  <p>{unit.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="detail-block">
            <strong>系统指令摘要</strong>
            <p>{motherGeneBundle.compiledPrompt}</p>
          </div>
          <div className="detail-block">
            <strong>妈妈的最新结论</strong>
            <p>{motherMessages[motherMessages.length - 1].text}</p>
          </div>
          <div className="detail-block">
            <strong>下发对象</strong>
            <div className="recipient-list">
              {geneRecipients.map((recipient) => (
                <article key={recipient.id} className="recipient-card">
                  <strong>{recipient.name}</strong>
                  <span>{recipient.device}</span>
                  <p>{recipient.subtitle}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="detail-block">
            <strong>边界要求</strong>
            <div className="bullet-chip-list">
              {motherGeneBundle.safetyConstraints.map((item) => (
                <span key={item} className="status-tag is-soft">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="panel-column">
        <section className="panel-card agent-card architecture-card">
          <div className="panel-card-header">
            <div>
              <h2>多 agent 架构与详情</h2>
              <p>妈妈先收集不同模型的意见，再综合成一份给孩子的执行方案</p>
            </div>
          </div>
          <div className="agent-detail">
            <div className="agent-detail-main">
              <div className="agent-detail-head">
                <img src={selectedAgent.asset} alt={selectedAgent.name} />
                <div>
                  <strong>{selectedAgent.name}</strong>
                  <span>{selectedAgent.model}</span>
                </div>
              </div>
              <p className="muted-paragraph">{selectedAgent.context}</p>
              <p className="micro-copy">{selectedAgent.config}</p>
            </div>
            <div className="agent-picker" role="tablist" aria-label="多 agent 头像选择">
              {aiAgents.map((agent) => (
                <button
                  key={agent.id}
                  className={`agent-avatar ${selectedAgentId === agent.id ? 'is-selected' : ''}`}
                  onClick={() => onAgentChange(agent.id)}
                  title={agent.name}
                  type="button"
                >
                  <img src={agent.asset} alt={agent.name} />
                </button>
              ))}
            </div>
            <div className="architecture-list">
              {aiAgents.map((agent) => (
                <article
                  key={agent.id}
                  className={`architecture-row ${selectedAgentId === agent.id ? 'is-selected' : ''}`}
                >
                  <div className="architecture-row-head">
                    <strong>{agent.name}</strong>
                    <span>{agent.model}</span>
                  </div>
                  <p>{agent.context}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="panel-column">
        <section className="panel-card chat-card">
          <div className="panel-card-header">
            <div>
              <h2>多 agent 对话</h2>
              <p>围绕同一条评论轮流发言，最后由妈妈综合</p>
            </div>
          </div>
          <div className="chat-log">
            {motherMessages.map((message) => {
              const avatar =
                message.agentId === 'mother'
                  ? characters.mother.asset
                  : aiAgents.find((agent) => agent.id === message.agentId)?.asset;

              return (
                <article
                  key={message.id}
                  className={`chat-row ${message.side === 'right' ? 'is-self' : ''}`}
                >
                  <img className="chat-avatar" src={avatar} alt={message.title} />
                  <div className="chat-bubble">
                    <strong>{message.title}</strong>
                    <p>{message.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function FatherPanel({ selectedRecord, selectedRecordId, onRecordChange }) {
  return (
    <div className="panel-grid father-layout">
      <section className="panel-card record-card">
        <div className="panel-card-header">
          <div>
            <h2>过往记录</h2>
            <p>点击查看每次判断链路</p>
          </div>
        </div>

        <div className="record-list">
          {fatherRecords.map((record) => (
            <button
              key={record.id}
              className={`record-item ${selectedRecordId === record.id ? 'is-selected' : ''}`}
              onClick={() => onRecordChange(record.id)}
              type="button"
            >
              <strong>{record.label}</strong>
              <span>{record.summary}</span>
            </button>
          ))}
        </div>

        <section className="record-summary-card">
          <div className="record-summary-head">
            <div>
              <span>基因快照</span>
              <strong>{selectedRecord.snapshot.geneId}</strong>
            </div>
            <div>
              <span>本次判定</span>
              <strong>{selectedRecord.signal.decision}</strong>
            </div>
          </div>
          <div className="tag-row">
            <span className="status-tag">{selectedRecord.snapshot.generation}</span>
            <span className="status-tag">{selectedRecord.snapshot.strategySummary}</span>
            <span className="status-tag">{selectedRecord.snapshot.brainSummary}</span>
          </div>
          <p className="muted-paragraph">{selectedRecord.signal.reason}</p>
        </section>

        <div className="log-stack">
          <LogSection
            title="think_log：openclaw 的一步指令"
            rows={[
              ['一步指令', selectedRecord.thinkLog.instruction],
              ['思考过程', selectedRecord.thinkLog.process],
              ['输出指令', selectedRecord.thinkLog.output],
            ]}
          />
          <LogSection
            title="act_log：autoGLM 的一次响应"
            rows={[
              ['思考过程', selectedRecord.actLog.process],
              ['执行结果', selectedRecord.actLog.result],
            ]}
          />
          <LogSection
            title="info_log：详细信息描述"
            rows={[
              ['孩子编号', selectedRecord.infoLog.childId],
              ['设备编号', selectedRecord.infoLog.deviceId],
              ['token 使用量', selectedRecord.infoLog.tokens],
            ]}
          />
        </div>
      </section>

      <section className="panel-card score-card">
        <div className="panel-card-header">
          <div>
            <h2>成绩单</h2>
            <p>曲线走势图与历史成绩</p>
          </div>
        </div>
        <div className="score-summary-card record-outcome-grid">
          <div>
            <span>最终成绩</span>
            <strong>{selectedRecord.outcome.finalScore}</strong>
          </div>
          <div>
            <span>通过阈值</span>
            <strong>{selectedRecord.outcome.passThreshold}</strong>
          </div>
          <div>
            <span>达成进度</span>
            <strong>{selectedRecord.outcome.progressToSuccess}</strong>
          </div>
          <div>
            <span>被打叉原因</span>
            <strong>{selectedRecord.outcome.killReason}</strong>
          </div>
        </div>
        <LineChart values={scoreSeries} />
        <div className="metric-breakdown-list">
          {selectedRecord.metricBreakdown.map((metric) => (
            <article key={metric.name} className="metric-breakdown-row">
              <div>
                <strong>{metric.name}</strong>
                <p>{metric.evidence}</p>
              </div>
              <div className="metric-breakdown-value">
                <span>raw {metric.rawValue}</span>
                <strong>{metric.weightedScore}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card code-card">
        <div className="panel-card-header">
          <div>
            <h2>判断原理与上下文</h2>
            <p>爸爸只看原则、卷宗和最新一次的判断</p>
          </div>
        </div>
        <div className="supplement-stack">
          <section className="judge-card">
            <div className="subsection-head">
              <strong>判断原理</strong>
              <span>{selectedRecord.signal.decision}</span>
            </div>
            <div className="principle-list">
              <article className="principle-item">
                <strong>先看成绩，再看上下文</strong>
                <p>先读取轮数、自然度、风险扣分，再回看 think_log 和 act_log，避免只凭一句话武断出手。</p>
              </article>
              <article className="principle-item">
                <strong>命中风险就要减速</strong>
                <p>如果出现风险预警或上下文发冷，爸爸优先让孩子停下、收束，避免继续追问。</p>
              </article>
              <article className="principle-item">
                <strong>卷宗要能回流给妈妈</strong>
                <p>每次判断都要留下替换建议和处罚证据，方便妈妈下一轮调基因，而不是只给一个结果。</p>
              </article>
            </div>
          </section>
          <section className="judge-card">
            <div className="subsection-head">
              <strong>爸爸的细项判断</strong>
              <span>{selectedRecord.outcome.survivalDecision}</span>
            </div>
            <div className="judge-list">
              {selectedRecord.judgeOutputs.map((judge) => (
                <article key={judge.name} className="judge-row">
                  <div>
                    <strong>{judge.name}</strong>
                    <p>{judge.reason}</p>
                  </div>
                  <span className="status-tag">{judge.decision}</span>
                </article>
              ))}
            </div>
          </section>
          <section className="judge-card">
            <div className="subsection-head">
              <strong>当前上下文与最新判断</strong>
              <span>{selectedRecord.signal.currentScore} 分</span>
            </div>
            <div className="record-summary-head">
              <div>
                <span>基因快照</span>
                <strong>{selectedRecord.snapshot.geneId}</strong>
              </div>
              <div>
                <span>设备编号</span>
                <strong>{selectedRecord.infoLog.deviceId}</strong>
              </div>
            </div>
            <div className="bullet-chip-list">
              {selectedRecord.signal.warnings.map((warning) => (
                <span key={warning} className="status-tag is-soft">
                  {warning}
                </span>
              ))}
            </div>
            <p className="muted-paragraph">{selectedRecord.signal.replacementHint}</p>
            <div className="penalty-list">
              {selectedRecord.penalties.map((penalty) => (
                <article key={penalty.name} className="penalty-row">
                  <strong>{penalty.name}</strong>
                  <span>{penalty.value}</span>
                  <p>{penalty.evidence}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function LogSection({ title, rows }) {
  return (
    <section className="log-section">
      <h3>{title}</h3>
      <div className="log-rows">
        {rows.map(([label, value]) => (
          <div key={label} className="log-row">
            <span>{label}</span>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChildPanel({ childId, geneBatch, isDead, liveTick, onKillChild }) {
  const child = childPanels[childId];
  const coreFiles = buildChildCoreFiles(child);
  const activeFeedIndex = isDead ? -1 : liveTick % child.liveFeed.length;
  const activeThoughtIndex = isDead ? -1 : liveTick % child.thoughtStream.length;
  const latestEvent = child.recentEvents[0];
  const [selectedFileName, setSelectedFileName] = useState(coreFiles[0].name);

  useEffect(() => {
    setSelectedFileName(coreFiles[0].name);
  }, [childId]);

  const selectedFile = coreFiles.find((file) => file.name === selectedFileName) ?? coreFiles[0];

  return (
    <div className="panel-grid child-layout">
      <section className="panel-card child-profile-card">
        <div className={`child-profile-head ${isDead ? 'is-dead' : ''}`}>
          <div className="profile-image-wrap">
            <img src={child.profile.asset} alt={child.profile.name} />
            {isDead ? (
              <span className="death-mark" aria-hidden="true">
                <img src={homeAssets.wrongAsset} alt="" />
              </span>
            ) : null}
          </div>
          <div>
            <h2>{child.profile.name}</h2>
            <p>OpenClaw + AutoGLM + 设备</p>
          </div>
        </div>
        <p className="muted-paragraph">{child.profile.intro}</p>
        <div className={`life-state-card ${isDead ? 'is-dead' : ''}`}>
          <div>
            <span>运行状态</span>
            <strong>
              {isDead ? '已灰掉，等待妈妈下发新基因' : `彩色运行中 · ${formatGeneBatch(geneBatch)}`}
            </strong>
          </div>
          <button
            className="action-button is-secondary"
            disabled={isDead}
            onClick={() => onKillChild(childId)}
            type="button"
          >
            {isDead ? '已被杀死' : '模拟被杀死'}
          </button>
        </div>
        <div className="meta-grid">
          <div>
            <span>当前代数</span>
            <strong>{child.projectionStatus.generation}</strong>
          </div>
          <div>
            <span>设备投影</span>
            <strong>{child.device}</strong>
          </div>
          <div>
            <span>当前成绩</span>
            <strong>{child.projectionStatus.currentScore}</strong>
          </div>
          <div>
            <span>执行步数</span>
            <strong>{child.projectionStatus.eventCount}</strong>
          </div>
          <div>
            <span>总 token</span>
            <strong>{child.projectionStatus.totalTokens}</strong>
          </div>
          <div>
            <span>风险等级</span>
            <strong>{child.projectionStatus.killRisk}</strong>
          </div>
        </div>
        <div className="file-chip-row">
          {coreFiles.map((file) => (
            <button
              key={file.name}
              className={`file-chip ${selectedFile.name === file.name ? 'is-selected' : ''}`}
              onClick={() => setSelectedFileName(file.name)}
              type="button"
            >
              {file.name}
            </button>
          ))}
        </div>
        <div className="file-preview">
          <div className="file-preview-head">
            <strong>{selectedFile.name}</strong>
            <span>{selectedFile.summary}</span>
          </div>
          <pre>{selectedFile.content}</pre>
        </div>
      </section>

      <section className="panel-card phone-card">
        <div className={`phone-shell ${isDead ? 'is-dead' : ''}`}>
          <div className="phone-topbar">
            <span />
            <strong>手机屏幕投影</strong>
            <div className="live-pill">{isDead ? 'Offline' : 'Live'}</div>
          </div>
          <div className="phone-screen">
            {isDead ? (
              <div className="screen-overlay">
                <span className="death-mark is-static" aria-hidden="true">
                  <img src={homeAssets.wrongAsset} alt="" />
                </span>
                <p>设备已停机，等待妈妈下发新的基因后恢复。</p>
              </div>
            ) : null}

            {child.liveFeed.map((line, index) => (
              <div
                key={line}
                className={`phone-feed-row ${index === activeFeedIndex ? 'is-live' : ''}`}
              >
                <span className="phone-dot" />
                <p>{line}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="artifact-stack">
          <article className="artifact-card">
            <div className="subsection-head">
              <strong>最近一次操作</strong>
              <span>{latestEvent.actionType}</span>
            </div>
            <p>{latestEvent.executorCommand}</p>
            <div className="event-meta-grid">
              <div>
                <span>交互对象</span>
                <strong>{latestEvent.targetUser}</strong>
              </div>
              <div>
                <span>执行结果</span>
                <strong>{latestEvent.executionResult}</strong>
              </div>
              <div>
                <span>耗时</span>
                <strong>{latestEvent.latencyMs}</strong>
              </div>
              <div>
                <span>token</span>
                <strong>{latestEvent.tokenUsage}</strong>
              </div>
            </div>
          </article>
          <article className="artifact-card">
            <div className="subsection-head">
              <strong>截图与反馈</strong>
              <span>{latestEvent.targetPlatform}</span>
            </div>
            <p className="artifact-path">{latestEvent.screenshotPath}</p>
            <p>{latestEvent.responseText}</p>
            <p>{latestEvent.feedback}</p>
          </article>
        </div>
      </section>

      <section className="panel-card thought-card">
        <div className="panel-card-header">
          <div>
            <h2>实时思考过程</h2>
            <p>参考日记格式持续滚动</p>
          </div>
        </div>
        {isDead ? (
          <div className="inline-alert">孩子已经灰掉，实时 think_log 暂停等待新基因恢复。</div>
        ) : null}
        <div className="event-timeline">
          {child.recentEvents.map((event) => (
            <article key={event.id} className="event-row">
              <div>
                <strong>{event.actionType}</strong>
                <p>{event.responseText}</p>
              </div>
              <span>{event.targetUser}</span>
            </article>
          ))}
        </div>
        <div className="thought-stream">
          {child.thoughtStream.map((entry, index) => (
            <article
              key={entry}
              className={`thought-row ${index === activeThoughtIndex ? 'is-live' : ''}`}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{entry}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function buildChildCoreFiles(child) {
  const geneFile = {
    name: 'current-gene.bundle.json',
    summary: '本轮基因与执行链路',
    content: `{
  "gene_id": "${child.geneBundle.geneId}",
  "generation": "${child.geneBundle.generation}",
  "nickname": "${child.geneBundle.nickname}",
  "mutation_reason": "${child.geneBundle.mutationReason}",
  "brain_summary": "${child.geneBundle.brainSummary}",
  "execution_stack": "OpenClaw -> AutoGLM -> Device",
  "strategy_units": ${JSON.stringify(child.geneBundle.strategyUnits, null, 2)},
  "safety_constraints": ${JSON.stringify(child.geneBundle.safetyConstraints, null, 2)}
}`,
  };

  return [geneFile, ...child.systemFiles];
}

function RulesPanel({ fatherRuleCode, onRuleCodeChange }) {
  const [debugState, setDebugState] = useState({
    sentiment: 'warm',
    userTurns: 8,
    riskLevel: 'medium',
    recentReplies: '哈哈 这也太真实了 确实',
  });

  const debugResult = simulateFatherRule(debugState);
  const workflow = getScoreWorkflow(debugState, debugResult);

  const updateField = (field, value) => {
    setDebugState((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="panel-grid rules-layout">
      <section className="panel-card rules-debug-card">
        <div className="panel-card-header">
          <div>
            <h2>手枪调试台</h2>
            <p>直接注入上下文，观察规则输出</p>
          </div>
        </div>

        <div className="control-grid">
          <label className="field-card">
            <span>情绪温度</span>
            <select
              value={debugState.sentiment}
              onChange={(event) => updateField('sentiment', event.target.value)}
            >
              <option value="warm">warm</option>
              <option value="neutral">neutral</option>
              <option value="cold">cold</option>
            </select>
          </label>

          <label className="field-card">
            <span>风险等级</span>
            <select
              value={debugState.riskLevel}
              onChange={(event) => updateField('riskLevel', event.target.value)}
            >
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </label>

          <label className="field-card">
            <span>用户轮数</span>
            <input
              max="12"
              min="1"
              type="number"
              value={debugState.userTurns}
              onChange={(event) => updateField('userTurns', Number(event.target.value) || 1)}
            />
          </label>

          <div className="field-card">
            <span>当前动作</span>
            <strong className="decision-label">{workflow.actionLabel}</strong>
            <p className="micro-copy">{debugResult.reason}</p>
          </div>

          <label className="field-card wide">
            <span>最近回复</span>
            <textarea
              className="debug-textarea"
              spellCheck={false}
              value={debugState.recentReplies}
              onChange={(event) => updateField('recentReplies', event.target.value)}
            />
          </label>
        </div>

        <div className="decision-card">
          <div className="decision-pill">{debugResult.action}</div>
          <p className="muted-paragraph">{workflow.decisionText}</p>
          <div className="result-pair">
            <div>
              <span>最大追问数</span>
              <strong>{debugResult.maxQuestions}</strong>
            </div>
            <div>
              <span>输出风格</span>
              <strong>{debugResult.style}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="panel-card code-card">
        <div className="panel-card-header">
          <div>
            <h2>手枪代码</h2>
            <p>这里可以直接调试具体逻辑</p>
          </div>
        </div>
        <textarea
          className="rule-editor"
          value={fatherRuleCode}
          onChange={(event) => onRuleCodeChange(event.target.value)}
          spellCheck={false}
        />
      </section>

      <section className="panel-card workflow-card">
        <div className="panel-card-header">
          <div>
            <h2>成绩计算工作流</h2>
            <p>把规则输出接到当前评分工作流里</p>
          </div>
        </div>

        <div className="workflow-track">
          {workflow.steps.map((step, index) => (
            <article key={step.title} className="workflow-step">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="metric-stack">
          {workflow.metrics.map((metric) => (
            <div key={metric.label} className="metric-row">
              <div>
                <strong>{metric.label}</strong>
                <p>{metric.note}</p>
              </div>
              <span className={metric.delta >= 0 ? 'is-positive' : 'is-negative'}>
                {formatSigned(metric.delta)}
              </span>
            </div>
          ))}
          <div className="score-summary-card">
            <div>
              <span>最终成绩</span>
              <strong>{workflow.finalScore}</strong>
            </div>
            <div>
              <span>奖励值</span>
              <strong>{workflow.reward}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShovelPanel({
  deadChildIds,
  geneBatch,
  graveyardLog,
  onReviveChildren,
  onRollbackLastChild,
}) {
  const latestBuriedEntry = graveyardLog.find((entry) => entry.type === 'bury');
  const deadChildrenDetails = deadChildIds.map((childId) => {
    const child = childPanels[childId];
    const latestAction = child.recentEvents[0];
    const fatherRecord = fatherRecords.find((record) => record.id.startsWith(childId));

    return {
      childId,
      child,
      latestAction,
      fatherRecord,
    };
  });

  return (
    <div className="panel-grid shovel-layout">
      <section className="panel-card graveyard-card">
        <div className="panel-card-header">
          <div>
            <h2>墓地列表</h2>
            <p>展示每一个已经灰掉的孩子最后在做什么</p>
          </div>
        </div>

        <div className="graveyard-grid">
          {deadChildrenDetails.length ? (
            deadChildrenDetails.map(({ childId, child, latestAction, fatherRecord }) => (
              <article key={childId} className="graveyard-detail-card">
                <div className="graveyard-node">
                  <img src={characters[childId].asset} alt={characters[childId].name} />
                  <div>
                    <strong>{characters[childId].name}</strong>
                    <p>{characters[childId].deviceBadge}</p>
                  </div>
                  <span className="status-tag">已灰掉</span>
                </div>
                <div className="graveyard-meta-grid">
                  <div>
                    <span>最后动作</span>
                    <strong>{latestAction.actionType}</strong>
                  </div>
                  <div>
                    <span>执行结果</span>
                    <strong>{latestAction.executionResult}</strong>
                  </div>
                  <div>
                    <span>当前成绩</span>
                    <strong>{child.projectionStatus.currentScore}</strong>
                  </div>
                  <div>
                    <span>处决原因</span>
                    <strong>{fatherRecord?.signal.reason ?? '等待爸爸记录'}</strong>
                  </div>
                </div>
                <div className="detail-block">
                  <strong>死前最后一次动作</strong>
                  <p>{latestAction.executorCommand}</p>
                </div>
                <div className="detail-block">
                  <strong>设备回传</strong>
                  <p>{latestAction.feedback}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">墓地现在是空的，孩子们都还活着。</div>
          )}
        </div>
      </section>

      <section className="panel-card recycle-card">
        <div className="panel-card-header">
          <div>
            <h2>回退与恢复</h2>
            <p>这里不放日志列表，只保留针对墓地状态的操作</p>
          </div>
        </div>
        <div className="detail-block">
          <strong>最近一次墓地变更</strong>
          <p>{latestBuriedEntry?.detail ?? '还没有孩子被送进墓地。'}</p>
        </div>
        <div className="gene-stat-row">
          <div>
            <span>待恢复孩子</span>
            <strong>{deadChildIds.length}</strong>
          </div>
          <div>
            <span>下一批基因</span>
            <strong>{formatGeneBatch(geneBatch + 1)}</strong>
          </div>
        </div>
        <div className="workflow-track compact">
          <article className="workflow-step">
            <span>01</span>
            <div>
              <strong>回退最近一次处决</strong>
              <p>不改基因，直接把最近一次灰掉的孩子恢复到彩色运行状态。</p>
            </div>
          </article>
          <article className="workflow-step">
            <span>02</span>
            <div>
              <strong>按新基因恢复全部</strong>
              <p>统一补发 {formatGeneBatch(geneBatch + 1)}，让墓地中的孩子全部回到工作流。</p>
            </div>
          </article>
        </div>
        <div className="action-row">
          <button
            className="action-button is-secondary"
            disabled={!deadChildIds.length}
            onClick={onRollbackLastChild}
            type="button"
          >
            回退最近一次处决
          </button>
          <button
            className="action-button"
            disabled={!deadChildIds.length}
            onClick={onReviveChildren}
            type="button"
          >
            按新基因恢复全部
          </button>
        </div>
      </section>
    </div>
  );
}

function CoinsPanel({ apiBindings, onApiBindingChange }) {
  const [hasQueried, setHasQueried] = useState(false);
  const activeVendors = apiBillingVendors.filter((vendor) => apiBindings[vendor.id]?.trim());
  const roleTotals = getRoleCostTotals(activeVendors);
  const roleSegments = Object.entries(roleTotals)
    .filter(([, value]) => value > 0)
    .map(([roleId, value]) => ({
      id: roleId,
      label: characters[roleId]?.shortName ?? roleId,
      value,
    }));
  const totalSpend = activeVendors.reduce((sum, vendor) => sum + vendor.spendUsd, 0);

  return (
    <div className="panel-grid billing-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>API_KEY 绑定</h2>
            <p>绑定厂商 key，再拉取对应的调用量与花费</p>
          </div>
        </div>
        <div className="tool-section-list">
          {apiBillingVendors.map((vendor) => (
            <article key={vendor.id} className="binding-card">
              <div className="subsection-head">
                <strong>{vendor.name}</strong>
                <span>{vendor.envKey}</span>
              </div>
              <p className="muted-paragraph">{vendor.endpoint}</p>
              <input
                className="binding-input"
                placeholder={`粘贴 ${vendor.envKey}`}
                type="password"
                value={apiBindings[vendor.id]}
                onChange={(event) => onApiBindingChange(vendor.id, event.target.value)}
              />
              <div className="tag-row">
                {vendor.models.map((model) => (
                  <span key={model} className="status-tag is-soft">
                    {model}
                  </span>
                ))}
                <span className={`status-tag ${apiBindings[vendor.id] ? '' : 'is-soft'}`}>
                  {apiBindings[vendor.id] ? '已绑定' : '未绑定'}
                </span>
              </div>
            </article>
          ))}
        </div>
        <button className="action-button" onClick={() => setHasQueried(true)} type="button">
          查询调用量与花费
        </button>
      </section>

      <section className="panel-card tool-note-card">
        <div className="panel-card-header">
          <div>
            <h2>厂商账单</h2>
            <p>展示已绑定厂商的请求数、token 与美元花费</p>
          </div>
        </div>
        {hasQueried && activeVendors.length ? (
          <div className="billing-vendor-list">
            {activeVendors.map((vendor) => (
              <article key={vendor.id} className="billing-vendor-card">
                <div className="subsection-head">
                  <strong>{vendor.name}</strong>
                  <span>{formatUsd(vendor.spendUsd)}</span>
                </div>
                <div className="event-meta-grid">
                  <div>
                    <span>请求数</span>
                    <strong>{vendor.requests}</strong>
                  </div>
                  <div>
                    <span>token</span>
                    <strong>{vendor.tokens}</strong>
                  </div>
                </div>
              </article>
            ))}
            <div className="score-summary-card">
              <div>
                <span>已绑定厂商</span>
                <strong>{activeVendors.length}</strong>
              </div>
              <div>
                <span>总花费</span>
                <strong>{formatUsd(totalSpend)}</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className="empty-state">先绑定至少一个 API_KEY，再点击“查询调用量与花费”。</div>
        )}
      </section>

      <section className="panel-card tool-note-card">
        <div className="panel-card-header">
          <div>
            <h2>角色总花费</h2>
            <p>把各家账单映射成妈妈、爸爸和孩子们的总成本</p>
          </div>
        </div>
        {hasQueried && roleSegments.length ? (
          <div className="donut-panel">
            <DonutChart segments={roleSegments} />
            <div className="donut-legend">
              {roleSegments.map((segment) => (
                <article key={segment.id} className="donut-legend-row">
                  <strong>{segment.label}</strong>
                  <span>{formatUsd(segment.value)}</span>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">查询后会在这里生成每个角色的总花费与环形图。</div>
        )}
      </section>
    </div>
  );
}

function MelonPanel({ selectedAgent, selectedAgentId, onAgentChange }) {
  const agentStatuses = aiAgents.map((agent, index) => ({
    ...agent,
    runtimeStatus:
      index === 0 ? '正在拆解意图' : index === 1 ? '正在润色口吻' : index === 2 ? '正在补全场景' : '等待综合',
    contextHealth: index < 3 ? '完整' : '部分等待',
    recentOutput: motherMessages.find((message) => message.agentId === agent.id)?.text ?? '等待本轮输出',
  }));

  return (
    <div className="panel-grid tool-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>多 agent 架构状态</h2>
            <p>这里专门调试妈妈内部的协作状态，而不是看妈妈角色页本身</p>
          </div>
        </div>
        <div className="architecture-list">
          {agentStatuses.map((agent) => (
            <button
              key={agent.id}
              className={`architecture-row architecture-row-button ${
                selectedAgentId === agent.id ? 'is-selected' : ''
              }`}
              onClick={() => onAgentChange(agent.id)}
              type="button"
            >
              <div className="architecture-row-head">
                <strong>{agent.name}</strong>
                <span>{agent.runtimeStatus}</span>
              </div>
              <p>{agent.recentOutput}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>当前选中 agent</h2>
        <div className="tool-group-stack">
          <section className="judge-card">
            <div className="subsection-head">
              <strong>{selectedAgent.name}</strong>
              <span>{selectedAgent.model}</span>
            </div>
            <p className="muted-paragraph">{selectedAgent.context}</p>
            <p className="micro-copy">{selectedAgent.config}</p>
          </section>
          <section className="judge-card">
            <div className="subsection-head">
              <strong>架构状态调试</strong>
              <span>{selectedAgentId}</span>
            </div>
            <div className="tool-group-list">
              <div className="tool-group-item">上下文完整度：{agentStatuses.find((agent) => agent.id === selectedAgentId)?.contextHealth}</div>
              <div className="tool-group-item">当前角色：{agentStatuses.find((agent) => agent.id === selectedAgentId)?.runtimeStatus}</div>
              <div className="tool-group-item">最近产出：{agentStatuses.find((agent) => agent.id === selectedAgentId)?.recentOutput}</div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function GenePanel() {
  const recipients = childIds.map((childId) => ({
    id: childId,
    name: characters[childId].name,
    device: characters[childId].deviceBadge,
  }));

  return (
    <div className="panel-grid tool-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>当前基因批次</h2>
            <p>查看本轮基因内容、策略单元和边界要求</p>
          </div>
        </div>
        <div className="tool-stat-grid">
          <article className="tool-stat-card">
            <span>基因 ID</span>
            <strong>{motherGeneBundle.geneId}</strong>
          </article>
          <article className="tool-stat-card">
            <span>当前代数</span>
            <strong>{`G-0${motherGeneBundle.generation}`}</strong>
          </article>
          <article className="tool-stat-card">
            <span>昵称</span>
            <strong>{motherGeneBundle.nickname}</strong>
          </article>
          <article className="tool-stat-card">
            <span>父代来源</span>
            <strong>{motherGeneBundle.parentGeneIds.join(' / ')}</strong>
          </article>
        </div>
        <div className="tool-section-list">
          <article className="tool-section">
            <strong>变异原因</strong>
            <p>{motherGeneBundle.mutationReason}</p>
          </article>
          <article className="tool-section">
            <strong>系统指令摘要</strong>
            <p>{motherGeneBundle.compiledPrompt}</p>
          </article>
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>设备分配</h2>
        <div className="recipient-list">
          {recipients.map((recipient) => (
            <article key={recipient.id} className="recipient-card">
              <strong>{recipient.name}</strong>
              <span>{recipient.device}</span>
              <p>{motherGeneBundle.nickname}</p>
            </article>
          ))}
        </div>
        <div className="tool-group-stack">
          <section className="tool-group">
            <strong>策略单元</strong>
            <div className="tool-group-list">
              {motherGeneBundle.strategyUnits.map((unit) => (
                <div key={unit.unitId} className="tool-group-item">
                  {unit.name}：{unit.description}
                </div>
              ))}
            </div>
          </section>
          <section className="tool-group">
            <strong>边界要求</strong>
            <div className="tool-group-list">
              {motherGeneBundle.safetyConstraints.map((item) => (
                <div key={item} className="tool-group-item">
                  {item}
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function DiaryPanel() {
  const diaryEntries = buildDiaryEntries();

  return (
    <div className="panel-grid diary-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>家庭日志目录</h2>
            <p>把所有运行日志、事件记录和卷宗入口统一收在这里</p>
          </div>
        </div>
        <div className="tool-section-list">
          {familyLogCatalog.map((item) => (
            <article key={item.title} className="tool-section">
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
              <div className="tag-row">
                {item.fields.map((field) => (
                  <span key={field} className="status-tag is-soft">
                    {field}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>日志回放</h2>
            <p>think_log、act_log、info_log、ActionEvent、KillSignal 和 EpisodeRecord 全都摊开</p>
          </div>
        </div>
        <div className="diary-stream">
          {diaryEntries.map((entry) => (
            <article key={entry.id} className="diary-entry-card">
              <div className="subsection-head">
                <strong>{entry.title}</strong>
                <span>{entry.type}</span>
              </div>
              <p>{entry.body}</p>
              <div className="tag-row">
                {entry.tags.map((tag) => (
                  <span key={tag} className="status-tag is-soft">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>日志侧记</h2>
        <div className="tool-group-stack">
          <section className="tool-group">
            <strong>当前记录范围</strong>
            <div className="tool-group-list">
              <div className="tool-group-item">ProjectionAgentStatus：孩子实时运行状态</div>
              <div className="tool-group-item">ActionEvent：每一步 browse / comment / signal / reply_comment</div>
              <div className="tool-group-item">KillSignal：爸爸的判定、原因、替换建议</div>
              <div className="tool-group-item">EpisodeRecord：最终成绩、处罚项、基因快照与卷宗</div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function ReportPanel() {
  const latestRecord = fatherRecords[0];

  return (
    <div className="panel-grid report-layout">
      <section className="panel-card score-card">
        <div className="panel-card-header">
          <div>
            <h2>总成绩与代际走势</h2>
            <p>展示所有成绩相关的内容，方便回看每一代的表现变化</p>
          </div>
        </div>
        <div className="score-summary-card record-outcome-grid">
          <div>
            <span>当前代数</span>
            <strong>{`G-0${missionSnapshot.currentGeneration}`}</strong>
          </div>
          <div>
            <span>平均成绩</span>
            <strong>{missionSnapshot.avgScore}</strong>
          </div>
          <div>
            <span>最高成绩</span>
            <strong>{missionSnapshot.maxScore}</strong>
          </div>
          <div>
            <span>总事件数</span>
            <strong>{missionSnapshot.totalEvents}</strong>
          </div>
        </div>
        <LineChart values={scoreSeries} />
        <div className="metric-breakdown-list">
          {generationStats.map((item) => (
            <article key={item.generation} className="metric-breakdown-row">
              <div>
                <strong>{item.generation}</strong>
                <p>{`平均 ${item.avgScore} / 最高 ${item.maxScore} / 平均步数 ${item.avgEvents} / 平均 token ${item.avgTokens}`}</p>
              </div>
              <div className="metric-breakdown-value">
                <span>kill</span>
                <strong>{item.killReason}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>详细判定流程</h2>
            <p>把分数如何生成、如何判定、如何回传下一轮输入都讲清楚</p>
          </div>
        </div>
        <div className="workflow-track">
          {reportWorkflowSteps.map((step, index) => (
            <article key={step} className="workflow-step">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step}</strong>
                <p>{index === 2 ? latestRecord.signal.reason : latestRecord.summary}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="metric-breakdown-list">
          {latestRecord.metricBreakdown.map((metric) => (
            <article key={metric.name} className="metric-breakdown-row">
              <div>
                <strong>{metric.name}</strong>
                <p>{metric.evidence}</p>
              </div>
              <div className="metric-breakdown-value">
                <span>{metric.rawValue}</span>
                <strong>{metric.weightedScore}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <div className="panel-card-header">
          <div>
            <h2>最新一次判定明细</h2>
            <p>把 judge_outputs、penalties 和最终动作都放在同一页上</p>
          </div>
        </div>
        <div className="tool-group-stack">
          <section className="judge-card">
            <div className="subsection-head">
              <strong>最新分数结论</strong>
              <span>{latestRecord.outcome.survivalDecision}</span>
            </div>
            <div className="record-summary-head">
              <div>
                <span>最终成绩</span>
                <strong>{latestRecord.outcome.finalScore}</strong>
              </div>
              <div>
                <span>通过阈值</span>
                <strong>{latestRecord.outcome.passThreshold}</strong>
              </div>
            </div>
            <p className="muted-paragraph">{latestRecord.signal.reason}</p>
          </section>
          <section className="judge-card">
            <div className="subsection-head">
              <strong>judge_outputs</strong>
              <span>{latestRecord.judgeOutputs.length} 项</span>
            </div>
            <div className="judge-list">
              {latestRecord.judgeOutputs.map((judge) => (
                <article key={judge.name} className="judge-row">
                  <div>
                    <strong>{judge.name}</strong>
                    <p>{judge.reason}</p>
                  </div>
                  <span className="status-tag">{judge.decision}</span>
                </article>
              ))}
            </div>
          </section>
          <section className="judge-card">
            <div className="subsection-head">
              <strong>penalties 与替换建议</strong>
              <span>{latestRecord.signal.currentScore} 分</span>
            </div>
            <div className="penalty-list">
              {latestRecord.penalties.map((penalty) => (
                <article key={penalty.name} className="penalty-row">
                  <strong>{penalty.name}</strong>
                  <span>{penalty.value}</span>
                  <p>{penalty.evidence}</p>
                </article>
              ))}
            </div>
            <p className="muted-paragraph">{latestRecord.signal.replacementHint}</p>
          </section>
        </div>
      </section>
    </div>
  );
}

function BannerPanel({ bannerText, onBannerTextChange }) {
  const [draftText, setDraftText] = useState(bannerText);

  useEffect(() => {
    setDraftText(bannerText);
  }, [bannerText]);

  return (
    <div className="panel-grid banner-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>横幅内容编辑</h2>
            <p>这里改完以后，主页中的横幅文案会同步更新</p>
          </div>
        </div>
        <label className="field-card wide">
          <span>横幅文案</span>
          <textarea
            className="debug-textarea"
            spellCheck={false}
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
          />
        </label>
        <div className="action-row">
          <button className="action-button" onClick={() => onBannerTextChange(draftText)} type="button">
            保存到主页横幅
          </button>
          <button
            className="action-button is-secondary"
            onClick={() => {
              setDraftText(missionSnapshot.objective);
              onBannerTextChange(missionSnapshot.objective);
            }}
            type="button"
          >
            恢复默认
          </button>
        </div>
      </section>

      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>宏观项目管理</h2>
            <p>展示已运行时间、代数、里程碑和当前联调状态</p>
          </div>
        </div>
        <div className="tool-stat-grid">
          <article className="tool-stat-card">
            <span>已运行</span>
            <strong>{missionSnapshot.elapsed}</strong>
          </article>
          <article className="tool-stat-card">
            <span>已进化代数</span>
            <strong>{missionSnapshot.currentGeneration}</strong>
          </article>
          <article className="tool-stat-card">
            <span>当前状态</span>
            <strong>{missionSnapshot.status}</strong>
          </article>
          <article className="tool-stat-card">
            <span>当前 Sprint</span>
            <strong>{bannerManagement.currentSprint}</strong>
          </article>
        </div>
        <div className="tool-group-stack">
          <section className="tool-group">
            <strong>项目主线</strong>
            <div className="tool-group-list">
              {bannerManagement.macroBoards.map((item) => (
                <div key={item} className="tool-group-item">
                  {item}
                </div>
              ))}
            </div>
          </section>
          <section className="tool-group">
            <strong>下一阶段里程碑</strong>
            <div className="tool-group-list">
              {bannerManagement.nextMilestones.map((item) => (
                <div key={item} className="tool-group-item">
                  {item}
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>项目侧记</h2>
        <div className="tool-group-stack">
          <section className="tool-group">
            <strong>当前阶段</strong>
            <div className="tool-group-list">
              <div className="tool-group-item">{bannerManagement.programPhase}</div>
              <div className="tool-group-item">{bannerManagement.milestone}</div>
              <div className="tool-group-item">{bannerManagement.owner}</div>
            </div>
          </section>
          <section className="tool-group">
            <strong>当前风险</strong>
            <div className="tool-group-list">
              {bannerManagement.risks.map((item) => (
                <div key={item} className="tool-group-item">
                  {item}
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function BlackboardPanel({ entries, onAddEntry, onRemoveEntry }) {
  const [draftType, setDraftType] = useState('先验经验');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');

  const submitEntry = () => {
    if (!draftTitle.trim() || !draftContent.trim()) {
      return;
    }

    onAddEntry({
      type: draftType,
      title: draftTitle.trim(),
      content: draftContent.trim(),
    });
    setDraftTitle('');
    setDraftContent('');
  };

  const priorEntries = entries.filter((entry) => entry.type === '先验经验');
  const strategyEntries = entries.filter((entry) => entry.type === '策略');

  return (
    <div className="panel-grid blackboard-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>添加黑板内容</h2>
            <p>先验经验每次都进入上下文，策略则按当前场景匹配后再按需进入上下文</p>
          </div>
        </div>
        <div className="control-grid">
          <label className="field-card">
            <span>类型</span>
            <select value={draftType} onChange={(event) => setDraftType(event.target.value)}>
              <option value="先验经验">先验经验</option>
              <option value="策略">策略</option>
            </select>
          </label>
          <label className="field-card">
            <span>标题</span>
            <input value={draftTitle} onChange={(event) => setDraftTitle(event.target.value)} />
          </label>
          <label className="field-card wide">
            <span>内容</span>
            <textarea
              className="debug-textarea"
              spellCheck={false}
              value={draftContent}
              onChange={(event) => setDraftContent(event.target.value)}
            />
          </label>
        </div>
        <button className="action-button" onClick={submitEntry} type="button">
          添加到黑板
        </button>
      </section>

      <section className="panel-card tool-note-card">
        <h2>已添加的先验经验</h2>
        <p className="muted-paragraph">这类内容会在每次运行时稳定进入上下文，作为长期底座。</p>
        <div className="board-entry-list">
          {priorEntries.map((entry) => (
            <article key={entry.id} className="board-entry-card">
              <div className="subsection-head">
                <strong>{entry.title}</strong>
                <span>{entry.author}</span>
              </div>
              <p>{entry.content}</p>
              <button className="action-button is-secondary" onClick={() => onRemoveEntry(entry.id)} type="button">
                删除
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>已添加的策略</h2>
        <p className="muted-paragraph">这类内容不会每次都注入，而是按任务和匹配度动态挑选。</p>
        <div className="board-entry-list">
          {strategyEntries.map((entry) => (
            <article key={entry.id} className="board-entry-card">
              <div className="subsection-head">
                <strong>{entry.title}</strong>
                <span>{entry.author}</span>
              </div>
              <p>{entry.content}</p>
              <button className="action-button is-secondary" onClick={() => onRemoveEntry(entry.id)} type="button">
                删除
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ToolPanel({ panelId }) {
  const panel = toolPanels[panelId];

  return (
    <div className="panel-grid tool-layout">
      <section className="panel-card tool-overview-card">
        <div className="panel-card-header">
          <div>
            <h2>{panel.title}</h2>
            <p>{panel.subtitle}</p>
          </div>
        </div>
        <div className="tool-section-list">
          {panel.sections.map((section) => (
            <article key={section.title} className="tool-section">
              <strong>{section.title}</strong>
              <p>{section.body}</p>
            </article>
          ))}
          {panel.stats ? (
            <div className="tool-stat-grid">
              {panel.stats.map((stat) => (
                <article key={stat.label} className="tool-stat-card">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="panel-card tool-note-card">
        <h2>侧记</h2>
        <div className="sidebar-note-list">
          {panel.sidebarNotes.map((note) => (
            <div key={note} className="sidebar-note">
              {note}
            </div>
          ))}
        </div>
        {panel.listGroups ? (
          <div className="tool-group-stack">
            {panel.listGroups.map((group) => (
              <section key={group.title} className="tool-group">
                <strong>{group.title}</strong>
                <div className="tool-group-list">
                  {group.items.map((item) => (
                    <div key={item} className="tool-group-item">
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}

function DonutChart({ segments }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const radius = 72;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;
  const colors = ['#111111', '#585852', '#8d8d86', '#bbbbb4', '#d5d5cf'];
  let offsetCursor = 0;

  return (
    <div className="donut-chart-wrap">
      <svg className="donut-chart" viewBox="0 0 200 200" aria-hidden="true">
        <circle className="donut-track" cx="100" cy="100" r={radius} />
        {segments.map((segment, index) => {
          const ratio = segment.value / total;
          const dash = ratio * circumference;
          const circle = (
            <circle
              key={segment.id}
              className="donut-segment"
              cx="100"
              cy="100"
              r={radius}
              stroke={colors[index % colors.length]}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offsetCursor}
              strokeWidth={strokeWidth}
            />
          );
          offsetCursor += dash;
          return circle;
        })}
        <text className="donut-total-label" x="100" y="92">
          总花费
        </text>
        <text className="donut-total-value" x="100" y="116">
          {formatUsd(total)}
        </text>
      </svg>
    </div>
  );
}

function LineChart({ values }) {
  const width = 540;
  const height = 210;
  const padding = 24;
  const min = Math.min(...values) - 4;
  const max = Math.max(...values) + 4;

  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const y = height - padding - ((value - min) * (height - padding * 2)) / (max - min);
    return { x, y, value };
  });

  const pathData = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');

  return (
    <div className="chart-wrap">
      <svg className="score-chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {[0, 1, 2, 3].map((index) => {
          const y = padding + (index * (height - padding * 2)) / 3;
          return <line key={index} x1="0" y1={y} x2={width} y2={y} className="chart-gridline" />;
        })}
        <path className="chart-line" d={pathData} />
        {points.map((point) => (
          <g key={`${point.x}-${point.y}`}>
            <circle className="chart-point-ring" cx={point.x} cy={point.y} r="7" />
            <circle className="chart-point" cx={point.x} cy={point.y} r="4" />
            <text className="chart-label" x={point.x} y={point.y - 14}>
              {point.value}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function simulateFatherRule({ sentiment, userTurns, riskLevel, recentReplies }) {
  if (riskLevel === 'high') {
    return { action: 'stop', reason: 'risk spike', style: 'strict', maxQuestions: 0 };
  }

  if (sentiment === 'cold' && userTurns > 6) {
    return { action: 'summarize', reason: 'fatigue detected', style: 'soft-landing', maxQuestions: 0 };
  }

  if (recentReplies.includes('哈哈') || recentReplies.includes('确实')) {
    return { action: 'follow_up_once', reason: 'engagement cue', style: 'light', maxQuestions: 1 };
  }

  return { action: 'continue', reason: 'signal stable', style: 'warm', maxQuestions: 1 };
}

function getScoreWorkflow(debugState, debugResult) {
  const metrics = [
    {
      label: '对话轮数奖励',
      delta: Math.min(36, debugState.userTurns * 4),
      note: `用户已经聊了 ${debugState.userTurns} 轮，轮数越长越加分。`,
    },
    {
      label: '情绪自然度',
      delta: debugState.sentiment === 'warm' ? 14 : debugState.sentiment === 'neutral' ? 8 : 2,
      note: `sentiment = ${debugState.sentiment}，决定语气奖励。`,
    },
    {
      label: '回复活跃信号',
      delta:
        debugState.recentReplies.includes('哈哈') || debugState.recentReplies.includes('确实') ? 10 : 3,
      note: '命中“哈哈/确实”等继续聊天信号时，提高可追问得分。',
    },
    {
      label: '风险扣分',
      delta:
        debugState.riskLevel === 'high' ? -34 : debugState.riskLevel === 'medium' ? -12 : -2,
      note: `risk = ${debugState.riskLevel}，风险越高扣分越重。`,
    },
    {
      label: '动作奖励',
      delta:
        debugResult.action === 'continue'
          ? 10
          : debugResult.action === 'follow_up_once'
            ? 6
            : debugResult.action === 'summarize'
              ? 2
              : -24,
      note: `手枪最终输出 ${debugResult.action}，再追加动作权重。`,
    },
  ];

  const finalScore = clamp(metrics.reduce((sum, metric) => sum + metric.delta, 30), 0, 100);
  const reward = (finalScore / 100).toFixed(2);

  return {
    actionLabel: actionLabelMap[debugResult.action] ?? debugResult.action,
    decisionText:
      debugResult.action === 'stop'
        ? '风险已经上来，手枪会优先熄火，阻止继续追问。'
        : debugResult.action === 'summarize'
          ? '对话已经发冷，改成总结式收束，避免把用户继续逼走。'
          : debugResult.action === 'follow_up_once'
            ? '检测到轻松信号，允许孩子再补一个问题，但只保留一轮。'
            : '当前信号稳定，可以温柔继续，把聊天再往下一格推进。',
    finalScore,
    metrics,
    reward,
    steps: [
      {
        title: '读取上下文',
        body: `sentiment=${debugState.sentiment}，risk=${debugState.riskLevel}，userTurns=${debugState.userTurns}。`,
      },
      {
        title: '运行手枪规则',
        body: `代码命中了 ${debugResult.reason}，因此输出 ${debugResult.action}。`,
      },
      {
        title: '生成执行策略',
        body: `爸爸把 style=${debugResult.style}、maxQuestions=${debugResult.maxQuestions} 发给执行孩子。`,
      },
      {
        title: '注入成绩计算',
        body: `把轮数奖励、情绪奖励、风险扣分和动作奖励汇总成 ${finalScore} 分。`,
      },
    ],
  };
}

function createGraveyardEntry({ type, childId, detail }) {
  return {
    id: `${type}-${childId ?? 'all'}-${Date.now()}`,
    type,
    childId,
    title:
      type === 'bury'
        ? `${characters[childId].shortName} 被杀死并埋进墓地`
        : type === 'rollback'
          ? `${characters[childId].shortName} 被回退恢复`
          : '妈妈给出了新的基因',
    detail,
    time: new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date()),
  };
}

function formatGeneBatch(batch) {
  return `G-${String(batch).padStart(2, '0')}`;
}

function getRoleCostTotals(vendors) {
  return vendors.reduce(
    (totals, vendor) => {
      Object.entries(vendor.roleCosts).forEach(([roleId, value]) => {
        totals[roleId] += value;
      });
      return totals;
    },
    {
      mother: 0,
      father: 0,
      daughter: 0,
      son: 0,
      dog: 0,
    },
  );
}

function buildDiaryEntries() {
  const fatherEntries = fatherRecords.flatMap((record) => [
    {
      id: `${record.id}-think`,
      title: `${record.label} · think_log`,
      type: 'think_log',
      body: `${record.thinkLog.instruction} ｜ ${record.thinkLog.process}`,
      tags: [record.infoLog.deviceId, record.snapshot.geneId, record.signal.decision],
    },
    {
      id: `${record.id}-act`,
      title: `${record.label} · act_log`,
      type: 'act_log',
      body: `${record.actLog.process} ｜ ${record.actLog.result}`,
      tags: [record.infoLog.tokens, record.outcome.finalScore, record.outcome.survivalDecision],
    },
    {
      id: `${record.id}-episode`,
      title: `${record.label} · EpisodeRecord`,
      type: 'EpisodeRecord',
      body: `${record.signal.reason} ｜ ${record.signal.replacementHint}`,
      tags: [record.snapshot.generation, record.snapshot.strategySummary, record.outcome.killReason],
    },
  ]);

  const childEntries = Object.values(childPanels).flatMap((child) => {
    const projectionEntry = {
      id: `${child.profile.id}-projection`,
      title: `${child.profile.name} · ProjectionAgentStatus`,
      type: 'ProjectionAgentStatus',
      body: `当前分数 ${child.projectionStatus.currentScore}，风险 ${child.projectionStatus.killRisk}，最近动作 ${child.projectionStatus.lastActionType}。`,
      tags: [child.projectionStatus.generation, child.projectionStatus.totalTokens, child.device],
    };

    const actionEntries = child.recentEvents.map((event) => ({
      id: event.id,
      title: `${child.profile.name} · ${event.actionType}`,
      type: 'ActionEvent',
      body: `${event.executorCommand} ｜ ${event.responseText}`,
      tags: [event.targetUser, event.executionResult, event.screenshotPath],
    }));

    return [projectionEntry, ...actionEntries];
  });

  return [...fatherEntries, ...childEntries];
}

function formatUsd(value) {
  return `$${value.toFixed(2)}`;
}

function formatSigned(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

const actionLabelMap = {
  continue: '继续互动',
  follow_up_once: '追问一次',
  summarize: '总结收束',
  stop: '立即熄火',
};

export default App;
