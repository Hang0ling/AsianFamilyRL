# UI Contracts

## Purpose

This document locks the current interface at the shell level so future integration with internal modules can happen by replacing adapter outputs, not by rewriting page layout.

Current adapter entry:

- `src/adapters/index.js`

Current mock implementation:

- `src/adapters/mockRuntimeAdapter.js`

Current fixture content:

- `src/data.js`

## Versioning Rule

Treat this UI as `shell-v1`.

What is stable in `shell-v1`:

- Main page region layout
- Main page actor relationships and animation semantics
- Left sidebar width and navigation role
- Detail drawer header structure
- Mother / Father / Child / Tool panel ownership boundaries
- Top-level UI states and panel ids

What can still change inside `shell-v1`:

- Copywriting
- Field count inside cards
- Log content shape details
- Score formulas
- Debug widgets
- Internal module source and adapter mapping

## Stable Regions

### Main Page

Stable slots:

- Top-left plaque area
- Status line below plaque
- Center triangle scene
- Mother at top
- Children cluster at lower-left side of triangle
- Father at lower-right side of triangle
- Banner in triangle center
- Bottom tool row with 7 items in one line

Stable semantics:

- Only the active actor should breathe-float
- Arrows animate only when information is transmitting
- Father phase can gray out a child
- Mother phase can restore the child with a new gene

### Detail Mode

Stable slots:

- `60px` left sidebar
- Right detail drawer
- Drawer header with `eyebrow / title / summary`

Stable panel ownership:

- `mother`: strategy, genes, multi-agent context
- `father`: logs, score, rule editing
- `daughter | son | dog`: profile, files, phone projection, live thought
- `playbook | diary | report | coins | rules | banner | blackboard | shovel`: tool surfaces

## Stable Panel IDs

These ids should remain stable because routing and future adapters depend on them.

### Characters

- `mother`
- `father`
- `daughter`
- `son`
- `dog`

### Tools

- `playbook`
- `diary`
- `report`
- `coins`
- `rules`
- `banner`
- `blackboard`
- `shovel`

## UI State Contract

These are the shell-level states the UI understands. Internal modules should map their real events into these states instead of changing the UI flow directly.

### Main Runtime State

```js
{
  selectedPanel: string | null,
  activeActorId: 'mother' | 'father' | 'daughter' | 'son' | 'dog',
  deadChildIds: string[],
  geneBatch: number,
  liveTick: number
}
```

### Derived View State

```js
{
  activeStatus: {
    actorId: string,
    text: string
  },
  displayStatus: {
    actorId: string,
    text: string
  },
  childTransmission: boolean,
  homeTools: ToolItem[]
}
```

## Adapter Contract

The UI should read integration data through the runtime adapter.

Current contract exposed by `src/adapters/index.js`:

- `getInitialPanel(search?)`
- `getSelectedAgent(selectedAgentId)`
- `getSelectedRecord(selectedRecordId)`
- `getDisplayStatus(activeStatus, deadChildren)`
- `getHomeTools()`
- `getHomeViewModel({ statusIndex, deadChildIds })`
- `getPanelMeta(selectedPanel)`

Current static catalogs exposed by the adapter:

- `characters`
- `childIds`
- `childPanels`
- `tools`
- `sidebarUtilities`
- `toolPanels`
- `statuses`
- `homeAssets`
- `motherSections`
- `motherMessages`
- `aiAgents`
- `fatherRecords`
- `scoreSeries`
- `scoreHistory`

## Integration Boundary

When internal modules are ready, replace the mock implementation behind `src/adapters/index.js`.

Recommended migration order:

1. Keep `App.jsx` and layout components unchanged.
2. Add a real adapter next to `mockRuntimeAdapter.js`.
3. Map internal events to shell states.
4. Map internal payloads to the existing panel data shape.
5. Switch `src/adapters/index.js` from mock export to real export.

## Per-Panel Data Contract

### Mother

```js
{
  selectedAgent: {
    id: string,
    name: string,
    asset: string,
    model: string,
    context: string,
    config: string
  },
  motherSections: Array<{
    id: string,
    title: string,
    icon: string,
    body: string
  }>,
  motherMessages: Array<{
    id: string,
    agentId: string,
    side: 'left' | 'right',
    title: string,
    text: string
  }>
}
```

### Father

```js
{
  selectedRecord: {
    id: string,
    label: string,
    summary: string,
    thinkLog: object,
    actLog: object,
    infoLog: object
  },
  fatherRuleCode: string,
  scoreSeries: number[],
  scoreHistory: Array<{
    period: string,
    score: number,
    note: string
  }>
}
```

### Child

```js
{
  childId: string,
  profile: {
    name: string,
    asset: string,
    subtitle: string,
    intro: string
  },
  model: string,
  device: string,
  systemFiles: Array<{
    name: string,
    summary: string,
    content: string
  }>,
  liveFeed: string[],
  thoughtStream: string[],
  isDead: boolean
}
```

### Tool Surface

```js
{
  panelId: string,
  title: string,
  subtitle: string,
  icon: string,
  sections: Array<{
    title: string,
    body: string
  }>,
  sidebarNotes: string[]
}
```

## Non-Negotiable UI Rules

- Main page must stay readable on desktop before worrying about dense real data.
- Never couple layout to raw backend payloads directly.
- Keep routing keyed by stable panel ids.
- Keep empty states explicit.
- Preserve the white minimal visual language unless the product direction changes.

## Safe Change Checklist

Safe to change:

- Section bodies
- Metric formulas
- Log detail fields
- File preview content
- Agent roster
- Real-time polling or event push mechanics

Pause before changing:

- Triangle scene geometry
- Sidebar width
- Panel ids
- Main page actor semantics
- Detail panel ownership boundaries
- Adapter contract names

## Next Integration Tasks

- Add `realRuntimeAdapter.js`
- Add a runtime mode switch in `src/adapters/index.js`
- Move kill/revive events to module-driven state instead of demo timers
- Replace mock logs and score data with real module outputs
- Add loading, empty, and degraded-data states per panel
