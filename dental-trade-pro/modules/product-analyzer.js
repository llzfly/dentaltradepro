// 牙贸通 - 智能产品分析模块
const ProductAnalyzer = {
  init() {
    // 初始化产品分析面板
  },

  renderProductResults(products) {
    const container = document.getElementById('product-results');
    if (!products || products.length === 0) {
      container.innerHTML = '<div class="empty-state">未找到产品，请尝试其他关键词</div>';
      return;
    }

    container.innerHTML = products.map((p, i) => `
      <div class="product-card">
        <div class="product-title">${Utils.escapeHtml(p.title || '未知产品')}</div>
        <div class="product-meta">
          <span>${p.price || '价格未显示'}</span>
          <span>MOQ: ${p.moq || '-'}</span>
          <span>市场匹配: ${p.marketScore || '-'}分</span>
        </div>
        ${p.dentalInsight ? `
          <div class="product-insight">
            ${p.dentalInsight.map(insight => `<div>${insight}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    `).join('');

    // 更新统计
    chrome.storage.local.get(['dental_stats'], (result) => {
      const stats = result.dental_stats || { products: 0, keywords: 0, competitors: 0, reports: 0 };
      stats.products += products.length;
      chrome.storage.local.set({ dental_stats: stats });
    });
  },

  renderSampleResults(keyword = 'dental lab bench') {
    const samples = [
      {
        title: 'CE Certified Dental Lab Bench Stainless Steel Workbench with Dust Collector',
        price: '$280 - $450 / Unit',
        moq: '1 Unit',
        marketScore: 92,
        dentalInsight: [
          '标题结构优秀：品牌词+认证+产品词+材质+功能词',
          '建议增加尺寸规格（如 1200x600x800mm）提高点击转化',
          '欧美市场需求旺盛，建议出价排名前5'
        ]
      },
      {
        title: 'Dental Technician Work Table Dental Laboratory Equipment',
        price: '$200 - $350 / Set',
        moq: '5 Sets',
        marketScore: 78,
        dentalInsight: [
          '标题缺少认证信息（CE/FDA），建议补充',
          'MOQ偏高可能影响中东小诊所采购意愿',
          '建议增加吸尘系统描述，这是技工桌核心卖点'
        ]
      },
      {
        title: 'High Quality Dental Lab Bench with LED Light for Clinic',
        price: '$320 - $500 / Piece',
        moq: '1 Piece',
        marketScore: 85,
        dentalInsight: [
          'LED照明是加分项，建议在标题中强调色温和亮度参数',
          '包含"Clinic"场景词能吸引诊所采购者',
          '价格区间合理，东南亚市场竞争力强'
        ]
      },
      {
        title: 'Portable Dental Handpiece High Speed 4 Hole LED Fiber Optic',
        price: '$45 - $85 / Piece',
        moq: '10 Pieces',
        marketScore: 88,
        dentalInsight: [
          '牙钻机关键词组合完整：类型+速度+接口+光纤',
          '建议添加灭菌方式（Autoclavable）提升专业度',
          '中东和非洲市场需求增长迅速，建议重点投放'
        ]
      }
    ];

    this.renderProductResults(samples);
  }
};
