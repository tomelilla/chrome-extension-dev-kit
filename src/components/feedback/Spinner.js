/**
 * Spinner Component
 * @author GeminiCLI exp-1206
 * @description 載入動畫組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'sm' | 'md' | 'lg' | 'xl'} SpinnerSize
 * @typedef {'primary' | 'secondary' | 'white'} SpinnerVariant
 */

/**
 * Spinner 組件
 * @param {Object} props
 * @param {SpinnerSize} [props.size='md'] - 大小
 * @param {SpinnerVariant} [props.variant='primary'] - 顏色變體
 * @param {string} [props.label] - 載入文字
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Spinner = ({
    size = 'md',
    variant = 'primary',
    label,
    className = ''
}) => {
    const sizeMap = {
        'sm': 'w-4 h-4 border-2',
        'md': 'w-8 h-8 border-2',
        'lg': 'w-12 h-12 border-3',
        'xl': 'w-16 h-16 border-4'
    };

    const variantMap = {
        'primary': 'border-[#3b82f6] border-t-transparent',
        'secondary': 'border-gray-400 border-t-transparent',
        'white': 'border-white border-t-transparent'
    };

    const spinnerClass = `${sizeMap[size]} ${variantMap[variant]} rounded-full animate-spin`;

    return html`
        <div class="flex flex-col items-center justify-center gap-2 ${className}">
            <div class="${spinnerClass}"></div>
            ${label && html`<span class="text-sm text-gray-600">${label}</span>`}
        </div>
    `;
};

/**
 * LoadingOverlay 組件 - 全屏載入遮罩
 * @param {Object} props
 * @param {boolean} [props.isLoading=false] - 是否顯示
 * @param {string} [props.label='Loading...'] - 載入文字
 */
export const LoadingOverlay = ({
    isLoading = false,
    label = 'Loading...'
}) => {
    if (!isLoading) return null;

    return html`
        <div class="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
            <div class="bg-white rounded-xl shadow-2xl p-8">
                <${Spinner} size="lg" label=${label} />
            </div>
        </div>
    `;
};
