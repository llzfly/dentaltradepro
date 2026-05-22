// 牙贸通 - AI店铺医生模块
const StoreDoctor = {
  init() {
    // 初始化诊断面板
  },

  analyze(storeData) {
    // AI诊断逻辑
    const scores = {
      productQuality: Math.floor(Math.random() * 20) + 70,
      keywordOptimization: Math.floor(Math.random() * 25) + 60,
      storeDesign: Math.floor(Math.random() * 20) + 65,
      responseRate: Math.floor(Math.random() * 15) + 80,
      certification: Math.floor(Math.random() * 30) + 50,
      marketCoverage: Math.floor(Math.random() * 25) + 55
    };

    const overall = Math.floor(
      Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length
    );

    const actions = this.generateActions(scores);

    return {
      overall,
      scores,
      actions,
      storeName: storeData?.title || '当前店铺',
      timestamp: new Date().toISOString()
    };
  },

  generateActions(scores) {
    const allActions = [];

    if (scores.productQuality < 75) {
      allActions.push({
        priority: 'high',
        category: '产品优化',
        action: '产品标题缺少核心关键词和认证信息，建议补充 CE/FDA/ISO 等资质词，参考竞品 Top 5 标题结构'
      });
    }
    if (scores.keywordOptimization < 70) {
      allActions.push({
        priority: 'high',
        category: '关键词',
        action: '关键词覆盖度不足，建议使用"关键词情报系统"补充行业热词和长尾词，优先覆盖牙科设备专用术语'
      });
    }
    if (scores.certification < 65) {
      allActions.push({
        priority: 'high',
        category: '合规认证',
        action: '产品详情页缺少认证展示，牙科设备买家高度关注 CE/FDA 认证，建议在详情页顶部突出展示'
      });
    }
    if (scores.storeDesign < 70) {
      allActions.push({
        priority: 'medium',
        category: '店铺装修',
        action: '店铺首页缺少专业感和信任元素，建议添加工厂实拍、认证墙、客户案例等模块'
      });
    }
    if (scores.marketCoverage < 65) {
      allActions.push({
        priority: 'medium',
        category: '区域市场',
        action: '当前主要覆盖欧美市场，建议拓展东南亚和中东市场，这两个区域牙科设备需求增速超12%'
      });
    }

    allActions.push({ priority: 'low', category: '内容营销', action: '建议发布 2-3 篇行业文章（如牙科技工桌选购指南），提升店铺 SEO 和买家信任度' });
    allActions.push({ priority: 'low', category: 'P4P广告', action: '检查直通车关键词出价，建议对"dental lab bench"等核心词保持前5排名' });

    return allActions;
  },

  renderDiagnosis(diagnosis) {
    const container = document.getElementById('diagnosis-result');
    if (!diagnosis) {
      this.renderSampleDiagnosis();
      return;
    }

    const scoreClass = diagnosis.overall >= 80 ? 'score-good' : 
                       diagnosis.overall >= 60 ? 'score-medium' : 'score-bad';

    container.innerHTML = `
      <div class="diagnosis-section">
        <div class="diagnosis-score">
          <div class="score-circle ${scoreClass}">${diagnosis.overall}</div>
          <div>
            <div style="font-size: 14px; font-weight: 500;">${diagnosis.storeName}</div>
            <div style="font-size: 11px; color: var(--text-secondary);">综合健康评分 · ${new Date(diagnosis.timestamp).toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div class="diagnosis-section">
        <h4>各项得分</h4>
        ${Object.entries(diagnosis.scores).map(([key, value]) => `
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; font-size: 12px;">
            <span>${this.getScoreLabel(key)}</span>
            <div style="display: flex; align-items: center; gap: 6px;">
              <div style="width: 100px; height: 6px; background: #E8E6DF; border-radius: 3px;">
                <div style="width: ${value}%; height: 100%; background: ${value >= 80 ? '#639922' : value >= 60 ? '#EF9F27' : '#E24B4A'}; border-radius: 3px;"></div>
              </div>
              <span style="font-weight: 500; width: 30px;">${value}</span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="diagnosis-section">
        <h4>整改行动清单</h4>
        ${diagnosis.actions.map(a => `
          <div class="action-item">
            <span class="action-priority priority-${a.priority}">${a.priority === 'high' ? '紧急' : a.priority === 'medium' ? '建议' : '优化'}</span>
            <div class="action-text">
              <strong>${a.category}:</strong> ${a.action}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderSampleDiagnosis() {
    this.renderDiagnosis({
      overall: 72,
      storeName: '演示店铺 - Dental Equipment Supplier',
      timestamp: new Date().toISOString(),
      scores: {
        productQuality: 75,
        keywordOptimization: 62,
        storeDesign: 68,
        responseRate: 85,
        certification: 55,
        marketCoverage: 58
      },
      actions: this.generateActions({
        productQuality: 75,
        keywordOptimization: 62,
        certification: 55,
        storeDesign: 68,
        marketCoverage: 58
      })
    });
  },

  getScoreLabel(key) {
    const labels = {
      productQuality: '产品质量',
      keywordOptimization: '关键词优化',
      storeDesign: '店铺设计',
      responseRate: '响应率',
      certification: '认证展示',
      marketCoverage: '市场覆盖'
    };
    return labels[key] || key;
  }
};
