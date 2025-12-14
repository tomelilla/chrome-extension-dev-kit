/**
 * Textarea Component
 * @author GeminiCLI exp-1206
 * @description 文字區域組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'none' | 'vertical' | 'auto'} ResizeMode
 * @typedef {'sm' | 'md' | 'lg'} TextareaSize
 */

/**
 * Textarea 組件
 * @param {Object} props
 * @param {string} [props.label] - 標籤文字
 * @param {string} [props.value=''] - 文字內容
 * @param {Function} [props.onChange] - 值變更事件
 * @param {Function} [props.onInput] - 輸入事件
 * @param {string} [props.placeholder=''] - 佔位符文字
 * @param {number} [props.rows=4] - 行數
 * @param {ResizeMode} [props.resize='vertical'] - 調整大小模式
 * @param {TextareaSize} [props.size='md'] - 大小
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.error=null] - 錯誤訊息
 * @param {string} [props.className=''] - 額外的 CSS 類名
 * @param {Object} [props.style={}] - 額外的樣式
 */
export const Textarea = ({
    label,
    value = '',
    onChange,
    onInput,
    placeholder = '',
    rows = 4,
    resize = 'vertical',
    size = 'md',
    disabled = false,
    error = null,
    className = '',
    style = {}
}) => {
    const baseClass = "w-full border rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 transition-colors disabled:bg-gray-100 disabled:text-gray-400";

    const resizeMap = {
        'none': 'resize-none',
        'vertical': 'resize-y',
        'auto': ''
    };

    const sizeMap = {
        'sm': 'text-xs p-2',
        'md': 'text-sm p-3',
        'lg': 'text-base p-4'
    };

    const resizeClass = resizeMap[resize] || resizeMap['vertical'];
    const sizeClass = sizeMap[size] || sizeMap['md'];

    // Ensure rows is a number
    const numRows = typeof rows === 'string' ? parseInt(rows, 10) : rows;

    // Handle input change
    const handleInput = (e) => {
        const newValue = e.target.value;
        if (onInput) onInput(e);
        if (onChange) onChange(newValue);
    };

    return html`
        <div class="flex flex-col space-y-1 ${className}">
            ${label && html`<label class="text-xs font-medium text-gray-500">${label}</label>`}
            <textarea
                class="${baseClass} ${resizeClass} ${sizeClass} ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#3b82f6] focus:ring-[#3b82f6]'}"
                style=${style}
                rows=${numRows}
                placeholder=${placeholder}
                value=${value}
                onInput=${handleInput}
                disabled=${disabled}
            ></textarea>
            ${error && html`<span class="text-xs text-red-500">${error}</span>`}
        </div>
    `;
};
