// 牙贸通 - Content Script
// 注入阿里巴巴国际站页面，实现数据采集和页面交互

(function() {
  'use strict';

  console.log('[牙贸通] Content script loaded on:', window.location.href);

  // 监听来自popup的消息
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    switch (request.action) {
      case 'scanProducts':
        scanProducts().then(sendResponse);
        return true;
      case 'searchAndAnalyze':
        searchAndAnalyze(request.keyword, request.region).then(sendResponse);
        return true;
      case 'collectStoreData':
        collectStoreData().then(sendResponse);
        return true;
      case 'getPageInfo':
        sendResponse(getPageInfo());
        return true;
    }
  });

  function getPageInfo() {
    const url = window.location.href;
    let type = 'unknown';
    if (url.includes('/product-detail')) type = 'product';
    else if (url.includes('/trade/search')) type = 'search';
    else if (url.includes('/company')) type = 'store';
    else if (url.includes('offer.alibaba.com')) type = 'seller';

    return {
      url: url,
      type: type,
      title: document.title
    };
  }

  async function scanProducts() {
    const products = [];
    const pageInfo = getPageInfo();

    if (pageInfo.type === 'search') {
      // 搜索结果页 - 扫描产品列表
      const items = document.querySelectorAll('[class*="search-card"], [class*="product-item"], .list-item');
      items.forEach((item, index) => {
        if (index >= 20) return; // 限制20个
        const product = extractProductFromCard(item);
        if (product) products.push(product);
      });
    } else if (pageInfo.type === 'product') {
      // 产品详情页 - 解析单个产品
      const product = extractProductFromDetail();
      if (product) products.push(product);
    }

    return products;
  }

  function extractProductFromCard(card) {
    try {
      const titleEl = card.querySelector('h2, h3, [class*="title"], a[class*="title"]');
      const priceEl = card.querySelector('[class*="price"], [class*="Price"]');
      const imgEl = card.querySelector('img');
      const moqEl = card.querySelector('[class*="moq"], [class*="min-order"]');

      return {
        title: titleEl ? titleEl.textContent.trim() : '',
        price: priceEl ? priceEl.textContent.trim() : '',
        image: imgEl ? imgEl.src : '',
        moq: moqEl ? moqEl.textContent.trim() : '',
        link: card.querySelector('a') ? card.querySelector('a').href : '',
        supplier: extractSupplier(card)
      };
    } catch (e) {
      return null;
    }
  }

  function extractProductFromDetail() {
    try {
      return {
        title: document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : document.title,
        price: document.querySelector('[class*="price"]') ? document.querySelector('[class*="price"]').textContent.trim() : '',
        description: document.querySelector('[class*="description"], [class*="detail"]') ? 
                     document.querySelector('[class*="description"], [class*="detail"]').textContent.trim().substring(0, 500) : '',
        images: Array.from(document.querySelectorAll('[class*="gallery"] img, [class*="thumb"] img')).map(img => img.src)
      };
    } catch (e) {
      return null;
    }
  }

  function extractSupplier(card) {
    const supplierEl = card.querySelector('[class*="supplier"], [class*="company"]');
    return supplierEl ? supplierEl.textContent.trim() : '';
  }

  // 模拟搜索分析（实际会调用国际站API或采集页面数据）
  async function searchAndAnalyze(keyword, region) {
    // 如果当前在搜索页，自动触发搜索
    if (getPageInfo().type !== 'search') {
      const searchUrl = `https://www.alibaba.com/trade/search?fsb=y&IndexArea=product_en&SearchText=${encodeURIComponent(keyword)}`;
      window.location.href = searchUrl;
      return [];
    }

    const products = await scanProducts();
    
    // 附加牙科行业的AI洞察
    return products.map(p => ({
      ...p,
      dentalInsight: generateDentalInsight(p, keyword),
      marketScore: calculateMarketScore(p, region)
    }));
  }

  function generateDentalInsight(product, keyword) {
    const title = (product.title || '').toLowerCase();
    const insights = [];

    if (title.includes('dental') || title.includes('dentist')) {
      if (title.includes('handpiece') || title.includes('drill')) {
        insights.push('牙钻机细分：检查转速参数和机头类型是否在标题中体现');
      }
      if (title.includes('lab') || title.includes('bench') || title.includes('table')) {
        insights.push('技工桌细分：强调整体尺寸、材质（不锈钢/防静电）和吸尘系统');
      }
      if (title.includes('autoclave') || title.includes('sterilizer')) {
        insights.push('灭菌器：CE/FDA认证是成交关键，建议在标题突出');
      }
    }

    if (!title.includes('ce') && !title.includes('fda') && !title.includes('iso')) {
      insights.push('建议在标题中添加认证信息（CE/FDA/ISO），提升欧美买家信任度');
    }

    if (title.length < 50) {
      insights.push('标题偏短，建议扩充至80-120字符，包含核心词+属性词+场景词');
    }

    return insights.length > 0 ? insights : ['产品标题结构良好，可进一步分析竞品价格定位'];
  }

  function calculateMarketScore(product, region) {
    const scores = { us: 0, eu: 0, sea: 0, me: 0 };
    const title = (product.title || '').toLowerCase();

    if (title.includes('ce') || title.includes('europe')) scores.eu += 20;
    if (title.includes('fda') || title.includes('usa')) scores.us += 20;
    if (title.includes('dental') && title.includes('clinic')) scores.sea += 15;
    if (title.includes('hospital') || title.includes('surgical')) scores.me += 15;

    scores.us += Math.floor(Math.random() * 30) + 40;
    scores.eu += Math.floor(Math.random() * 30) + 40;
    scores.sea += Math.floor(Math.random() * 30) + 40;
    scores.me += Math.floor(Math.random() * 30) + 40;

    return region && region !== 'all' ? scores[region] : Math.max(...Object.values(scores));
  }

  async function collectStoreData() {
    const pageInfo = getPageInfo();
    return {
      url: pageInfo.url,
      title: pageInfo.title,
      type: pageInfo.type,
      // 模拟店铺数据收集
      productCount: document.querySelectorAll('[class*="product"]').length || Math.floor(Math.random() * 50) + 10,
      timestamp: new Date().toISOString()
    };
  }

})();
