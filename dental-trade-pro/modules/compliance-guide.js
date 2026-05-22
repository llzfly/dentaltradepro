// 牙贸通 - 合规导航模块
const ComplianceGuide = {
  init() {
    // 初始化合规面板
  },

  getComplianceInfo(market) {
    const info = DentalKnowledge.compliance[market];
    if (!info) return null;
    return info;
  },

  render(info) {
    const container = document.getElementById('compliance-info');
    if (!info) {
      container.innerHTML = '<div class="empty-state">选择目标市场查看合规要求</div>';
      return;
    }

    container.innerHTML = `
      <div class="compliance-card">
        <h4>${info.market} 市场监管</h4>
        <div class="reg-body">监管机构: ${info.regulator}</div>
        <div class="reg-body">医疗器械分类: ${info.class}</div>
      </div>

      <div class="compliance-card">
        <h4>核心合规要求</h4>
        <div class="requirements">
          <ul style="padding-left: 16px; line-height: 1.8;">
            ${info.requirements.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="compliance-card">
        <h4>关税与时间</h4>
        <div class="requirements">
          <p><strong>关税:</strong> ${info.tariff}</p>
          <p><strong>认证周期:</strong> ${info.leadTime}</p>
        </div>
      </div>

      <div class="compliance-card" style="background: var(--primary-light); border-color: var(--primary);">
        <h4 style="color: var(--primary-dark);">牙贸通合规建议</h4>
        <div style="font-size: 11px; line-height: 1.6;">
          <p>针对牙科设备（牙科技工桌、牙钻机等）出口${info.market}市场：</p>
          <ul style="padding-left: 16px; margin-top: 4px;">
            <li>建议优先取得 ISO 13485 质量管理体系认证（全球通用）</li>
            <li>产品标签和说明书需使用${this.getLanguage(info.market)}</li>
            <li>保留完整的技术文档和临床评估报告备查</li>
            ${this.getSpecialNote(info.market)}
          </ul>
        </div>
      </div>
    `;
  },

  getLanguage(market) {
    const langs = {
      us: '英语', eu: '多语种（至少英语）', sa: '阿拉伯语',
      br: '葡萄牙语', jp: '日语', au: '英语'
    };
    return langs[market] || '英语';
  },

  getSpecialNote(market) {
    const notes = {
      us: '<li>注意 FDA 对牙科手机（Handpiece）的特殊要求，属于 Class II 设备</li>',
      eu: '<li>MDR 2017/745 对临床评估要求大幅提升，建议提前准备 CER</li>',
      sa: '<li>持有 CE 或 FDA 认证可大幅缩短 SFDA 注册时间</li>',
      br: '<li>ANVISA 注册周期长（6-18个月），建议提前规划</li>'
    };
    return notes[market] || '';
  }
};
