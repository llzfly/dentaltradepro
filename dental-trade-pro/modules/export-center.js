// 牙贸通 - 导出中心模块
const ExportCenter = {
  async generateWeeklyReport() {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay() + 1); // 本周一

    const report = {
      title: `牙科设备运营周报 - ${now.getFullYear()}年 W${this.getWeekNumber(now)}`,
      period: `${weekStart.toLocaleDateString()} - ${now.toLocaleDateString()}`,
      sections: [
        {
          title: '产品曝光数据',
          content: [
            { metric: '总曝光量', value: '12,580', change: '+15.3%' },
            { metric: '总点击量', value: '1,246', change: '+8.7%' },
            { metric: '点击率', value: '9.91%', change: '-0.5%' },
            { metric: '总询盘数', value: '38', change: '+22.6%' }
          ]
        },
        {
          title: '热门产品 Top 5',
          content: [
            { name: 'Dental Lab Bench CE Certified', exposure: 3200, clicks: 380 },
            { name: 'High Speed Dental Handpiece', exposure: 2850, clicks: 295 },
            { name: 'Dental Autoclave 18L', exposure: 2100, clicks: 182 },
            { name: 'Portable Dental Unit', exposure: 1850, clicks: 155 },
            { name: 'LED Dental Curing Light', exposure: 1580, clicks: 134 }
          ]
        },
        {
          title: '关键词表现',
          content: [
            { keyword: 'dental lab bench', rank: 3, trend: 'up' },
            { keyword: 'dental handpiece', rank: 5, trend: 'up' },
            { keyword: 'dental equipment', rank: 8, trend: 'stable' },
            { keyword: 'dental autoclave', rank: 12, trend: 'down' }
          ]
        },
        {
          title: '竞品动态',
          content: [
            'Top 1 竞品降价 5% 争夺市场份额',
            '2 家新店铺进入牙科技工桌类目',
            '竞品 A 新增 CE 和 FDA 双认证展示'
          ]
        },
        {
          title: 'AI 运营建议',
          content: [
            '【紧急】牙科技工桌关键词出价建议提升 10%，维持前 5 排名',
            '【建议】新增东南亚市场定向投放，该区域牙科设备增速 15%',
            '【优化】产品详情页补充认证展示区域，提升买家信任度',
            '【趋势】"portable dental equipment" 搜索量上升 35%，建议新增相关产品线'
          ]
        }
      ],
      generatedAt: now.toISOString()
    };

    await this.downloadReport(report);
    return report;
  },

  async exportAll() {
    const stats = await chrome.storage.local.get(['dental_stats', 'dental_competitors']);
    const data = {
      stats: stats.dental_stats || {},
      competitors: stats.dental_competitors || [],
      exportTime: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dental-trade-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);

    if (window.app) {
      window.app.showToast('数据已导出', 'success');
    }
  },

  async downloadReport(report) {
    const html = this.buildReportHtml(report);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `牙科设备运营周报-${report.period.replace(/\//g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  },

  buildReportHtml(report) {
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>${report.title}</title>
  <style>
    body { font-family: 'Microsoft YaHei', sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
    h1 { color: #1D9E75; border-bottom: 2px solid #1D9E75; padding-bottom: 10px; }
    h2 { color: #0F6E56; margin-top: 30px; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
    th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
    th { background: #E1F5EE; }
    .positive { color: #639922; }
    .negative { color: #E24B4A; }
    .section { background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 10px 0; }
    footer { margin-top: 40px; color: #999; font-size: 12px; text-align: center; }
  </style>
</head>
<body>
  <h1>${report.title}</h1>
  <p>报告周期: ${report.period}</p>

  ${report.sections.map(section => `
    <h2>${section.title}</h2>
    ${Array.isArray(section.content[0]) || typeof section.content[0] === 'object'
      ? this.buildTable(section.content)
      : `<div class="section">${section.content.map(item => `<p>${item}</p>`).join('')}</div>`
    }
  `).join('')}

  <footer>
    <p>由牙贸通 DentalTrade Pro 自动生成 | ${new Date(report.generatedAt).toLocaleString()}</p>
  </footer>
</body>
</html>`;
  },

  buildTable(data) {
    if (data.length === 0) return '';
    const keys = Object.keys(data[0]);
    return `
      <table>
        <thead><tr>${keys.map(k => `<th>${k}</th>`).join('')}</tr></thead>
        <tbody>
          ${data.map(row => `
            <tr>${keys.map(k => `<td>${row[k] !== undefined ? row[k] : ''}</td>`).join('')}</tr>
          `).join('')}
        </tbody>
      </table>`;
  },

  getWeekNumber(d) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  }
};
