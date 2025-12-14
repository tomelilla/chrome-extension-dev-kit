/**
 * Radio & RadioGroup Component
 * @author GeminiCLI exp-1206
 * @description 單選按鈕組件
 */

import { html } from '../../hooks/ui-base.js';

/**
 * Radio 組件
 * @param {Object} props
 * @param {string} props.value - 選項值
 * @param {boolean} [props.checked=false] - 是否選中
 * @param {Function} [props.onChange] - 變更事件
 * @param {boolean} [props.disabled=false] - 是否禁用
 * @param {string} [props.name] - 原生 name 屬性
 * @param {string} [props.label] - 標籤文字
 * @param {any} [props.children] - 內容（可取代 label）
 * @param {string} [props.className=''] - 額外樣式類
 */
export const Radio = ({
    value,
    checked,
    onChange,
    disabled = false,
    name,
    label,
    children,
    className = ''
}) => {
    return html`
        <label class="inline-flex items-center cursor-pointer gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}">
            <div class="relative flex items-center">
                <input
                    type="radio"
                    name=${name}
                    value=${value}
                    checked=${checked}
                    onChange=${(e) => onChange && onChange(e.target.value)}
                    disabled=${disabled}
                    class="peer appearance-none w-5 h-5 border border-gray-300 rounded-full bg-white checked:border-[#3b82f6] checked:bg-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-1 transition-all"
                />
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">
                    <svg class="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="8" />
                    </svg>
                </div>
            </div>
            <span class="text-sm text-gray-700">${children || label}</span>
        </label>
    `;
};

/**
 * RadioGroup 組件
 * @param {Object} props
 * @param {string} [props.label] - 群組標題
 * @param {string} props.value - 當前選中的值
 * @param {Function} props.onChange - 變更事件
 * @param {Array<{label: string, value: string, disabled?: boolean}>} [props.options] - 選項數據（可選）
 * @param {string} [props.name] - 群組名稱
 * @param {boolean} [props.inline=false] - 是否水平排列
 * @param {any} [props.children] - 子組件（使用 Radio 時）
 * @param {string} [props.className=''] - 額外樣式類
 */
export const RadioGroup = ({
    label,
    value,
    onChange,
    options,
    name = `radio-group-${Math.random().toString(36).substr(2, 9)}`,
    inline = false,
    children,
    className = ''
}) => {
    // 渲染選項的方法：優先使用 options 數據，否則渲染 children
    const renderContent = () => {
        if (options && options.length > 0) {
            return options.map(opt => html`
                <${Radio}
                    key=${opt.value}
                    name=${name}
                    value=${opt.value}
                    label=${opt.label}
                    disabled=${opt.disabled}
                    checked=${value === opt.value}
                    onChange=${onChange}
                />
            `);
        }

        // 如果是 children，這裡比較 tricky，因為無法在 Preact+HTM 中用 cloneElement 注入 props
        // 所以在使用 children 時，必須手動傳遞 checked, onChange, name
        // 或者我們可以嘗試這裡做一層封裝，但為了簡單起見，建議使用 options 模式，
        // 或者在 consumer 層自行控制 Radio 的 props
        return children;
    };

    return html`
        <div class="${className}" role="radiogroup">
            ${label && html`<div class="mb-2 text-sm font-semibold text-gray-700">${label}</div>`}
            <div class="flex ${inline ? 'flex-row gap-4' : 'flex-col gap-2'}">
                ${renderContent()}
            </div>
        </div>
    `;
};
