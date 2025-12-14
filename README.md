# Chrome Extension Dev Kit

> **Author**: GeminiCLI exp-1206  
> **Version**: 1.0.0  
> **Last Updated**: 2025-12-14

一個基於 Preact + HTM + Tailwind CSS 的 Chrome Extension 全方位開發套件 (Dev Kit)。
不僅提供豐富的 UI 組件，還包含 Storage、I18n 等通用開發工具，遵循 No-Build 架構。

## 📦 特性

- ✅ **No-Build**: 無需編譯，直接在瀏覽器中運行
- ✅ **Preact + HTM**: 輕量級 React 替代方案，使用 HTM 語法
- ✅ **Tailwind CSS**: 使用 Tailwind Play CDN 快速開發
- ✅ **ES Modules**: 原生 ES Modules 支援
- ✅ **TypeScript Ready**: 使用 JSDoc 提供型別提示
- ✅ **主題化**: 統一的設計系統與色彩管理

## 📁 目錄結構

```
```
chrome-extension-dev-kit/
├── README.md
├── package.json
├── src/
│   ├── components/
│   │   ├── base/           # 基礎組件
│   │   ├── layout/         # 佈局組件
│   │   ├── feedback/       # 反饋組件
│   │   ├── form/           # 表單組件
│   │   ├── media/          # 媒體組件
│   │   ├── specialized/    # 專用組件
│   │   └── index.js        # 統一導出
│   ├── icons/
│   │   └── Icons.js        # 圖示庫
│   ├── hooks/
│   │   └── ui-base.js      # Preact hooks
│   ├── theme/
│   │   └── theme.js        # 主題設定
│   └── utils/              # 通用工具
│       ├── storage.js      # 儲存工具 (Web/Ext 兼容)
│       └── i18n.js         # 國際化工具 (Web/Ext 兼容)
├── demo/
│   └── demo.html           # 組件展示頁面
└── docs/
    └── components/         # 各組件文檔
```

## 🚀 快速開始

### 安裝

```bash
# 複製到您的專案中
cp -r chrome-extension-dev-kit /path/to/your/project/
```

### 使用

```javascript
// 在您的 HTML 中引入
import { Button, Input, Dialog } from '/chrome-extension-dev-kit/src/components/index.js';
import { html } from '/chrome-extension-dev-kit/src/hooks/ui-base.js';
import { storage } from '/chrome-extension-dev-kit/src/utils/index.js';

// 使用組件
function App() {
    return html`
        <${Button} variant="primary" onClick=${handleClick}>
            Click Me
        </${Button}>
    `;
}
```

### 查看 Demo

由於瀏覽器的 CORS 安全限制，無法直接用 `file://` 協議打開 demo.html。  
請使用以下方式啟動本地伺服器：

```bash
# 方法 1: 使用內建腳本（推薦）
cd chrome-extension-dev-kit
./serve.sh         # 預設 Port 8000
./serve.sh 8081    # 指定 Port

# 方法 2: 使用 Python 手動啟動
cd chrome-extension-dev-kit
python3 -m http.server 8000

# 然後在瀏覽器中打開
# http://localhost:8000/demo/demo.html
```

## 📚 組件列表

### Base Components (基礎組件)
- `Button` - 按鈕 (Simple, Group, Sizes)
- `Input` - 輸入框 (Text, Number, Addons)
- `Textarea` - 文字區域
- `Switch` - 開關

### Form Components (表單組件)
- `Select` - 下拉選單
- `RadioGroup` - 單選按鈕組
- `Checkbox` - 複選框 (支援 Indeterminate)
- `Slider` - 滑桿

### Feedback Components (反饋組件)
- `Alert` - 警告提示 (Soft/Outline)
- `Dialog` - 對話框 (Modal)
- `Popover` - 氣泡彈出框
- `Spinner` - 載入動畫
- `Toast` - 浮動通知系統
- `LoadingOverlay` - 全螢幕載入

### Layout Components (佈局組件)
- `Card` - 卡片容器
- `Divider` - 分隔線

### Media Components (媒體組件)
- `DropZone` - 拖放上傳區域
- `ColorPalette` - 色彩選擇器
- `Icons` - 統一圖示系統 (Lucide Style)

### Specialized Components (專用組件)
- *(計劃中)* `CanvasAnnotation` - 畫布標註工具

## 🎨 主題系統

所有組件使用統一的主題系統，可透過 CSS 變數自訂：

```css
:root {
    --color-primary: #3b82f6;
    --color-primary-hover: #2563eb;
    --color-danger: #ef4444;
    --color-success: #22c55e;
}
```

## 📖 文檔

詳細的組件文檔請參考 `docs/components/` 目錄。

## 🔗 相關專案

此 UI Kit 目前用於以下專案：
- [image-toolkit](../image-toolkit/) - 圖片工具箱
- [prompt-slot](../prompt-slot/) - Prompt 管理工具
- [custom-script](../custom-script/) - 自訂腳本管理

## 📝 授權

MIT License

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！
