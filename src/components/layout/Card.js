/**
 * Card Component
 * @author GeminiCLI exp-1206
 * @description 卡片容器組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'flat' | 'bordered' | 'shadow'} CardVariant
 */

/**
 * Card 組件
 * @param {Object} props
 * @param {string} [props.title] - 卡片標題
 * @param {any} [props.header] - 自訂標題區域
 * @param {any} [props.children] - 卡片內容
 * @param {any} [props.footer] - 卡片底部
 * @param {CardVariant} [props.variant='shadow'] - 卡片樣式
 * @param {boolean} [props.hoverable=false] - 是否有 hover 效果
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Card = ({
    title,
    header,
    children,
    footer,
    variant = 'shadow',
    hoverable = false,
    className = ''
}) => {
    const variantMap = {
        'flat': 'bg-gray-50',
        'bordered': 'bg-white border border-gray-200',
        'shadow': 'bg-white shadow-sm border border-gray-100'
    };

    const hoverClass = hoverable ? 'hover:shadow-md transition-shadow cursor-pointer' : '';

    return html`
        <div class="rounded-xl overflow-hidden ${variantMap[variant]} ${hoverClass} ${className}">
            ${header || title ? html`
                <div class="px-6 py-4 border-b border-gray-100">
                    ${header || html`<h3 class="text-lg font-semibold text-gray-800">${title}</h3>`}
                </div>
            ` : ''}

            <div class="p-6">
                ${children}
            </div>

            ${footer && html`
                <div class="px-6 py-4 bg-gray-50 border-t border-gray-100">
                    ${footer}
                </div>
            `}
        </div>
    `;
};
