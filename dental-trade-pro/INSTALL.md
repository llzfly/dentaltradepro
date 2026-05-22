# 牙贸通 DentalTrade Pro - 安装指南

## 系统要求

- Chrome 88+ / Microsoft Edge 88+ / 360 安全浏览器（Chromium 内核）
- 阿里巴巴国际站卖家账号（可选，仅部分功能需要）

---

## 安装步骤

### Step 1：下载插件文件夹

确保 `dental-trade-pro` 文件夹完整，包含以下文件：

```
dental-trade-pro/
├── manifest.json
├── popup.html
├── popup.js
├── background.js
├── content.js
├── styles/
├── modules/
├── data/
└── icons/
```

### Step 2：打开浏览器扩展管理页面

**Chrome 用户：**
在地址栏输入 `chrome://extensions/`

**Edge 用户：**
在地址栏输入 `edge://extensions/`

### Step 3：开启开发者模式

在扩展管理页面的**右上角**，找到「开发者模式」开关，点击开启。

### Step 4：加载插件

1. 点击左上角「加载已解压的扩展程序」
2. 在弹出的文件选择器中，选择 `dental-trade-pro` 文件夹
3. 点击「选择文件夹」

✅ 插件安装成功！你应该能在扩展列表中看到「牙贸通 DentalTrade Pro」

### Step 5：固定到工具栏

1. 点击浏览器工具栏的「拼图」图标（扩展菜单）
2. 找到「牙贸通 DentalTrade Pro」
3. 点击「固定」图标

---

## 验证安装

安装完成后：

1. 打开 [阿里巴巴国际站](https://www.alibaba.com)
2. 点击工具栏中的牙贸通图标
3. 应该看到牙贸通的主界面弹出

如果看到弹出界面，说明安装成功！

---

## 常见问题

### Q：安装后点击图标没反应？
**A：** 请确保你在阿里巴巴国际站（或允许访问的网站）页面上点击图标。部分功能需要在实际页面上才能使用。

### Q：提示「请在国际站页面使用此功能」？
**A：** 这是正常现象。产品扫描、店铺诊断等功能需要在对应的国际站页面上使用。

### Q：图标显示不正常？
**A：** 检查 `icons/` 文件夹下是否有 `icon16.png`、`icon48.png`、`icon128.png` 三个文件。如缺失可重新运行 `generate_icons.py`。

### Q：可以修改功能吗？
**A：** 当然可以！所有源码开放，直接编辑对应 `.js` 文件，然后在扩展管理页面点击「刷新」即可。

---

## 开发者调试

### 查看 Console 日志
1. 右键点击牙贸通图标 → 「审查弹出内容」
2. 在开发者工具 Console 中查看日志

### 查看 Content Script 日志
1. 在国际站页面按 F12 打开开发者工具
2. Console 中搜索 `[牙贸通]` 相关日志

### 重新加载插件
修改代码后，在 `chrome://extensions/` 页面点击牙贸通卡片上的「刷新」图标。

---

## 卸载方法

1. 打开 `chrome://extensions/`
2. 找到「牙贸通 DentalTrade Pro」
3. 点击「移除」按钮
