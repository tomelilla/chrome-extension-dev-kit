/**
 * Button Component
 * @author GeminiCLI exp-1206
 * @description 按鈕組件，整合 image-toolkit 和 prompt-slot 的特性
 */

import { html, h } from '../../hooks/ui-base.js';

/**
 * @typedef {'primary' | 'secondary' | 'success' | 'danger' | 'ghost' | 'text' | 'icon'} ButtonVariant
 * @typedef {'sm' | 'md' | 'lg'} ButtonSize
 */

/**
 * Button 組件
 * @param {Object} props
 * @param {any} props.children - 按鈕內容
 * @param {Function} [props.onClick] - 點擊事件
 * @param {ButtonVariant} [props.variant='primary'] - 按鈕樣式變體
 * @param {ButtonSize} [props.size='md'] - 按鈕大小
 * @param {boolean} [props.circle=false] - 是否為圓形按鈕
 * @param {boolean} [props.outline=false] - 是否為外框樣式
 * @param {boolean} [props.fullWidth=false] - 是否全寬
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.className=''] - 額外的 CSS 類名
 * @param {string} [props.title=''] - 提示文字
 */
export const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    circle = false,
    outline = false,
    fullWidth = false,
    disabled = false,
    className = '',
    title = '',
    ...props
}) => {
    const baseClass = "inline-flex items-center justify-center border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";

    // Size styles
    const sizeMap = {
        'sm': circle ? 'w-8 h-8 p-0' : 'px-3 py-1 text-xs',
        'md': circle ? 'w-10 h-10 p-0' : 'px-4 py-2 text-sm',
        'lg': circle ? 'w-12 h-12 p-0' : 'px-6 py-3 text-base'
    };

    // Shape
    const shapeClass = circle ? 'rounded-full' : 'rounded-lg';

    // Variant styles
    let variantClass = '';

    if (outline) {
        // Outline variants
        const outlineMap = {
            'primary': 'bg-transparent border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white focus:ring-[#3b82f6]',
            'secondary': 'bg-transparent border-gray-400 text-gray-600 hover:bg-gray-100 hover:text-gray-800 focus:ring-gray-400',
            'success': 'bg-transparent border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e] hover:text-white focus:ring-[#22c55e]',
            'danger': 'bg-transparent border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444] hover:text-white focus:ring-[#ef4444]',
            'ghost': 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300',
            'text': 'bg-transparent border-transparent text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline focus:ring-gray-300',
            'icon': 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300'
        };
        variantClass = outlineMap[variant] || outlineMap['primary'];
    } else {
        // Solid variants
        const solidMap = {
            'primary': 'bg-[#3b82f6] hover:bg-[#2563eb] text-white border-transparent focus:ring-[#3b82f6]',
            'secondary': 'bg-gray-200 hover:bg-gray-300 text-gray-800 border-gray-300 focus:ring-gray-400',
            'success': 'bg-[#22c55e] hover:bg-[#16a34a] text-white border-transparent focus:ring-[#22c55e]',
            'danger': 'bg-[#ef4444] hover:bg-[#dc2626] text-white border-transparent focus:ring-[#ef4444]',
            'ghost': 'bg-transparent hover:bg-gray-100 text-gray-600 border-transparent focus:ring-gray-300',
            'text': 'bg-transparent text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline border-transparent p-0 focus:ring-gray-300',
            'icon': 'bg-transparent hover:bg-gray-100 text-gray-600 border-transparent focus:ring-gray-300'
        };
        variantClass = solidMap[variant] || solidMap['primary'];
    }

    // Width class
    const widthClass = fullWidth ? 'w-full' : '';

    return html`
        <button
            type="button"
            class="${baseClass} ${sizeMap[size]} ${shapeClass} ${variantClass} ${widthClass} ${className}"
            onClick=${onClick}
            disabled=${disabled}
            title=${title}
            ...${props}
        >
            ${children}
        </button>
    `;
};

/**
 * ButtonGroup 組件 - 將多個按鈕組合在一起
 * @param {Object} props
 * @param {any} props.children - 按鈕列表
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const ButtonGroup = ({ children, className = '' }) => {
    // Ensure children is an array
    const childArray = Array.isArray(children) ? children : [children];

    return html`
        <div class="inline-flex rounded-md shadow-sm isolate ${className}">
            ${childArray.map((child, index) => {
                if (!child) return null;
                const isFirst = index === 0;
                const isLast = index === childArray.length - 1;

                let groupClasses = "relative focus:z-10 ";
                if (!isFirst) groupClasses += "rounded-l-none ";
                else groupClasses += "rounded-l-md ";

                if (!isLast) groupClasses += "rounded-r-none -mr-px ";
                else groupClasses += "rounded-r-md ";

                // Clone element with new classes
                const newClassName = (child.props.className || '') + " " + groupClasses;

                return h(child.type, { ...child.props, className: newClassName });
            })}
        </div>
    `;
};
