# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-12-14

### Added
- 🎉 初始版本發布
- ✅ 基礎組件：Button, Input, Textarea, Switch
- ✅ 表單組件：Slider, Select, RadioGroup, Checkbox
- ✅ 反饋組件：Dialog, Spinner, LoadingOverlay, Alert, Toast, Popover
- ✅ 佈局組件：Card, Divider
- ✅ 媒體組件：DropZone, ColorPalette, Icons
- ✅ Preact + HTM 整合
- ✅ Tailwind CSS 支援
- ✅ 主題系統（theme.js）
- ✅ Demo 頁面展示所有組件
- ✅ 完整文檔（README, QUICK_START, MIGRATION_PLAN, PROJECT_SUMMARY）
- ✅ 本地伺服器啟動腳本（serve.sh）

### Fixed
- 🔧 修正 CORS 問題：加入 serve.sh 腳本，使用本地 HTTP 伺服器
- 📝 更新文檔，說明如何正確啟動 Demo 頁面

### Components

#### Button
- 支援 7 種變體：primary, secondary, success, danger, ghost, text, icon
- 支援 3 種大小：sm, md, lg
- 支援圓形、外框、全寬樣式
- 包含 ButtonGroup 組件

#### Input
- 支援標籤、前綴、後綴
- 支援清除按鈕
- 支援錯誤提示
- 支援多種輸入類型

#### Textarea
- 支援標籤
- 支援調整大小模式（none, vertical, auto）
- 支援錯誤提示

#### Switch
- 支援多種大小（sm, md, lg）
- 支援標籤文字
- 支援禁用狀態

#### Slider
- 支援標籤和數值顯示
- 支援自訂數值格式（如 '{value}%', '{value}px'）
- 支援多種大小（sm, md, lg）
- 進度條視覺效果

#### Select
- 支援單選和多選
- 支援標籤和錯誤提示
- 支援多種大小（sm, md, lg）
- 自訂下拉箭頭

#### RadioGroup
- 支援標籤和錯誤提示
- 支援 inline 和 block 佈局
- 支援數據驅動 options 或 children 模式
- 包含 Radio 組件

#### Checkbox
- 支援標籤和禁用狀態
- 支援 indeterminate (不確定) 狀態
- 包含自訂選中圖示

#### Dialog
- 支援標題和圖示
- 支援自訂底部內容
- 支援多種大小（sm, md, lg, xl, 2xl）
- 點擊背景關閉（可選）

#### Spinner
- 支援多種大小（sm, md, lg, xl）
- 支援多種顏色變體（primary, secondary, white）
- 支援載入文字
- 包含 LoadingOverlay 全屏遮罩

#### Alert
- 支援多種變體：primary, success, warning, danger, neutral
- 支援 styleType：soft (預設), outline
- 支援標題和內容
- 支援可關閉功能
- 自訂圖示

#### Popover
- 氣泡彈出框
- 支援 top/bottom/left/right 定位
- 點擊外部自動關閉

#### Toast
- 浮動通知系統
- 支援 success, error, info, warning
- 自動消失時間設定
- 支援手動關閉

#### Card
- 支援標題和自訂標題區域
- 支援底部內容
- 支援多種樣式（flat, bordered, shadow）
- 支援 hover 效果

#### Divider
- 支援水平和垂直方向
- 支援帶文字的分隔線

#### DropZone
- 檔案拖放上傳
- 點擊上傳
- 支援 multiple 和 accept
- 載入狀態

#### ColorPalette
- 顏色選擇器
- 支援自訂顏色列表
- 選中狀態高亮

#### Icons
- 統一圖示系統 (Lucide 風格)
- 包含 30+ 常用圖示
- 支援動態名稱調用

### Documentation
- README.md - 專案總覽
- docs/QUICK_START.md - 快速開始指南
- docs/MIGRATION_PLAN.md - 組件遷移計劃
- docs/PROJECT_SUMMARY.md - 專案總結

---

## [Unreleased]

### Planned
- [ ] Layout 組件（Layout, Card, Divider）
- [ ] Feedback 組件（Alert, Dialog, Spinner, Overlay）
- [ ] Form 組件（Form, Select, RadioGroup, Slider）
- [ ] Media 組件（DropZone, ColorPalette）
- [ ] Icons 整合
- [ ] 各組件詳細文檔
- [ ] 單元測試
- [ ] TypeScript 型別定義檔（.d.ts）

---

**Legend**:
- 🎉 New feature
- 🔧 Bug fix
- 📝 Documentation
- ⚡ Performance improvement
- 🎨 Style/UI improvement
- ♻️ Code refactoring
