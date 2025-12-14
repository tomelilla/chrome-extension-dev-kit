/**
 * Icons Library
 * @author GeminiCLI exp-1206
 * @description 統一圖示庫 (基於 Lucide / Feather 風格)
 */

import { html } from '../../hooks/ui-base.js';

/**
 * 基礎 Icon 容器
 */
const BaseIcon = ({ children, className = '', size = 20, ...props }) => {
    return html`
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width=${size}
            height=${size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="${className}"
            ...${props}
        >
            ${children}
        </svg>
    `;
};

/**
 * 圖示定義集合
 */
export const Icons = {
    // === Actions ===
    Plus: (props) => html`<${BaseIcon} ...${props}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></${BaseIcon}>`,
    Minus: (props) => html`<${BaseIcon} ...${props}><line x1="5" y1="12" x2="19" y2="12"/></${BaseIcon}>`,
    X: (props) => html`<${BaseIcon} ...${props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></${BaseIcon}>`,
    Check: (props) => html`<${BaseIcon} ...${props}><polyline points="20 6 9 17 4 12"/></${BaseIcon}>`,
    CheckCircle: (props) => html`<${BaseIcon} ...${props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></${BaseIcon}>`,
    AlertTriangle: (props) => html`<${BaseIcon} ...${props}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></${BaseIcon}>`,
    AlertCircle: (props) => html`<${BaseIcon} ...${props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></${BaseIcon}>`,
    Info: (props) => html`<${BaseIcon} ...${props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></${BaseIcon}>`,
    Trash: (props) => html`<${BaseIcon} ...${props}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></${BaseIcon}>`,
    Edit: (props) => html`<${BaseIcon} ...${props}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></${BaseIcon}>`,
    Copy: (props) => html`<${BaseIcon} ...${props}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></${BaseIcon}>`,
    Search: (props) => html`<${BaseIcon} ...${props}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></${BaseIcon}>`,
    Settings: (props) => html`<${BaseIcon} ...${props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></${BaseIcon}>`,

    // === Navigation ===
    ChevronLeft: (props) => html`<${BaseIcon} ...${props}><polyline points="15 18 9 12 15 6"/></${BaseIcon}>`,
    ChevronRight: (props) => html`<${BaseIcon} ...${props}><polyline points="9 18 15 12 9 6"/></${BaseIcon}>`,
    ChevronDown: (props) => html`<${BaseIcon} ...${props}><polyline points="6 9 12 15 18 9"/></${BaseIcon}>`,
    ChevronUp: (props) => html`<${BaseIcon} ...${props}><polyline points="18 15 12 9 6 15"/></${BaseIcon}>`,
    ArrowLeft: (props) => html`<${BaseIcon} ...${props}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></${BaseIcon}>`,
    ArrowRight: (props) => html`<${BaseIcon} ...${props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></${BaseIcon}>`,

    // === File & Media ===
    Upload: (props) => html`<${BaseIcon} ...${props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></${BaseIcon}>`,
    Download: (props) => html`<${BaseIcon} ...${props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></${BaseIcon}>`,
    Image: (props) => html`<${BaseIcon} ...${props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></${BaseIcon}>`,
    File: (props) => html`<${BaseIcon} ...${props}><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></${BaseIcon}>`,
    Folder: (props) => html`<${BaseIcon} ...${props}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></${BaseIcon}>`,

    // === Editor Tools ===
    Crop: (props) => html`<${BaseIcon} ...${props}><path d="M6.13 1L6 16a2 2 0 0 0 2 2h15"/><path d="M1 6.13L16 6a2 2 0 0 1 2 2v15"/></${BaseIcon}>`,
    Scale: (props) => html`<${BaseIcon} ...${props}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></${BaseIcon}>`,
    RotateCcw: (props) => html`<${BaseIcon} ...${props}><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></${BaseIcon}>`,
    Eraser: (props) => html`<${BaseIcon} ...${props}><path d="M2.9 8.1L9 14.2 20 3.2a1.7 1.7 0 0 0-2.4-2.4l-7.5 7.5L5.3 3.5a2 1 0 0 0-2.4 0 2 1 0 0 0 0 2.4l.1.1a1.9 1.9 0 0 0 0 2.1z"/><path d="M9 14.2L2.9 20.3a1.9 1.9 0 0 0 2.8 2.8l7.5-7.5"/></${BaseIcon}>`,
    Palette: (props) => html`<${BaseIcon} ...${props}><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></${BaseIcon}>`,

    // === Shapes ===
    MousePointer: (props) => html`<${BaseIcon} ...${props}><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="M13 13l6 6"/></${BaseIcon}>`,
    Square: (props) => html`<${BaseIcon} ...${props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></${BaseIcon}>`,
    Circle: (props) => html`<${BaseIcon} ...${props}><circle cx="12" cy="12" r="10"/></${BaseIcon}>`,
    Line: (props) => html`<${BaseIcon} ...${props}><line x1="5" y1="19" x2="19" y2="5" /></${BaseIcon}>`,
    Type: (props) => html`<${BaseIcon} ...${props}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></${BaseIcon}>`,
};

/**
 * 通用 Icon 組件（支援動態名稱）
 * @param {Object} props
 * @param {string} props.name - 圖示名稱 (key of Icons)
 */
export const Icon = ({ name, ...props }) => {
    const IconComponent = Icons[name];
    if (!IconComponent) {
        console.warn(`Icon "${name}" not found in Icons library.`);
        return null;
    }
    return html`<${IconComponent} ...${props} />`;
};
