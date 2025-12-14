/**
 * Divider Component
 * @author GeminiCLI exp-1206
 * @description 分隔線組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'horizontal' | 'vertical'} DividerOrientation
 */

/**
 * Divider 組件
 * @param {Object} props
 * @param {DividerOrientation} [props.orientation='horizontal'] - 方向
 * @param {string} [props.label] - 分隔線文字
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Divider = ({
    orientation = 'horizontal',
    label,
    className = ''
}) => {
    if (orientation === 'vertical') {
        return html`
            <div class="inline-block h-full w-px bg-gray-200 ${className}"></div>
        `;
    }

    // Horizontal divider
    if (label) {
        return html`
            <div class="relative flex items-center ${className}">
                <div class="flex-grow border-t border-gray-200"></div>
                <span class="flex-shrink mx-4 text-sm text-gray-500">${label}</span>
                <div class="flex-grow border-t border-gray-200"></div>
            </div>
        `;
    }

    return html`
        <hr class="border-t border-gray-200 ${className}" />
    `;
};
