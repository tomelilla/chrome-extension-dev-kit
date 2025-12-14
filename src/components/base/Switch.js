/**
 * Switch Component
 * @author GeminiCLI exp-1206
 * @description 開關組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'sm' | 'md' | 'lg'} SwitchSize
 */

/**
 * Switch 組件
 * @param {Object} props
 * @param {boolean} props.checked - 是否選中
 * @param {Function} props.onChange - 變更事件
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {any} [props.children] - 標籤文字
 * @param {SwitchSize} [props.size='md'] - 大小
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Switch = ({
    checked,
    onChange,
    disabled = false,
    children,
    size = 'md',
    className = ''
}) => {
    const containerClass = 'inline-flex items-center cursor-pointer';

    // Toggle Track
    const trackBase = "relative inline-flex items-center rounded-full transition-colors border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3b82f6]";

    const trackSizeMap = {
        'sm': 'h-4 w-7',
        'md': 'h-6 w-11',
        'lg': 'h-7 w-14'
    };

    const trackSize = trackSizeMap[size] || trackSizeMap['md'];
    const trackColor = checked ? 'bg-[#3b82f6]' : 'bg-gray-200';

    // Toggle Thumb
    const thumbBase = "inline-block rounded-full bg-white shadow transform ring-0 transition-transform ease-in-out duration-200";

    const thumbSizeMap = {
        'sm': 'h-3 w-3',
        'md': 'h-5 w-5',
        'lg': 'h-6 w-6'
    };

    const thumbTranslateMap = {
        'sm': checked ? 'translate-x-3' : 'translate-x-0',
        'md': checked ? 'translate-x-5' : 'translate-x-0',
        'lg': checked ? 'translate-x-7' : 'translate-x-0'
    };

    const thumbSize = thumbSizeMap[size] || thumbSizeMap['md'];
    const thumbTranslate = thumbTranslateMap[size] || thumbTranslateMap['md'];

    return html`
        <label class="${containerClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}">
            <input
                type="checkbox"
                class="hidden"
                checked=${checked}
                onChange=${onChange}
                disabled=${disabled}
            />
            <span class="${trackBase} ${trackSize} ${trackColor}">
                <span class="${thumbBase} ${thumbSize} ${thumbTranslate}"></span>
            </span>
            ${children && html`<span class="ml-2 text-sm text-gray-700 select-none">${children}</span>`}
        </label>
    `;
};
