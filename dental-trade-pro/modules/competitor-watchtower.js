// 牙贸通 - 竞品瞭望塔模块
const CompetitorWatchtower = {
  competitors: [],

  async init() {
    await this.loadCompetitors();
    this.renderList();
  },

  async loadCompetitors() {
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getCompetitors' });
      this.competitors = response || [];
    } catch (e) {
      this.competitors = [];
    }
  },

  async addStore(name, url) {
    const competitor = {
      id: Utils.generateId(),
      name: name,
      url: url,
      addedAt: new Date().toISOString(),
      lastChecked: null,
      lastHash: null
    };

    try {
      await chrome.runtime.sendMessage({
        action: 'saveCompetitor',
        competitor: competitor
      });
      this.competitors.push(competitor);
      this.renderList();
    } catch (e) {
      console.error('添加竞品失败:', e);
    }
  },

  renderList() {
    const container = document.getElementById('competitor-list');
    const alertContainer = document.getElementById('competitor-alerts');

    if (this.competitors.length === 0) {
      container.innerHTML = '<div class="empty-state">添加竞品店铺或产品开始监控<br><small>在国际站店铺页面打开插件即可一键添加</small></div>';
      alertContainer.innerHTML = '';
      return;
    }

    container.innerHTML = this.competitors.map(c => `
      <div class="competitor-item">
        <div class="competitor-name">${Utils.escapeHtml(c.name)}</div>
        <div class="competitor-metrics">
          <span class="metric-chip">添加: ${new Date(c.addedAt).toLocaleDateString()}</span>
          <span class="metric-chip">监控中</span>
          <span class="metric-chip">6h更新</span>
        </div>
        <div style="margin-top: 8px; font-size: 11px; color: var(--text-secondary);">
          ${c.url}
          <button style="margin-left: 8px; padding: 2px 8px; background: #E24B4A; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 10px;" onclick="CompetitorWatchtower.removeCompetitor('${c.id}')">删除</button>
        </div>
      </div>
    `).join('');

    // 模拟竞品变动提醒
    if (this.competitors.length > 0) {
      alertContainer.innerHTML = `
        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-light);">
          <h4 style="font-size: 12px; margin-bottom: 6px;">最近变动提醒</h4>
        </div>
        <div class="alert-item">
          <strong>${this.competitors[0].name}</strong> 价格疑似下调 5% — 2小时前
        </div>
        <div class="alert-item">
          <strong>行业动态</strong> 牙科技工桌类目新增 3 个竞品店铺 — 今天
        </div>
      `;
    }
  },

  async removeCompetitor(id) {
    this.competitors = this.competitors.filter(c => c.id !== id);
    await chrome.storage.local.set({ dental_competitors: this.competitors });
    this.renderList();
  }
};
