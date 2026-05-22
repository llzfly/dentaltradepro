// 牙贸通 - Background Service Worker
// 负责数据持久化、竞品定时监控、报表任务调度

const COMPETITOR_CHECK_INTERVAL = 360; // 6小时检查一次竞品

chrome.runtime.onInstalled.addListener(() => {
  console.log('牙贸通 DentalTrade Pro 已安装');
  
  // 初始化默认设置
  chrome.storage.local.set({
    dental_settings: {
      competitorCheckInterval: COMPETITOR_CHECK_INTERVAL,
      autoReportEnabled: true,
      reportSchedule: 'weekly',
      targetMarkets: ['us', 'eu', 'sea', 'me'],
      notificationsEnabled: true
    },
    dental_stats: {
      products: 0,
      keywords: 0,
      competitors: 0,
      reports: 0
    }
  });

  // 设置竞品检查定时任务
  chrome.alarms.create('competitor-check', {
    periodInMinutes: COMPETITOR_CHECK_INTERVAL
  });

  // 设置周报定时任务（每周一早上9点）
  chrome.alarms.create('weekly-report', {
    delayInMinutes: getMinutesUntilNextMonday(),
    periodInMinutes: 10080 // 7天
  });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'competitor-check') {
    await checkCompetitors();
  } else if (alarm.name === 'weekly-report') {
    await generateWeeklyReport();
  }
});

async function checkCompetitors() {
  const { dental_competitors = [] } = await chrome.storage.local.get(['dental_competitors']);
  if (dental_competitors.length === 0) return;

  const alerts = [];
  for (const comp of dental_competitors) {
    try {
      const response = await fetch(comp.url);
      const text = await response.text();
      // 简单的变动检测（实际环境会做更复杂的diff）
      const hash = simpleHash(text);
      if (comp.lastHash && comp.lastHash !== hash) {
        alerts.push({
          store: comp.name,
          change: '页面内容有更新',
          time: new Date().toISOString()
        });
      }
      comp.lastHash = hash;
    } catch (e) {
      console.error(`检查竞品 ${comp.name} 失败:`, e);
    }
  }

  await chrome.storage.local.set({ dental_competitors });

  if (alerts.length > 0) {
    chrome.notifications.create({
      type: 'list',
      iconUrl: 'icons/icon48.png',
      title: '牙贸通 - 竞品变动提醒',
      message: `${alerts.length} 个竞品有更新`,
      items: alerts.map(a => ({ title: a.store, message: a.change })),
      requireInteraction: false
    });
  }
}

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString();
}

function getMinutesUntilNextMonday() {
  const now = new Date();
  const day = now.getDay();
  const daysUntilMonday = day === 1 ? 7 : (8 - day) % 7 || 7;
  const nextMonday = new Date(now);
  nextMonday.setDate(now.getDate() + daysUntilMonday);
  nextMonday.setHours(9, 0, 0, 0);
  return Math.floor((nextMonday - now) / 60000);
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'getStats':
      chrome.storage.local.get(['dental_stats'], (result) => {
        sendResponse(result.dental_stats);
      });
      return true; // async response

    case 'updateStats':
      chrome.storage.local.get(['dental_stats'], (result) => {
        const stats = result.dental_stats || {};
        Object.assign(stats, request.data);
        chrome.storage.local.set({ dental_stats: stats });
        sendResponse({ success: true });
      });
      return true;

    case 'saveCompetitor':
      chrome.storage.local.get(['dental_competitors'], (result) => {
        const competitors = result.dental_competitors || [];
        competitors.push(request.competitor);
        chrome.storage.local.set({ dental_competitors: competitors });
        sendResponse({ success: true });
      });
      return true;

    case 'getCompetitors':
      chrome.storage.local.get(['dental_competitors'], (result) => {
        sendResponse(result.dental_competitors || []);
      });
      return true;
  }
});
