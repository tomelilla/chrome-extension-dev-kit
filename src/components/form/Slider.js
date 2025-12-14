/**
 * Slider Component
 * @author GeminiCLI exp-1206
 * @description 範圍滑桿組件，帶進度條效果
 */

import { html } from '../../hooks/ui-base.js';

/**
 * @typedef {'sm' | 'md' | 'lg'} SliderSize
 */

/**
 * Slider 組件
 * @param {Object} props
 * @param {number} [props.value=50] - 當前值
 * @param {number} [props.min=0] - 最小值
 * @param {number} [props.max=100] - 最大值
 * @param {number} [props.step=1] - 步進值
 * @param {Function} [props.onChange] - 值變更事件
 * @param {string} [props.label] - 標籤文字
 * @param {boolean} [props.showValue=true] - 是否顯示數值
 * @param {string} [props.valueFormat='{value}'] - 數值格式（如 '{value}%', '{value}px'）
 * @param {SliderSize} [props.size='md'] - 大小
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.className=''] - 額外的 CSS 類名
 */
export const Slider = ({
    value = 50,
    min = 0,
    max = 100,
    step = 1,
    onChange,
    label,
    showValue = true,
    valueFormat = '{value}',
    size = 'md',
    disabled = false,
    className = ''
}) => {
    // Calculate percentage for progress fill
    const percentage = Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);

    // Format value display
    const formattedValue = valueFormat.replace('{value}', value);

    // Size mapping
    const sizeMap = {
        'sm': 'h-1',
        'md': 'h-1.5',
        'lg': 'h-2'
    };

    const trackHeight = sizeMap[size] || sizeMap['md'];

    const handleInput = (e) => {
        const newValue = parseFloat(e.target.value);
        if (onChange) onChange(newValue);
    };

    return html`
        <div class="flex flex-col space-y-2 ${className}">
            ${(label || showValue) && html`
                <div class="flex justify-between items-center">
                    ${label && html`<label class="text-sm font-medium text-gray-700">${label}</label>`}
                    ${showValue && html`
                        <span class="text-sm font-mono text-[#3b82f6] font-semibold">
                            ${formattedValue}
                        </span>
                    `}
                </div>
            `}

            <div class="relative w-full flex items-center">
                <!-- Track with Fill -->
                <div class="absolute w-full ${trackHeight} bg-gray-200 rounded-full overflow-hidden pointer-events-none">
                    <div
                        class="${trackHeight} bg-[#3b82f6] transition-all duration-150"
                        style="width: ${percentage}%"
                    ></div>
                </div>

                <!-- Native Input -->
                <input
                    type="range"
                    min=${min}
                    max=${max}
                    step=${step}
                    value=${value}
                    onInput=${handleInput}
                    disabled=${disabled}
                    class="w-full relative z-10 appearance-none bg-transparent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                           [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2
                           [&::-webkit-slider-thumb]:border-[#3b82f6] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer
                           [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform
                           [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full
                           [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#3b82f6]
                           [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                />
            </div>
        </div>
    `;
};
