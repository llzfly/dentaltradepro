// 牙贸通 - 工具函数模块
const Utils = {
  debounce(fn, delay = 300) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  formatNumber(num) {
    if (num >= 10000) return (num / 10000).toFixed(1) + 'w';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
  },

  formatPrice(price, currency = '$') {
    if (typeof price === 'number') {
      return currency + price.toFixed(2);
    }
    return price;
  },

  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    }
  },

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  generateId() {
    return 'dt_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  },

  async saveToStorage(key, value) {
    await chrome.storage.local.set({ [key]: value });
  },

  async loadFromStorage(key) {
    const result = await chrome.storage.local.get([key]);
    return result[key];
  }
};
