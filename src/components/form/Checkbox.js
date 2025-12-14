/**
 * Checkbox Component
 * @author GeminiCLI exp-1206
 * @description 複選框組件
 */

import { html, useEffect, useRef } from '../../hooks/ui-base.js';
import { Icons, Icon } from '../media/Icons.js';

/**
 * Checkbox 組件
 * @param {Object} props
 * @param {boolean} [props.checked=false] - 是否選中
 * @param {boolean} [props.indeterminate=false] - 是否為不確定狀態
 * @param {Function} [props.onChange] - 變更事件 (checked: boolean) => void
 * @param {string} [props.label] - 標籤文字
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.className=''] - 額外樣式類
 * @param {string} [props.title] - Tooltip
 */
export const Checkbox = ({
    checked = false,
    indeterminate = false,
    onChange,
    label,
    disabled = false,
    className = '',
    title
}) => {
    const inputRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    const handleChange = (e) => {
        if (disabled) return;
        onChange && onChange(e.target.checked);
    };

    return html`
        <label
            class="inline-flex items-center gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}"
            title=${title}
        >
            <div class="relative flex items-center">
                <input
                    type="checkbox"
                    ref=${inputRef}
                    checked=${checked}
                    onChange=${handleChange}
                    disabled=${disabled}
                    class="
                        peer appearance-none w-5 h-5 border border-gray-300 rounded bg-white
                        checked:bg-blue-600 checked:border-blue-600
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
                        transition-all
                    "
                />

                <!-- Check Icon -->
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity text-white">
                    ${indeterminate
                        ? html`<${Icon} name="Minus" size=${14} stroke-width=${3} />`
                        : html`<${Icon} name="Check" size=${14} stroke-width=${3} />`
                    }
                </div>
            </div>

            ${label && html`
                <span class="text-sm text-gray-700 select-none">${label}</span>
            `}
        </label>
    `;
};
