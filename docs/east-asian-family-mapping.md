# East Asian Family Mapping

## Purpose

This document translates the concepts found in `RL_Hive/` and `project/` into the current East Asian Family UI and adapter shell.

Rule:

- We keep the **东亚家庭** narrative in the product surface.
- We do **not** surface `Monster / HIVE / Shrimp` as user-facing concepts.
- We may still consume their data contracts internally through adapters.

## High-Level Mapping

| Source Concept | Current Product Concept | Where It Belongs |
|---|---|---|
| Monster | 聪慧的妈妈 | 母亲详情、基因卡片、多 agent 议会 |
| HIVE | 理性的爸爸 | 父亲详情、手枪规则、成绩与判杀 |
| Shrimp / agent | 听话的孩子 | 主界面孩子节点、孩子详情、设备投影 |
| Center | 消息路由中枢 / 家庭内部传话层 | 不必强行上屏，可作为隐藏基础设施 |
| GeneBundle | 妈妈产出的基因 | 妈妈详情、本次产出基因、孩子 profile |
| ActionEvent / log | 孩子一次操作记录 | 孩子详情、爸爸日记、实时思考 |
| KillSignal | 爸爸的判定信号 | 主界面打叉灰掉、手枪详情、爸爸日志 |
| EpisodeRecord | 爸爸给妈妈的卷宗 | 爸爸详情、日记、孩子死亡后记录 |
| Capsule | 经验提炼 / 宝典沉淀 | 宝典、妈妈策略参考、后续基因优化 |
| ProjectionAgentStatus | 孩子运行投影 | 主界面灰字、孩子详情、实时看板 |
| ProjectionGenerationStats | 成绩代际统计 | 成绩单、黑板、趋势图 |
| RLConfig / Rules | 爸爸判断规则 | 手枪详情、规则编辑、成绩工作流 |
| MissionSpec | 横幅目标 / 当前任务 | 主界面横幅、黑板 |

## Source Folder Value

## `RL_Hive/`

What is most useful from `RL_Hive`:

- 完整的数据契约
- 后端 API 设计
- 评分、判杀、卷宗、胶囊的职责边界
- UI read model（projection）思路
- 前端页面应该消费哪些聚合后的状态

Best references:

- [RL_Hive/docs/02_MESSAGE_CONTRACTS.md](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/docs/02_MESSAGE_CONTRACTS.md)
- [RL_Hive/docs/11_FRONTEND_SPEC.md](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/docs/11_FRONTEND_SPEC.md)
- [RL_Hive/docs/12_INTEGRATION.md](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/docs/12_INTEGRATION.md)
- [RL_Hive/docs/15_MONSTER_INTERFACE_SPEC.md](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/docs/15_MONSTER_INTERFACE_SPEC.md)
- [RL_Hive/docs/17_OPENCLAW_SHRIMP_PROTOCOL.md](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/docs/17_OPENCLAW_SHRIMP_PROTOCOL.md)
- [RL_Hive/apps/hive-core/contracts/action_event.py](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/apps/hive-core/contracts/action_event.py)
- [RL_Hive/apps/hive-core/contracts/episode_record.py](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/apps/hive-core/contracts/episode_record.py)
- [RL_Hive/apps/hive-core/contracts/gene_bundle.py](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/apps/hive-core/contracts/gene_bundle.py)
- [RL_Hive/apps/hive-core/contracts/kill_signal.py](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/apps/hive-core/contracts/kill_signal.py)
- [RL_Hive/apps/hive-core/contracts/projection.py](/Users/guoyaning/Desktop/AsianFamilyRL/RL_Hive/apps/hive-core/contracts/projection.py)

## `project/`

What is most useful from `project`:

- Open-AutoGLM 执行层
- OpenClaw 到执行器的接入方式
- 手机自动化侧的命令/结果/截图产物

Best references:

- [project/Open-AutoGLM/README.md](/Users/guoyaning/Desktop/AsianFamilyRL/project/Open-AutoGLM/README.md)
- [project/open-autoglm-integrations/openclaw/README_CN.md](/Users/guoyaning/Desktop/AsianFamilyRL/project/open-autoglm-integrations/openclaw/README_CN.md)
- [project/open-autoglm-integrations/openclaw/openclawExecutor.js](/Users/guoyaning/Desktop/AsianFamilyRL/project/open-autoglm-integrations/openclaw/openclawExecutor.js)
- [project/Open-AutoGLM/frontend/index.html](/Users/guoyaning/Desktop/AsianFamilyRL/project/Open-AutoGLM/frontend/index.html)

## Family Narrative Translation

### Mother Layer

Internal meaning:

- 接收卷宗与经验总结
- 组织多 agent 议会
- 生成下一批基因

User-facing copy should stay like:

- 聪慧的妈妈详情
- 本次产出基因
- 妈妈正在思考 / 妈妈给了新的基因

Do not surface:

- Monster
- 进化引擎
- council internals as backend jargon

Translate them into:

- 多 agent 商讨
- 妈妈策略合成
- 基因重配

### Father Layer

Internal meaning:

- ingest logs
- metrics
- judge outputs
- kill gate
- record generation

User-facing copy should stay like:

- 理性的爸爸详情
- 判断规则代码
- 成绩单
- 日记 / 卷宗 / 判定记录

Do not surface:

- HIVE
- harsh evaluator
- killgate as raw term

Translate them into:

- 爸爸的判断链路
- 爸爸的判定结果
- 爸爸决定是否继续 / 是否打叉

### Child Layer

Internal meaning:

- OpenClaw planning
- AutoGLM execution
- phone automation
- action event reporting

User-facing copy should stay like:

- 听话的女儿 / 儿子 / 狗
- 设备投影
- 实时思考过程
- 系统文件

Do not surface:

- Shrimp
- executor contract

Translate them into:

- 孩子的一次操作
- 孩子的执行记录
- 孩子的手机投影

## Data Shape Mapping

## 1. GeneBundle -> 妈妈详情 / 孩子详情

Source:

- `gene_id`
- `generation`
- `mutation_reason`
- `brain_core`
- `strategy_units`
- `identity_spec`
- `prompt_compiled`
- `safety_constraints`

Recommended UI mapping:

```js
{
  geneId: gene.gene_id,
  geneBatch: gene.generation,
  mutationReason: gene.mutation_reason,
  brainSummary: gene.identity_spec.persona_summary,
  nickname: gene.identity_spec.nickname,
  strategyUnits: gene.strategy_units,
  compiledPrompt: gene.prompt_compiled,
  safetyConstraints: gene.safety_constraints
}
```

Suggested East Asian Family labels:

- `gene_id` -> 基因编号
- `generation` -> 第几代基因
- `mutation_reason` -> 妈妈这次为什么这样调整
- `strategy_units` -> 本次策略单元
- `prompt_compiled` -> 给孩子的系统指令
- `safety_constraints` -> 爸爸要求孩子必须遵守的边界

## 2. ActionEvent -> 孩子详情 / 爸爸日记

Source:

- `openclaw_think`
- `executor_command`
- `executor_result`
- `user_feedback`
- `token_usage`
- `latency_ms`

Recommended UI mapping:

```js
{
  thinkLog: {
    instruction: event.openclaw_think.instruction,
    reasoning: event.openclaw_think.reasoning,
    outputCommand: event.openclaw_think.output_command
  },
  actLog: {
    actionType: event.executor_result.action_type,
    result: event.executor_result.execution_result,
    responseText: event.executor_result.response_text,
    screenshotPath: event.executor_result.screenshot_path
  },
  infoLog: {
    childId: event.agent_id,
    deviceId: event.device_id,
    tokenUsage: event.token_usage,
    elapsedMs: event.latency_ms,
    feedback: event.user_feedback
  }
}
```

Suggested East Asian Family labels:

- `openclaw_think` -> 孩子的思考过程
- `executor_command` -> 孩子准备执行的内容
- `executor_result` -> 孩子实际执行结果
- `user_feedback` -> 用户反馈
- `latency_ms` -> 本次耗时

## 3. KillSignal -> 主页状态 / 手枪详情

Source:

- `decision`
- `reason`
- `current_score`
- `warnings`
- `replacement_gene_hint`

Recommended UI mapping:

```js
{
  decision: signal.decision,
  reason: signal.reason,
  currentScore: signal.current_score,
  warnings: signal.warnings,
  replacementHint: signal.replacement_gene_hint
}
```

Suggested East Asian Family labels:

- `continue` -> 爸爸允许继续
- `soft_kill` -> 爸爸让孩子停下，等待换基因
- `hard_kill` -> 爸爸强制停机
- `end_mission` -> 爸爸判定任务结束

Main page behavior:

- `soft_kill` / `hard_kill` -> 孩子打“错”并灰掉
- 下一次妈妈给新基因 -> 恢复彩色

## 4. EpisodeRecord -> 爸爸详情 / 宝典 / 妈妈复盘

Source:

- `agent_snapshot`
- `metric_breakdown`
- `judge_outputs`
- `penalties`
- `final_score`
- `kill_reason`
- `survival_decision`

Recommended UI mapping:

```js
{
  agent: record.agent_snapshot,
  metrics: record.metric_breakdown,
  judges: record.judge_outputs,
  penalties: record.penalties,
  finalScore: record.final_score,
  killReason: record.kill_reason,
  decision: record.survival_decision
}
```

Suggested East Asian Family labels:

- `EpisodeRecord` -> 卷宗 / 爸爸留下的记录
- `metric_breakdown` -> 各项成绩拆解
- `judge_outputs` -> 爸爸的细项判断
- `penalties` -> 扣分项
- `kill_reason` -> 被打叉原因

## 5. ProjectionAgentStatus -> 主界面 / 孩子实时状态

Source:

- `status`
- `current_score`
- `event_count`
- `total_tokens`
- `elapsed_sec`
- `warnings`
- `last_action_type`
- `kill_risk`

Recommended UI mapping:

```js
{
  childId: projection.agent_id,
  deviceId: projection.device_id,
  status: projection.status,
  score: projection.current_score,
  eventCount: projection.event_count,
  tokenUsage: projection.total_tokens,
  elapsedSec: projection.elapsed_sec,
  warnings: projection.warnings,
  lastActionType: projection.last_action_type,
  killRisk: projection.kill_risk
}
```

Suggested East Asian Family labels:

- `status` -> 孩子运行状态
- `current_score` -> 当前成绩
- `event_count` -> 已执行步数
- `kill_risk` -> 爸爸警惕程度

## UI Areas That Can Directly Reuse RL_Hive Ideas

### Main Page

Can reuse:

- alive/dead state
- signal-driven gray-out
- score / warning projection
- event-driven status line

Should not copy literally:

- Overview / Graveyard / Trends as separate full pages

Instead map them into:

- 主界面状态
- 爸爸详情
- 黑板
- 成绩单
- 铁锹

### Father Detail

Can directly reuse:

- `records`
- `judge-logs`
- `rules/{mission_id}`
- generation score trends

Best mapping:

- 日记 = records
- 手枪 = rules + kill gate + judge logs
- 成绩单 = overview + generations + per-record score

### Child Detail

Can directly reuse:

- `ActionEvent`
- device_id
- screenshot_path
- user_feedback
- tokens / latency

Best mapping:

- 手机投影 = latest executor result + screenshot
- 系统文件 = gene prompt + strategy units + safety constraints
- 实时思考 = openclaw_think + latest events

### Mother Detail

Can directly reuse:

- `GeneBundle`
- `Record`
- `Capsule`

Best mapping:

- 基因卡 = current gene bundle
- 多 agent 议会 = 妈妈内部策略讨论层
- 经验沉淀 = capsule positive / negative patterns

## Fields We Should Prefer When Building `realRuntimeAdapter`

Priority order:

1. `ProjectionAgentStatus`
2. `EpisodeRecord`
3. `KillSignal`
4. `GeneBundle`
5. `ActionEvent`
6. `ProjectionGenerationStats`

Reason:

- 这些对象最接近 UI 所需的 read model
- 可以减少前端自己拼状态
- 更容易保留后端边界

## Suggested Adapter Translation Layer

Recommended internal adapter modules:

- `mapMissionToBanner()`
- `mapProjectionToHomeStatus()`
- `mapGeneBundleToMotherPanel()`
- `mapActionEventToChildPanel()`
- `mapEpisodeRecordToFatherPanel()`
- `mapKillSignalToDeathState()`
- `mapCapsuleToPlaybookNotes()`

## Important Constraints

- 不要把 `Monster/HIVE/Shrimp` 直接显示在 UI 文案里。
- 这些词只允许存在于 adapter、开发文档、接口映射层。
- 页面上统一使用：
  - 妈妈
  - 爸爸
  - 孩子
  - 基因
  - 判定
  - 卷宗
  - 宝典
  - 成绩单

## Recommended Next Step

When integration starts, build:

1. `src/adapters/realRuntimeAdapter.js`
2. `src/adapters/mappers/` directory
3. one mapper per backend contract

Suggested first batch:

- `mappers/geneBundle.js`
- `mappers/actionEvent.js`
- `mappers/episodeRecord.js`
- `mappers/killSignal.js`
- `mappers/projectionStatus.js`
