/**
 * ColorPalette Component
 * @author GeminiCLI exp-1206
 * @description 顏色選擇器組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * ColorPalette 組件
 * @param {Object} props
 * @param {string[]} [props.colors] - 自訂顏色列表
 * @param {string} props.selectedColor - 當前選中的顏色
 * @param {Function} props.onChange - 顏色變更事件
 * @param {string} [props.className=''] - 額外樣式類
 */
export const ColorPalette = ({
    colors = [
        '#EF4444', // Red
        '#F97316', // Orange
        '#F59E0B', // Amber
        '#10B981', // Emerald
        '#3B82F6', // Blue
        '#6366F1', // Indigo
        '#8B5CF6', // Violet
        '#EC4899', // Pink
        '#FFFFFF', // White
        '#9CA3AF', // Gray
        '#000000'  // Black
    ],
    selectedColor,
    onChange,
    className = ''
}) => {
    return html`
        <div class="flex flex-wrap gap-2 ${className}">
            ${colors.map(color => {
                const isSelected = selectedColor === color;
                // Determine border color for contrast (especially white)
                const isWhite = color.toLowerCase() === '#ffffff';
                const borderColor = isWhite ? 'border-gray-200' : 'border-transparent';

                return html`
                    <button
                        type="button"
                        class="
                            w-8 h-8 rounded-full border-2 focus:outline-none transition-transform hover:scale-110 shadow-sm
                            ${isSelected ? 'ring-2 ring-offset-2 ring-[#3b82f6] scale-110' : ''}
                            ${borderColor}
                        "
                        style="background-color: ${color};"
                        onClick=${() => onChange(color)}
                        title=${color}
                        aria-label="Select color ${color}"
                    >
                        ${isSelected && html`
                            <span class="flex items-center justify-center w-full h-full">
                                <svg class="w-4 h-4 ${isWhite ? 'text-gray-600' : 'text-white'}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </span>
                        `}
                    </button>
                `;
            })}
        </div>
    `;
};
