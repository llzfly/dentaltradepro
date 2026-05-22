// 牙贸通 - 关键词情报系统
const KeywordIntel = {
  currentType: 'hot',

  init() {
    // 初始化关键词面板
  },

  generateSampleKeywords(seed = 'dental') {
    const baseKeywords = DentalKnowledge.dentalKeywords;
    const seedLower = seed.toLowerCase();

    // 基于种子词生成相关关键词
    const related = [];
    for (const kw of baseKeywords) {
      if (kw.includes(seedLower) || seedLower.includes(kw.split(' ')[0])) {
        related.push(kw);
      }
    }

    if (related.length === 0) {
      // 如果没有直接匹配，返回牙科通用热词
      related.push(...baseKeywords.slice(0, 15));
    }

    const keywords = related.slice(0, 20).map(kw => {
      const searchVolume = Math.floor(Math.random() * 9000) + 500;
      const competition = Math.floor(Math.random() * 100);
      const trend = Math.floor(Math.random() * 200) - 100;

      let badgeType = '';
      if (trend > 50) badgeType = 'badge-rising';
      else if (searchVolume > 5000) badgeType = 'badge-hot';
      else if (kw.split(' ').length > 3) badgeType = 'badge-longtail';

      return {
        keyword: kw,
        searchVolume,
        competition,
        trend,
        badgeType,
        language: 'en'
      };
    });

    return keywords;
  },

  renderKeywordResults(keywords, type = 'hot') {
    const container = document.getElementById('keyword-results');
    this.currentType = type;

    if (!keywords || keywords.length === 0) {
      container.innerHTML = '<div class="empty-state">输入种子关键词，AI智能挖掘相关词汇</div>';
      return;
    }

    // 根据类型筛选
    let filtered = keywords;
    if (type === 'hot') filtered = keywords.filter(k => k.searchVolume > 3000);
    else if (type === 'longtail') filtered = keywords.filter(k => k.keyword.split(' ').length > 3);
    else if (type === 'rising') filtered = keywords.filter(k => k.trend > 30);
    else if (type === 'competitor') filtered = keywords; // 竞品词全部显示

    // 按搜索量排序
    filtered.sort((a, b) => b.searchVolume - a.searchVolume);

    container.innerHTML = filtered.map(k => `
      <div class="keyword-item">
        <div class="keyword-text">
          ${k.keyword}
          ${k.badgeType ? `<span class="keyword-badge ${k.badgeType}">${
            k.badgeType === 'badge-hot' ? '热门' : 
            k.badgeType === 'badge-rising' ? '上升' : '长尾'
          }</span>` : ''}
        </div>
        <div class="keyword-stats">
          <span>搜索量: ${Utils.formatNumber(k.searchVolume)}</span>
          <span>竞争度: ${k.competition}%</span>
          <span>趋势: ${k.trend > 0 ? '+' : ''}${k.trend}%</span>
        </div>
      </div>
    `).join('');

    // 更新统计
    this.updateKeywordStats(filtered.length);
  },

  async updateKeywordStats(count) {
    const { dental_stats = {} } = await chrome.storage.local.get(['dental_stats']);
    dental_stats.keywords = (dental_stats.keywords || 0) + count;
    await chrome.storage.local.set({ dental_stats });
  }
};
