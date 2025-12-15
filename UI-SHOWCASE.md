# Chrome Extension Dev Kit - UI Showcase

> **Author**: GeminiCLI exp-1206  
> **Last Updated**: 2025-12-15

本文件展示 Chrome Extension Dev Kit 中所有可用的 UI 組件樣式，讓您在使用前能快速預覽組件外觀。

---

## 📋 目錄

- [基礎組件 (Base Components)](#基礎組件-base-components)
- [表單組件 (Form Components)](#表單組件-form-components)
- [反饋組件 (Feedback Components)](#反饋組件-feedback-components)
- [佈局組件 (Layout Components)](#佈局組件-layout-components)
- [媒體組件 (Media Components)](#媒體組件-media-components)

---

## 基礎組件 (Base Components)

### Button - 按鈕

包含多種樣式變體和尺寸選項。

![Button Components](./docs/images/ui-1.png)

**特點**：
- ✅ 多種變體：Primary, Secondary, Danger, Success
- ✅ 多種尺寸：Small, Medium, Large
- ✅ 按鈕群組支援
- ✅ Hover 和 Active 狀態

---

### Input - 輸入框

支援多種輸入類型和附加元素。

![Input Components](./docs/images/ui-2.png)

**特點**：
- ✅ 文字輸入、數字輸入
- ✅ 前綴/後綴圖示支援
- ✅ 清除按鈕
- ✅ 錯誤狀態顯示

---

### Textarea - 文字區域

多行文字輸入組件。

![Textarea Component](./docs/images/ui-textarea.png)

**特點**：
- ✅ 可調整大小
- ✅ 自動高度調整
- ✅ 字數統計支援

---

### Switch - 開關

優雅的開關切換組件。

![Switch Component](./docs/images/ui-switch.png)

**特點**：
- ✅ 平滑動畫效果
- ✅ 啟用/停用狀態
- ✅ 自訂標籤

---

## 表單組件 (Form Components)

### Select - 下拉選單

自訂樣式的下拉選單。

![Select Component](./docs/images/ui-select.png)

**特點**：
- ✅ 自訂下拉箭頭
- ✅ 選項群組支援
- ✅ 搜尋過濾功能

---

### RadioGroup - 單選按鈕組

單選按鈕群組組件。

![RadioGroup Component](./docs/images/ui-radio.png)

**特點**：
- ✅ 水平/垂直排列
- ✅ 自訂樣式
- ✅ 禁用狀態

---

### Slider - 滑桿

數值調整滑桿組件。

![Slider Component](./docs/images/ui-slider.png)

**特點**：
- ✅ 平滑拖曳
- ✅ 即時數值顯示
- ✅ 最小/最大值設定
- ✅ 步進值支援

---

## 反饋組件 (Feedback Components)

### Dialog - 對話框

模態對話框組件。

![Dialog Component](./docs/images/ui-dialog.png)

**特點**：
- ✅ 全螢幕遮罩
- ✅ 標題、內容、操作區
- ✅ ESC 鍵關閉
- ✅ 點擊背景關閉
- ✅ 平滑動畫效果

---

### Popover - 氣泡彈出框

輕量級的彈出提示框。

![Popover Component 1](./docs/images/ui-popover-1.png)

![Popover Component 2](./docs/images/ui-popover-2.png)

**特點**：
- ✅ 多種定位選項（上、下、左、右）
- ✅ 自動位置調整
- ✅ 箭頭指示
- ✅ 點擊外部關閉

---

### Toast - 浮動通知

全域通知系統。

![Toast Notifications](./docs/images/ui-notify.png)

**特點**：
- ✅ 多種類型：Success, Error, Warning, Info
- ✅ 自動消失
- ✅ 堆疊顯示
- ✅ 關閉按鈕
- ✅ 進入/退出動畫

---

## 佈局組件 (Layout Components)

### Card - 卡片容器

通用卡片容器組件。

![Card Component](./docs/images/ui-card.png)

**特點**：
- ✅ 標題、內容、操作區
- ✅ 陰影效果
- ✅ Hover 效果
- ✅ 響應式設計

---

## 媒體組件 (Media Components)

### DropZone - 拖放上傳區域

檔案拖放上傳組件。

![DropZone Component](./docs/images/ui-media-1.png)

**特點**：
- ✅ 拖放上傳
- ✅ 點擊上傳
- ✅ 檔案類型限制
- ✅ 檔案大小限制
- ✅ 預覽功能
- ✅ 拖放狀態視覺回饋

---

### Icons - 圖示系統

統一的圖示庫（Lucide Style）。

![Icons System](./docs/images/ui-icon.png)

**特點**：
- ✅ 豐富的圖示集
- ✅ 統一的視覺風格
- ✅ 可自訂大小和顏色
- ✅ SVG 格式，清晰銳利

---

## 🎨 設計系統

所有組件遵循統一的設計系統：

### 色彩系統
- **Primary**: 藍色 (#3b82f6)
- **Success**: 綠色 (#22c55e)
- **Warning**: 黃色 (#f59e0b)
- **Danger**: 紅色 (#ef4444)
- **Gray**: 灰階系統

### 圓角
- **Small**: 4px
- **Medium**: 8px
- **Large**: 12px
- **XLarge**: 16px

### 陰影
- **Small**: 細微陰影
- **Medium**: 標準陰影
- **Large**: 明顯陰影

### 動畫
- **Duration**: 0.2s - 0.3s
- **Easing**: ease, ease-in-out

---

## 📖 使用方式

### 1. 引入組件

```javascript
import { Button, Input, Dialog } from '/chrome-extension-dev-kit/src/components/index.js';
import { html } from '/chrome-extension-dev-kit/src/hooks/ui-base.js';
```

### 2. 使用組件

```javascript
function App() {
  return html`
    <${Button} variant="primary" onClick=${handleClick}>
      Click Me
    </${Button}>
  `;
}
```

### 3. 查看完整範例

啟動本地伺服器查看所有組件的互動式展示：

```bash
cd chrome-extension-dev-kit
./serve.sh
# 然後在瀏覽器中打開 http://localhost:8000/demo/demo.html
```

---

## 🔗 相關文件

- [README.md](./README.md) - 專案總覽
- [docs/components/](./docs/components/) - 各組件詳細文件

---

## 💡 提示

- 所有組件都支援響應式設計
- 可透過 CSS 變數自訂主題
- 組件之間可以自由組合使用
- 遵循 No-Build 架構，無需編譯

---

**Happy Coding! 🚀**
