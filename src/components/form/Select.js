/**
 * Select Component
 * @author GeminiCLI exp-1206
 * @description 下拉選單組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'sm' | 'md' | 'lg'} SelectSize
 */

/**
 * Select 組件
 * @param {Object} props
 * @param {string} [props.label] - 標籤文字
 * @param {string|string[]} [props.value=''] - 選中的值
 * @param {Function} [props.onChange] - 值變更事件
 * @param {string} [props.placeholder='Select...'] - 佔位符文字
 * @param {boolean} [props.multiple=false] - 是否多選
 * @param {SelectSize} [props.size='md'] - 大小
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.error=null] - 錯誤訊息
 * @param {any} [props.children] - Option 選項
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Select = ({
    label,
    value = '',
    onChange,
    placeholder = 'Select...',
    multiple = false,
    size = 'md',
    disabled = false,
    error = null,
    children,
    className = ''
}) => {
    // Size mapping
    const sizeMap = {
        'sm': 'h-8 px-2 text-xs',
        'md': 'h-10 px-3 text-sm',
        'lg': 'h-12 px-4 text-base'
    };

    const sizeClass = sizeMap[size] || sizeMap['md'];

    // Render children (Option components)
    const renderChildren = () => {
        if (!children) return null;
        const kids = Array.isArray(children) ? children.flat() : [children];
        return kids.map(child => {
            if (!child) return null;
            return html`
                <option value=${child.props.value} selected=${
                    multiple
                        ? (Array.isArray(value) && value.includes(child.props.value))
                        : value === child.props.value
                }>
                    ${child.props.children}
                </option>
            `;
        });
    };

    const handleChange = (e) => {
        if (multiple) {
            const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
            if (onChange) onChange(selected);
        } else {
            if (onChange) onChange(e.target.value);
        }
    };

    return html`
        <div class="flex flex-col space-y-1 ${className}">
            ${label && html`<label class="text-xs font-medium text-gray-500">${label}</label>`}

            <div class="relative">
                <select
                    class="w-full appearance-none bg-white border rounded-lg transition-colors disabled:bg-gray-100 disabled:text-gray-400 ${sizeClass} ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#3b82f6] focus:ring-[#3b82f6]'} focus:outline-none focus:ring-1 ${multiple ? '' : 'pr-8'}"
                    multiple=${multiple}
                    onChange=${handleChange}
                    disabled=${disabled}
                    value=${value}
                >
                    ${!multiple && html`<option value="" disabled selected=${!value}>${placeholder}</option>`}
                    ${renderChildren()}
                </select>

                <!-- Custom Arrow (only for single select) -->
                ${!multiple && html`
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </div>
                `}
            </div>

            ${error && html`<span class="text-xs text-red-500">${error}</span>`}
        </div>
    `;
};

/**
 * Option 組件 - 用於 Select 的選項
 * @param {Object} props
 * @param {string} props.value - 選項值
 * @param {any} props.children - 選項顯示文字
 */
export const Option = ({ value, children }) => {
    // This is a placeholder component, actual rendering is done by Select
    return html`<option value=${value}>${children}</option>`;
};
