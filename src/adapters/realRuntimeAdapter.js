import mockRuntimeAdapter from './mockRuntimeAdapter.js';

/**
 * Real runtime adapter scaffold.
 *
 * Keep the same outward interface as `mockRuntimeAdapter`,
 * but replace the data sources with real module outputs from:
 * - RL_Hive
 * - project/Open-AutoGLM
 * - project/open-autoglm-integrations/openclaw
 *
 * Important:
 * - UI 文案仍然保持“东亚家庭”概念
 * - 这里允许做内部术语翻译
 * - 不要把 Monster / HIVE / Shrimp 直接透给 UI
 *
 * See:
 * - docs/ui-contracts.md
 * - docs/east-asian-family-mapping.md
 */

const realRuntimeAdapter = {
  ...mockRuntimeAdapter,
  name: 'real-runtime-adapter-scaffold',

  /**
   * TODO:
   * Read mission state from RL_Hive mission/projection endpoints
   * and return the shell view model required by the homepage.
   */
  getHomeViewModel(input) {
    return mockRuntimeAdapter.getHomeViewModel(input);
  },

  /**
   * TODO:
   * Replace with live selected-agent hydration from real mother-side state.
   */
  getSelectedAgent(selectedAgentId) {
    return mockRuntimeAdapter.getSelectedAgent(selectedAgentId);
  },

  /**
   * TODO:
   * Replace with RL_Hive record fetch / cache / mapping.
   */
  getSelectedRecord(selectedRecordId) {
    return mockRuntimeAdapter.getSelectedRecord(selectedRecordId);
  },

  /**
   * TODO:
   * Hydrate panel meta from mission / runtime context when needed.
   */
  getPanelMeta(selectedPanel) {
    return mockRuntimeAdapter.getPanelMeta(selectedPanel);
  },
};

export default realRuntimeAdapter;
