/**
 * Dialog Component
 * @author GeminiCLI exp-1206
 * @description 模態對話框組件
 */

import { html } from '../../hooks/ui-base.js';
import { Button } from '../base/Button.js';

/**
 * @typedef {'sm' | 'md' | 'lg' | 'xl' | '2xl'} DialogSize
 */

/**
 * Dialog 組件
 * @param {Object} props
 * @param {boolean} [props.isOpen=false] - 是否打開
 * @param {Function} [props.onClose] - 關閉事件
 * @param {string} [props.title] - 標題
 * @param {string} [props.icon] - 標題圖示（emoji）
 * @param {any} [props.children] - 內容
 * @param {any} [props.footer] - 自訂底部內容
 * @param {DialogSize} [props.size='md'] - 對話框大小
 * @param {boolean} [props.showCloseButton=true] - 是否顯示關閉按鈕
 * @param {boolean} [props.closeOnBackdropClick=true] - 點擊背景是否關閉
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Dialog = ({
    isOpen = false,
    onClose,
    title,
    icon,
    children,
    footer,
    size = 'md',
    showCloseButton = true,
    closeOnBackdropClick = true,
    className = ''
}) => {
    if (!isOpen) return null;

    const sizeClasses = {
        'sm': 'max-w-sm',
        'md': 'max-w-md',
        'lg': 'max-w-lg',
        'xl': 'max-w-xl',
        '2xl': 'max-w-2xl'
    };

    const handleBackdropClick = () => {
        if (closeOnBackdropClick && onClose) {
            onClose();
        }
    };

    return html`
        <!-- Backdrop -->
        <div
            class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn"
            onClick=${handleBackdropClick}
        >
            <!-- Dialog -->
            <div
                class="bg-white rounded-xl shadow-2xl w-full ${sizeClasses[size]} overflow-hidden ${className}"
                onClick=${(e) => e.stopPropagation()}
            >
                <!-- Header -->
                ${title && html`
                    <div class="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white px-6 py-4 flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            ${icon && html`<span class="text-2xl">${icon}</span>`}
                            <h2 class="text-xl font-bold">${title}</h2>
                        </div>
                        ${showCloseButton && html`
                            <button
                                class="text-white/80 hover:text-white text-2xl leading-none transition-colors w-8 h-8 flex items-center justify-center rounded hover:bg-white/10"
                                onClick=${onClose}
                                aria-label="Close"
                            >×</button>
                        `}
                    </div>
                `}

                <!-- Content -->
                <div class="p-6">
                    ${children}
                </div>

                <!-- Footer -->
                ${footer ? html`
                    <div class="px-6 py-4 bg-gray-50 border-t flex justify-end gap-2">
                        ${footer}
                    </div>
                ` : onClose && html`
                    <div class="px-6 py-4 bg-gray-50 border-t flex justify-end">
                        <${Button} variant="secondary" onClick=${onClose}>
                            Close
                        </${Button}>
                    </div>
                `}
            </div>
        </div>
    `;
};
