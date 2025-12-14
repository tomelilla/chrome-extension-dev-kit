/**
 * Input Component
 * @author GeminiCLI exp-1206
 * @description 輸入框組件，整合 image-toolkit 和 prompt-slot 的特性
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'text' | 'number' | 'email' | 'password' | 'url'} InputType
 * @typedef {'sm' | 'md' | 'lg'} InputSize
 */

/**
 * Input 組件
 * @param {Object} props
 * @param {string} [props.label] - 標籤文字
 * @param {InputType} [props.type='text'] - 輸入類型
 * @param {string} [props.value=''] - 輸入值
 * @param {Function} [props.onChange] - 值變更事件
 * @param {Function} [props.onInput] - 輸入事件
 * @param {string} [props.placeholder=''] - 佔位符文字
 * @param {InputSize} [props.size='md'] - 輸入框大小
 * @param {boolean} [props.clearable=false] - 是否顯示清除按鈕
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.error=null] - 錯誤訊息
 * @param {string} [props.inputSuffix=null] - 輸入框後綴（如 "px", "%"）
 * @param {any} [props.prefix=null] - 前綴圖示或內容
 * @param {number} [props.min] - 最小值（type=number）
 * @param {number} [props.max] - 最大值（type=number）
 * @param {number} [props.step] - 步進值（type=number）
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Input = ({
    label,
    type = 'text',
    value = '',
    onChange,
    onInput,
    placeholder = '',
    size = 'md',
    clearable = false,
    disabled = false,
    error = null,
    inputSuffix = null,
    prefix = null,
    min,
    max,
    step,
    className = '',
    children
}) => {
    // Extract prefix from children if exists (for compatibility with prompt-slot style)
    let prefixContent = prefix;
    if (!prefixContent && children) {
        const childArray = Array.isArray(children) ? children : [children];
        childArray.forEach(child => {
            if (child && child.props && child.props.slot === 'prefix') {
                prefixContent = child;
            }
        });
    }

    // Size mapping
    const sizeMap = {
        'sm': 'h-8 px-2 text-xs',
        'md': 'h-10 px-3 text-sm',
        'lg': 'h-12 px-4 text-base'
    };

    const sizeClass = sizeMap[size] || sizeMap['md'];
    const paddingLeft = prefixContent ? 'pl-10' : '';
    const paddingRight = (clearable && value) || inputSuffix ? 'pr-10' : '';

    // Handle input change
    const handleInput = (e) => {
        const newValue = e.target.value;
        if (onInput) onInput(e);
        if (onChange) onChange(newValue);
    };

    // Handle clear
    const handleClear = () => {
        if (onChange) onChange('');
        if (onInput) onInput({ target: { value: '' } });
    };

    return html`
        <div class="flex flex-col space-y-1 ${className}">
            ${label && html`<label class="text-xs font-medium text-gray-500">${label}</label>`}
            <div class="relative">
                ${prefixContent && html`
                    <div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                        ${prefixContent}
                    </div>
                `}

                <input
                    type=${type}
                    value=${value}
                    onInput=${handleInput}
                    placeholder=${placeholder}
                    min=${min}
                    max=${max}
                    step=${step}
                    disabled=${disabled}
                    class="w-full border rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 transition-colors disabled:bg-gray-100 disabled:text-gray-400 ${sizeClass} ${paddingLeft} ${paddingRight} ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#3b82f6] focus:ring-[#3b82f6]'}"
                />

                ${inputSuffix && html`
                    <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span class="text-gray-400 text-xs">${inputSuffix}</span>
                    </div>
                `}

                ${clearable && value && !inputSuffix ? html`
                    <button
                        type="button"
                        class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none p-1 rounded hover:bg-gray-100"
                        onClick=${handleClear}
                    >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                ` : ''}
            </div>
            ${error && html`<span class="text-xs text-red-500">${error}</span>`}
        </div>
    `;
};
