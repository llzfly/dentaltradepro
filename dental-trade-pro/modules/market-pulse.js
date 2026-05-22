// 牙贸通 - 市场脉搏模块
const MarketPulse = {
  init() {
    // 初始化市场分析
  },

  getMarketData(region) {
    const insights = DentalKnowledge.marketInsights;
    const data = insights[region] || { demand: '未知', growth: 'N/A', seasonality: '未知', competitiveIndex: 0 };

    return {
      ...data,
      regionLabel: this.getRegionLabel(region),
      recommendations: this.getRecommendations(region)
    };
  },

  getRegionLabel(region) {
    const labels = {
      us: '美国市场',
      eu: '欧盟市场',
      sea: '东南亚市场',
      me: '中东市场',
      sa: '沙特市场',
      br: '巴西市场'
    };
    return labels[region] || region;
  },

  getRecommendations(region) {
    const recs = {
      us: [
        '美国是全球最大牙科设备进口市场，年进口额超$30亿',
        '买家高度重视 FDA 认证和产品责任险',
        '建议目标定价：中高端（$200-$500 技工桌）',
        '主要竞争对手：A-dec, DENTALEZ, Midmark'
      ],
      eu: [
        '欧盟 MDR 新规严格，建议优先取得 CE 认证',
        '德国、法国、意大利是最大的牙科设备市场',
        '买家注重环保和可持续材料',
        '关税为0%，价格竞争力强'
      ],
      sea: [
        '东南亚牙科市场年增速超15%，是最具潜力的新兴市场',
        '越南、印尼、泰国诊所快速增长',
        '价格敏感度高，建议提供经济型产品线',
        '本地语言产品页可显著提升转化率'
      ],
      me: [
        '中东高端私立牙科诊所数量快速增长',
        '沙特和阿联酋是核心市场，政府采购占比高',
        '阿拉伯语产品描述是重要加分项',
        '建议突出医院级配置和售后服务'
      ]
    };
    return recs[region] || ['该市场数据收集中...'];
  }
};
