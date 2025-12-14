# 快速開始指南

> **Author**: GeminiCLI exp-1206  
> **Last Updated**: 2025-12-14

本指南將幫助您快速開始使用 Chrome Extension UI Kit。

## 📦 安裝

UI Kit 採用 No-Build 架構，無需安裝步驟，直接複製到您的專案中即可使用。

```bash
# 複製 Dev Kit 到您的專案目錄
cp -r chrome-extension-dev-kit /path/to/your/project/
```

### ⚠️ 重要提示：CORS 問題

由於瀏覽器的安全限制，**無法直接用 `file://` 協議打開 HTML 檔案**來使用 ES Modules。

**解決方案**：使用本地 HTTP 伺服器

```bash
# 方法 1: 使用內建腳本（推薦）
cd chrome-extension-dev-kit
./serve.sh

# 方法 2: 使用 Python
cd chrome-extension-dev-kit
python3 -m http.server 8000

# 然後在瀏覽器中打開
# http://localhost:8000/demo/demo.html
```

## 🚀 基本使用

### 1. 在 HTML 中引入 Tailwind CSS

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Extension</title>
    
    <!-- Tailwind CSS Play CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div id="app"></div>
    <script type="module" src="./app.js"></script>
</body>
</html>
```

### 2. 在 JavaScript 中使用組件

```javascript
// app.js
import { html, render, useState } from '../chrome-extension-dev-kit/src/hooks/ui-base.js';
import { Button, Input, Switch } from '../chrome-extension-dev-kit/src/components/index.js';
import { storage } from '../chrome-extension-dev-kit/src/utils/index.js';

function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');
    const [enabled, setEnabled] = useState(false);

    return html`
        <div class="p-4 space-y-4">
            <h1 class="text-2xl font-bold">My Extension</h1>
            
            <!-- Button Example -->
            <div>
                <${Button} onClick=${() => setCount(count + 1)}>
                    Clicked ${count} times
                </${Button}>
            </div>
            
            <!-- Input Example -->
            <${Input}
                label="Your Name"
                placeholder="Enter your name..."
                value=${text}
                onChange=${setText}
            />
            
            <!-- Switch Example -->
            <${Switch}
                checked=${enabled}
                onChange=${(e) => setEnabled(e.target.checked)}
            >
                Enable feature
            </${Switch}>
        </div>
    `;
}

render(html`<${App} />`, document.getElementById('app'));
```

## 📚 組件範例

### Button 按鈕

```javascript
// 基本按鈕
<${Button} onClick=${handleClick}>Click Me</${Button}>

// 不同變體
<${Button} variant="primary">Primary</${Button}>
<${Button} variant="success">Success</${Button}>
<${Button} variant="danger">Danger</${Button}>

// 不同大小
<${Button} size="sm">Small</${Button}>
<${Button} size="md">Medium</${Button}>
<${Button} size="lg">Large</${Button}>

// 外框樣式
<${Button} variant="primary" outline=${true}>Outline</${Button}>

// 圓形按鈕
<${Button} circle=${true}>+</${Button}>

// 全寬按鈕
<${Button} fullWidth=${true}>Full Width</${Button}>

// 按鈕組
<${ButtonGroup}>
    <${Button} variant="secondary">Left</${Button}>
    <${Button} variant="secondary">Middle</${Button}>
    <${Button} variant="secondary">Right</${Button}>
</${ButtonGroup}>
```

### Input 輸入框

```javascript
// 基本輸入框
<${Input}
    label="Username"
    placeholder="Enter username..."
    value=${username}
    onChange=${setUsername}
/>

// 帶後綴
<${Input}
    label="Width"
    type="number"
    inputSuffix="px"
    value=${width}
    onChange=${setWidth}
/>

// 可清除
<${Input}
    placeholder="Search..."
    clearable=${true}
    value=${search}
    onChange=${setSearch}
/>

// 錯誤狀態
<${Input}
    label="Email"
    type="email"
    error="Invalid email address"
/>
```

### Textarea 文字區域

```javascript
// 基本文字區域
<${Textarea}
    label="Description"
    placeholder="Enter description..."
    value=${description}
    onChange=${setDescription}
    rows=${4}
/>

// 禁止調整大小
<${Textarea}
    resize="none"
    rows=${3}
/>
```

### Switch 開關

```javascript
// 基本開關
<${Switch}
    checked=${enabled}
    onChange=${(e) => setEnabled(e.target.checked)}
>
    Enable notifications
</${Switch}>

// 不同大小
<${Switch} size="sm" checked=${true}>Small</${Switch}>
<${Switch} size="md" checked=${true}>Medium</${Switch}>
<${Switch} size="lg" checked=${true}>Large</${Switch}>
```

### Form Control 表單控制

```javascript
// Select 下拉選單
<${Select} value=${fruit} onChange=${setFruit}>
    <${Option} value="apple">Apple</${Option}>
    <${Option} value="banana">Banana</${Option}>
</${Select}>

// Slider 滑桿
<${Slider} value=${volume} onChange=${setVolume} min=${0} max=${100} />

// RadioGroup 單選
<${RadioGroup}
    label="Choose Plan"
    value=${plan}
    onChange=${setPlan}
    options=${[{ label: 'Free', value: 'free' }, { label: 'Pro', value: 'pro' }]}
/>

// Checkbox 复選
<${Checkbox} checked=${agreed} onChange=${setAgreed} label="I agree" />
```

### Feedback & Media

```javascript
// Alert 警告提示
<${Alert} variant="warning" title="Note">
    Please save your changes.
</${Alert}>

// Toast 浮動通知 (需先掛載 ToastContainer)
<${Button} onClick=${() => toast.success('Saved!')}>Save</${Button}>

// Icons 圖示
<${Icon} name="Check" size=${16} />

// DropZone 檔案上傳
<${DropZone} onFileSelect=${handleUpload} accept="image/*" />
```

## 🎨 主題自訂

您可以透過 CSS 變數自訂主題色彩：

```javascript
import theme from '../chrome-extension-ui-kit/src/theme/theme.js';

// 注入預設主題
theme.injectTheme();

// 或手動設定 CSS 變數
document.documentElement.style.setProperty('--color-primary', '#your-color');
```

## 📖 查看完整範例

開啟 `demo/demo.html` 查看所有組件的完整展示：

```bash
open chrome-extension-ui-kit/demo/demo.html
```

## 🔗 相關文件

- [README.md](../README.md) - 專案總覽
- [MIGRATION_PLAN.md](./MIGRATION_PLAN.md) - 組件遷移計劃
- [組件文檔](./components/) - 各組件詳細文檔（開發中）

## ❓ 常見問題

### Q: 為什麼使用 CDN 而不是本地 Tailwind？
A: 為了保持 No-Build 架構，我們使用 Tailwind Play CDN。如果您需要離線使用或生產環境，可以使用 Tailwind CLI 生成最小化的 CSS 檔案。

### Q: 如何在 Chrome Extension 中使用？
A: 確保在 `manifest.json` 中正確設定 CSP（Content Security Policy），並將所有腳本設為 `type="module"`。

### Q: 組件樣式可以自訂嗎？
A: 可以！所有組件都接受 `className` 屬性，您可以傳入額外的 Tailwind 類名來自訂樣式。

## 🤝 需要幫助？

如有任何問題，請查看：
1. Demo 頁面的範例程式碼
2. 各組件的原始碼（都有詳細的 JSDoc 註釋）
3. 相關專案的使用範例（image-toolkit, prompt-slot）

---

Happy Coding! 🚀
