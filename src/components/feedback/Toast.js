/**
 * Toast Component & Manager
 * @author GeminiCLI exp-1206
 * @description 浮動通知系統
 */

import { html, useState, useEffect } from '../../hooks/ui-base.js';

// 用於生成唯一 ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// 自定義事件名稱
const TOAST_EVENT = 'ui-kit:toast';

/**
 * 觸發 Toast 通知
 * @param {string} message - 通知內容
 * @param {'success'|'error'|'info'|'warning'} [variant='info'] - 類型
 * @param {number} [duration=3000] - 顯示時間 (ms)
 */
export const toast = (message, variant = 'info', duration = 3000) => {
    const event = new CustomEvent(TOAST_EVENT, {
        detail: { id: generateId(), message, variant, duration }
    });
    window.dispatchEvent(event);
};

// 便捷方法
toast.success = (msg, duration) => toast(msg, 'success', duration);
toast.error = (msg, duration) => toast(msg, 'error', duration);
toast.info = (msg, duration) => toast(msg, 'info', duration);
toast.warning = (msg, duration) => toast(msg, 'warning', duration);

/**
 * ToastContainer 組件 - 需要放在 App 的頂層
 */
export const ToastContainer = () => {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        const handleToast = (e) => {
            const { id, message, variant, duration } = e.detail;
            setToasts(prev => [...prev, { id, message, variant }]);

            // 自動移除
            if (duration > 0) {
                setTimeout(() => {
                    removeToast(id);
                }, duration);
            }
        };

        window.addEventListener(TOAST_EVENT, handleToast);
        return () => window.removeEventListener(TOAST_EVENT, handleToast);
    }, []);

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return html`
        <div class="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
            ${toasts.map(t => html`
                <div
                    key=${t.id}
                    class="pointer-events-auto min-w-[300px] max-w-md shadow-lg rounded-lg overflow-hidden animate-slideInRight transition-all duration-300 transform"
                >
                    <${ToastItem}
                        message=${t.message}
                        variant=${t.variant}
                        onClose=${() => removeToast(t.id)}
                    />
                </div>
            `)}
        </div>
    `;
};

/**
 * 單個 Toast 項目
 */
const ToastItem = ({ message, variant, onClose }) => {
    const styles = {
        success: { bg: 'bg-white', border: 'border-l-4 border-green-500', icon: 'text-green-500', iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
        error: { bg: 'bg-white', border: 'border-l-4 border-red-500', icon: 'text-red-500', iconPath: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z' },
        warning: { bg: 'bg-white', border: 'border-l-4 border-yellow-500', icon: 'text-yellow-500', iconPath: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
        info: { bg: 'bg-white', border: 'border-l-4 border-blue-500', icon: 'text-blue-500', iconPath: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
    };

    const style = styles[variant] || styles.info;

    return html`
        <div class="${style.bg} ${style.border} p-4 flex items-start gap-3">
            <svg class="w-6 h-6 ${style.icon} flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${style.iconPath}" />
            </svg>
            <div class="flex-1 text-sm font-medium text-gray-800 pt-0.5">
                ${message}
            </div>
            <button
                onClick=${onClose}
                class="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
            >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    `;
};
