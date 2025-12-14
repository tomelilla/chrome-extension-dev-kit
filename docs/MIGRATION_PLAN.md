# 組件遷移計劃

> **Author**: GeminiCLI exp-1206  
> **Created**: 2025-12-14  
> **Status**: In Progress

## 📋 總覽

此文件記錄從各專案抽取組件到 `chrome-extension-ui-kit` 的進度與計劃。

## ✅ 已完成的基礎組件

### Base Components (基礎組件)
- [x] **Button** - 整合自 `image-toolkit` 和 `prompt-slot`
  - 支援變體：primary, secondary, success, danger, ghost, text, icon
  - 支援大小：sm, md, lg
  - 支援圓形、外框、全寬等樣式
  - 包含 ButtonGroup 組件
  
- [x] **Input** - 整合自 `image-toolkit` 和 `prompt-slot`
  - 支援標籤、前綴、後綴
  - 支援清除按鈕
  - 支援錯誤提示
  - 支援多種輸入類型
  
- [x] **Textarea** - 來自 `prompt-slot`
  - 支援標籤
  - 支援調整大小模式（none, vertical, auto）
  - 支援錯誤提示
  
- [x] **Switch** - 來自 `prompt-slot`
  - 支援多種大小
  - 支援標籤文字
  - 支援禁用狀態

### Form Components (表單組件)
- [x] **Slider** - 來自 `image-toolkit`
  - 支援標籤和數值顯示
  - 支援自訂數值格式
  - 支援進度條視覺效果
  
- [x] **Select** - 來自 `prompt-slot`
  - 支援單選和多選
  - 支援標籤和錯誤提示
  - 自訂下拉箭頭

- [x] **RadioGroup** - 來自 `prompt-slot`
  - 支援 inline/block 佈局
  - 支援 options 數據驅動

- [x] **Checkbox** - 來自 `image-toolkit`
  - 支援 indeterminate 狀態
  - 自訂樣式

### Feedback Components (反饋組件)
- [x] **Dialog** - 來自 `image-toolkit`
  - 支援標題和圖示
  - 支援自訂底部內容
  - 支援多種大小
  
- [x] **Spinner** - 來自 `prompt-slot`
  - 支援多種大小和顏色變體
  - 包含 LoadingOverlay 全屏遮罩
  
- [x] **Alert** - 來自 `prompt-slot`
  - 支援多種變體
  - 支援 styleType (soft/outline)
  - 支援可關閉
  
- [x] **Toast** - 新增功能
  - 支援浮動通知
  - 支援自動消失

- [x] **Popover** - 來自 `image-toolkit` (Overlay)
  - 支援定位
  - 支援點擊外部關閉

### Layout Components (佈局組件)
- [x] **Card** - 來自 `prompt-slot`
  - 支援標題和底部內容
  - 支援多種樣式和 hover 效果
  
- [x] **Divider** - 來自 `prompt-slot`
  - 支援水平和垂直方向
  - 支援帶文字的分隔線

### Media Components (媒體組件)
- [x] **DropZone** - 來自 `image-toolkit`
  - 支援拖放和點擊上傳
  - 支援載入狀態
  
- [x] **ColorPalette** - 來自 `image-toolkit`
  - 支援顏色選擇
  - 支援選中高亮

- [x] **Icons** - 整合版本
  - Lucide 風格
  - 統一 SVG 管理

## 📝 待遷移的組件

### Layout Components (佈局組件)
- [ ] **Layout** - 來自 `image-toolkit`

### Feedback Components (反饋組件)
- [ ] **Overlay** - 來自 `image-toolkit`

### Form Components (表單組件)
- [ ] **Form** - 來自 `image-toolkit`

### Media Components (媒體組件)
- [ ] **ImageEditor (Canvas)** - 來自 `image-toolkit` (`CanvasAnnotation` 等)

### Specialized Components (專用組件)
- [ ] **CanvasAnnotation** - 來自 `image-toolkit` (考慮是否加入)

### Icons (圖示)
- [ ] **Icons** - 整合自 `image-toolkit` 和 `prompt-slot`

## 🔄 組件差異分析

### Button 組件差異
| 特性 | image-toolkit | prompt-slot | UI Kit (整合後) |
|------|---------------|-------------|-----------------|
| 變體數量 | 6 種 | 5 種 | 7 種 |
| 支援圓形 | ❌ | ✅ | ✅ |
| 支援外框 | ❌ | ✅ | ✅ |
| ButtonGroup | ✅ | ❌ | ✅ |

### Input 組件差異
| 特性 | image-toolkit | prompt-slot | UI Kit (整合後) |
|------|---------------|-------------|-----------------|
| 標籤支援 | ✅ | ❌ | ✅ |
| 前綴圖示 | ❌ | ✅ | ✅ |
| 後綴文字 | ✅ | ❌ | ✅ |
| 清除按鈕 | ❌ | ✅ | ✅ |
| 錯誤提示 | ✅ | ❌ | ✅ |

## 📦 下一步行動

### 階段 1：完成核心組件 ✅ 已完成
1. [x] 建立專案結構
2. [x] 建立基礎組件（Button, Input, Textarea, Switch）
3. [x] 建立 Demo 頁面
4. [x] 遷移 Layout 組件（Card, Divider）
5. [x] 遷移 Feedback 組件（Dialog, Spinner, Alert, Toast）
6. [x] 遷移 Form 組件（Slider, Select, RadioGroup）
7. [x] 遷移 Media 組件（DropZone, ColorPalette, Icons）
8. [x] 遷移 Checkbox 和 Popover

### 階段 2：遷移剩餘組件 (進行中)
1. [ ] 遷移 Layout 組件（Form Wrapper）

### 階段 3：各專案整合 (下下週)
1. [ ] 更新 `image-toolkit` 引用 UI Kit
2. [ ] 更新 `prompt-slot` 引用 UI Kit
3. [ ] 檢查 `custom-script` 並整合
4. [ ] 測試所有專案功能

## 🎯 整合策略

### 組件引用方式
各專案將透過相對路徑引用 UI Kit：

```javascript
// 在 image-toolkit 中
import { Button, Input } from '../chrome-extension-ui-kit/src/components/index.js';
import { html } from '../chrome-extension-ui-kit/src/hooks/ui-base.js';

// 在 prompt-slot 中
import { Button, Input } from '../chrome-extension-ui-kit/src/components/index.js';
import { html } from '../chrome-extension-ui-kit/src/hooks/ui-base.js';
```

### 專用組件處理
- **保留在原專案**：如 `CanvasAnnotation`（image-toolkit 專用）
- **抽取到 UI Kit**：如 `Button`, `Input`（通用組件）

### 版本控制
- UI Kit 使用獨立的版本號（目前 v1.0.0）
- 各專案在 README 中註明使用的 UI Kit 版本

## 📊 進度追蹤

- **總組件數**：~20 個
- **已完成**：18 個 (90%)
- **進行中**：0 個
- **待開始**：2 個 (10%)

---

**更新日誌**：
- 2025-12-14 (下午3:50): 完成 Checkbox 和 Popover
- 2025-12-14 (下午3:30): 完成 Icons 整合
- 2025-12-14 (下午3): 完成 Form (RadioGroup) 和 Media (DropZone, ColorPalette) 組件
- 2025-12-14 (下午2): 加入 Alert 和 Toast（浮動通知）系統
- 2025-12-14 (下午): 完成 6 個新組件（Slider, Select, Dialog, Spinner, Card, Divider）
- 2025-12-14 (上午): 建立專案結構，完成基礎組件（Button, Input, Textarea, Switch）
