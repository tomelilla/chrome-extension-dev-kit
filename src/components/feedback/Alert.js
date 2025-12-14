/**
 * Alert Component
 * @author GeminiCLI exp-1206
 * @description 靜態提示框組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'primary' | 'success' | 'warning' | 'danger' | 'neutral'} AlertVariant
 */

/**
 * @typedef {'soft' | 'outline'} AlertStyleType
 */

/**
 * Alert 組件
 * @param {Object} props
 * @param {AlertVariant} [props.variant='primary'] - 樣式變體
 * @param {AlertStyleType} [props.styleType='soft'] - 顯示風格
 * @param {boolean} [props.open=true] - 是否顯示
 * @param {string} [props.title] - 標題（選填）
 * @param {any} [props.children] - 內容
 * @param {boolean} [props.closable=false] - 是否可關閉（僅影響 UI 顯示關閉按鈕，需配合 onClose）
 * @param {Function} [props.onClose] - 關閉時的回調
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Alert = ({
    variant = 'primary',
    styleType = 'soft',
    open = true,
    title,
    children,
    closable = false,
    onClose,
    className = ''
}) => {
    if (!open) return null;

    // 定義基礎顏色映射
    const colors = {
        primary: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200', icon: 'text-blue-500', outlineBorder: 'border-blue-500' },
        success: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200', icon: 'text-green-500', outlineBorder: 'border-green-500' },
        warning: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-200', icon: 'text-yellow-500', outlineBorder: 'border-yellow-500' },
        danger: { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200', icon: 'text-red-500', outlineBorder: 'border-red-500' },
        neutral: { bg: 'bg-gray-50', text: 'text-gray-800', border: 'border-gray-200', icon: 'text-gray-500', outlineBorder: 'border-gray-500' }
    };

    const icons = {
        primary: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
        success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        warning: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
        danger: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
        neutral: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    };

    const c = colors[variant] || colors.primary;
    const iconPath = icons[variant] || icons.primary;

    // 根據 styleType 決定樣式類別
    let containerClass = '';

    if (styleType === 'outline') {
        // Outline 風格：白底、左側粗邊框、陰影
        containerClass = `bg-white border-l-4 ${c.outlineBorder} shadow-sm text-gray-800`;
    } else {
        // Soft 風格 (預設)：淺色背景、全邊框
        containerClass = `${c.bg} border ${c.border} ${c.text}`;
    }

    return html`
        <div class="rounded-lg p-4 flex gap-3 ${containerClass} ${className}" role="alert">
            <div class="flex-shrink-0">
                <svg class="h-5 w-5 ${c.icon}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}" />
                </svg>
            </div>
            <div class="flex-1 text-sm">
                ${title && html`<h4 class="font-medium mb-1">${title}</h4>`}
                <div>${children}</div>
            </div>
            ${closable && html`
                <button
                    type="button"
                    class="flex-shrink-0 -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-colors"
                    onClick=${onClose}
                >
                    <span class="sr-only">Dismiss</span>
                    <svg class="h-5 w-5 opacity-60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </button>
            `}
        </div>
    `;
};
