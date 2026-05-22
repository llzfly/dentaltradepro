// 牙贸通 DentalTrade Pro - Popup Controller
// 主控制器，协调所有模块

class DentalTradePro {
  constructor() {
    this.currentTab = 'dashboard';
    this.modules = {};
    this.init();
  }

  async init() {
    this.bindNavigation();
    this.bindQuickActions();
    this.bindModuleEvents();
    await this.detectCurrentPage();
    await this.loadDashboardStats();
    this.updateStatus(true, '就绪');
  }

  bindNavigation() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });
  }

  switchTab(tabId) {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    const tabBtn = document.querySelector('[data-tab="' + tabId + '"]');
    const content = document.getElementById(tabId);

    if (tabBtn) tabBtn.classList.add('active');
    if (content) content.classList.add('active');

    this.currentTab = tabId;
    this.onTabActivated(tabId);
  }

  onTabActivated(tabId) {
    switch(tabId) {
      case 'product':
        this.initProductAnalyzer();
        break;
      case 'keyword':
        this.initKeywordIntel();
        break;
      case 'competitor':
        this.initCompetitorWatchtower();
        break;
      case 'doctor':
        this.initStoreDoctor();
        break;
      case 'content':
        this.initContentEngine();
        break;
      case 'compliance':
        this.initComplianceGuide();
        break;
    }
  }

  async detectCurrentPage() {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs || tabs.length === 0) return;
      const tab = tabs[0];
      const pageInfo = document.getElementById('page-detection');
      const url = tab.url || '';

      let pageType = '未知页面';
      let pageHint = '';

      if (url.indexOf('alibaba.com/product-detail') !== -1) {
        pageType = '产品详情页';
        pageHint = '可进行产品360分析';
      } else if (url.indexOf('alibaba.com/trade/search') !== -1) {
        pageType = '搜索结果页';
        pageHint = '可批量采集产品数据';
      } else if (url.indexOf('alibaba.com/company') !== -1) {
        pageType = '店铺页面';
        pageHint = '可进行店铺诊断';
      } else if (url.indexOf('offer.alibaba.com') !== -1) {
        pageType = '卖家后台';
        pageHint = '可查看运营数据';
      }

      if (pageInfo) {
        pageInfo.innerHTML =
          '<div class="page-badge">' + pageType + '</div>' +
          '<p class="page-hint">' + pageHint + '</p>';
      }
    } catch (e) {
      console.error('Page detection error:', e);
    }
  }

  async loadDashboardStats() {
    try {
      const result = await chrome.storage.local.get(['dental_stats']);
      const data = result.dental_stats || { products: 0, keywords: 0, competitors: 0, reports: 0 };

      const elProducts = document.getElementById('stat-products');
      const elKeywords = document.getElementById('stat-keywords');
      const elCompetitors = document.getElementById('stat-competitors');
      const elReports = document.getElementById('stat-reports');

      if (elProducts) elProducts.textContent = data.products || '0';
      if (elKeywords) elKeywords.textContent = data.keywords || '0';
      if (elCompetitors) elCompetitors.textContent = data.competitors || '0';
      if (elReports) elReports.textContent = data.reports || '0';
    } catch (e) {
      console.error('Load stats error:', e);
    }
  }

  bindQuickActions() {
    document.querySelectorAll('.action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        this.executeQuickAction(action);
      });
    });
  }

  async executeQuickAction(action) {
    switch(action) {
      case 'scan-products':
        this.switchTab('product');
        await this.scanCurrentPageProducts();
        break;
      case 'analyze-store':
        this.switchTab('doctor');
        await this.runDiagnosis();
        break;
      case 'generate-report':
        await this.generateReport();
        break;
      case 'export-data':
        await this.exportData();
        break;
    }
  }

  async scanCurrentPageProducts() {
    this.updateStatus(false, '扫描中...');
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs || tabs.length === 0) return;
      const tab = tabs[0];
      const results = await chrome.tabs.sendMessage(tab.id, { action: 'scanProducts' });
      if (results) {
        if (typeof ProductAnalyzer !== 'undefined') {
          ProductAnalyzer.renderProductResults(results);
        }
        await this.incrementStat('products', results.length || 0);
      }
      this.updateStatus(true, '扫描完成');
    } catch (e) {
      this.showToast('请在国际站页面使用此功能', 'warning');
      this.updateStatus(true, '就绪');
    }
  }

  async runDiagnosis() {
    this.updateStatus(false, '诊断中...');
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs || tabs.length === 0) return;
      const tab = tabs[0];
      const data = await chrome.tabs.sendMessage(tab.id, { action: 'collectStoreData' });
      let diagnosis = null;
      if (typeof StoreDoctor !== 'undefined') {
        diagnosis = StoreDoctor.analyze(data);
        StoreDoctor.renderDiagnosis(diagnosis);
      }
      this.updateStatus(true, '诊断完成');
    } catch (e) {
      if (typeof StoreDoctor !== 'undefined') {
        StoreDoctor.renderSampleDiagnosis();
      }
      this.updateStatus(true, '就绪');
    }
  }

  async generateReport() {
    this.updateStatus(false, '生成报告中...');
    try {
      if (typeof ExportCenter !== 'undefined') {
        await ExportCenter.generateWeeklyReport();
      }
      await this.incrementStat('reports', 1);
      this.showToast('周报已生成并下载', 'success');
      this.updateStatus(true, '就绪');
    } catch (e) {
      this.updateStatus(true, '就绪');
    }
  }

  async exportData() {
    try {
      if (typeof ExportCenter !== 'undefined') {
        await ExportCenter.exportAll();
      }
    } catch (e) {
      console.error('Export error:', e);
    }
  }

  bindModuleEvents() {
    var self = this;

    // 产品搜索
    var productSearchBtn = document.getElementById('product-search-btn');
    if (productSearchBtn) {
      productSearchBtn.addEventListener('click', function() {
        self.onProductSearch();
      });
    }

    // 关键词搜索
    var keywordSearchBtn = document.getElementById('keyword-search-btn');
    if (keywordSearchBtn) {
      keywordSearchBtn.addEventListener('click', function() {
        self.onKeywordSearch();
      });
    }

    // 关键词子标签
    document.querySelectorAll('.kw-tab').forEach(function(tab) {
      tab.addEventListener('click', function(e) {
        document.querySelectorAll('.kw-tab').forEach(function(t) {
          t.classList.remove('active');
        });
        e.target.classList.add('active');
        self.onKeywordSearch(e.target.dataset.kw);
      });
    });

    // 竞品添加
    var addCompetitorBtn = document.getElementById('add-competitor-btn');
    if (addCompetitorBtn) {
      addCompetitorBtn.addEventListener('click', function() {
        self.addCompetitor();
      });
    }

    // 店铺诊断
    var diagnosisBtn = document.getElementById('run-diagnosis-btn');
    if (diagnosisBtn) {
      diagnosisBtn.addEventListener('click', function() {
        self.runDiagnosis();
      });
    }

    // AI内容生成
    var generateContentBtn = document.getElementById('generate-content-btn');
    if (generateContentBtn) {
      generateContentBtn.addEventListener('click', function() {
        self.generateContent();
      });
    }

    // 合规市场选择
    var complianceMarket = document.getElementById('compliance-market');
    if (complianceMarket) {
      complianceMarket.addEventListener('change', function(e) {
        self.loadCompliance(e.target.value);
      });
    }
  }

  initProductAnalyzer() {
    if (typeof ProductAnalyzer !== 'undefined') {
      ProductAnalyzer.init();
    }
  }

  async onProductSearch() {
    var keyword = '';
    var region = 'all';
    var keywordEl = document.getElementById('product-search');
    var regionEl = document.getElementById('product-region-filter');
    if (keywordEl) keyword = keywordEl.value.trim();
    if (regionEl) region = regionEl.value;
    if (!keyword) return;

    this.updateStatus(false, '搜索分析中...');
    try {
      var results = [];
      if (typeof ProductAnalyzer !== 'undefined') {
        results = ProductAnalyzer.renderSampleResults(keyword);
      }
      this.updateStatus(true, '分析完成');
    } catch (e) {
      this.updateStatus(true, '就绪');
    }
  }

  initKeywordIntel() {
    if (typeof KeywordIntel !== 'undefined') {
      KeywordIntel.init();
    }
  }

  onKeywordSearch(type) {
    if (!type) type = 'hot';
    var keyword = '';
    var inputEl = document.getElementById('keyword-input');
    if (inputEl) keyword = inputEl.value.trim();
    if (!keyword) {
      if (typeof KeywordIntel !== 'undefined') {
        KeywordIntel.renderKeywordResults(KeywordIntel.generateSampleKeywords(), type);
      }
      return;
    }
    if (typeof KeywordIntel !== 'undefined') {
      KeywordIntel.renderKeywordResults(KeywordIntel.generateSampleKeywords(keyword), type);
    }
  }

  initCompetitorWatchtower() {
    if (typeof CompetitorWatchtower !== 'undefined') {
      CompetitorWatchtower.init();
    }
  }

  async addCompetitor() {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs || tabs.length === 0) return;
      const tab = tabs[0];
      const storeName = tab.title || '未知店铺';
      if (typeof CompetitorWatchtower !== 'undefined') {
        CompetitorWatchtower.addStore(storeName, tab.url || '');
      }
      await this.incrementStat('competitors', 1);
    } catch (e) {
      console.error('Add competitor error:', e);
    }
  }

  initStoreDoctor() {
    if (typeof StoreDoctor !== 'undefined') {
      StoreDoctor.init();
    }
  }

  initContentEngine() {
    if (typeof ContentEngine !== 'undefined') {
      ContentEngine.init();
    }
  }

  async generateContent() {
    var productType = 'dental_lab_bench';
    var language = 'en';
    var contentType = 'title';
    var features = '';

    var typeEl = document.getElementById('content-product-type');
    var langEl = document.getElementById('content-language');
    var ctEl = document.getElementById('content-type');
    var featEl = document.getElementById('content-features');

    if (typeEl) productType = typeEl.value;
    if (langEl) language = langEl.value;
    if (ctEl) contentType = ctEl.value;
    if (featEl) features = featEl.value;

    this.updateStatus(false, 'AI生成中...');
    try {
      var result = {};
      if (typeof ContentEngine !== 'undefined') {
        result = await ContentEngine.generate(productType, language, contentType, features);
        ContentEngine.renderResult(result);
      }
      this.updateStatus(true, '生成完成');
    } catch (e) {
      this.updateStatus(true, '就绪');
    }
  }

  initComplianceGuide() {
    if (typeof ComplianceGuide !== 'undefined') {
      ComplianceGuide.init();
    }
    var marketEl = document.getElementById('compliance-market');
    var market = marketEl ? marketEl.value : 'us';
    this.loadCompliance(market);
  }

  loadCompliance(market) {
    if (typeof ComplianceGuide !== 'undefined') {
      var info = ComplianceGuide.getComplianceInfo(market);
      ComplianceGuide.render(info);
    }
  }

  async incrementStat(key, value) {
    if (!value) value = 1;
    try {
      const result = await chrome.storage.local.get(['dental_stats']);
      const data = result.dental_stats || { products: 0, keywords: 0, competitors: 0, reports: 0 };
      data[key] = (data[key] || 0) + value;
      await chrome.storage.local.set({ dental_stats: data });
      await this.loadDashboardStats();
    } catch (e) {
      console.error('Increment stat error:', e);
    }
  }

  updateStatus(ok, text) {
    var dot = document.getElementById('status-indicator');
    var textEl = document.getElementById('status-text');
    if (dot) {
      dot.className = 'status-dot ' + (ok ? 'active' : 'busy');
    }
    if (textEl) {
      textEl.textContent = text;
    }
  }

  showToast(message, type) {
    if (!type) type = 'info';
    var toast = document.createElement('div');
    toast.className = 'toast toaster-' + type;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3000);
  }
}

// 启动
document.addEventListener('DOMContentLoaded', function() {
  window.app = new DentalTradePro();
});
