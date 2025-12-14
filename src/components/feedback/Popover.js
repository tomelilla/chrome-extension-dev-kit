/**
 * Popover Component
 * @author GeminiCLI exp-1206
 * @description 氣泡彈出框組件
 */

import { html, useEffect, useState, useRef } from '../../hooks/ui-base.js';

/**
 * Popover 組件
 * @param {Object} props
 * @param {any} props.trigger - 觸發元素（點擊時顯示）
 * @param {any} props.content - 彈出內容
 * @param {'top'|'bottom'|'left'|'right'} [props.position='bottom'] - 彈出位置
 * @param {boolean} [props.defaultOpen=false] - 預設是否開啟
 * @param {string} [props.className=''] - 觸發器容器樣式
 */
export const Popover = ({
    trigger,
    content,
    position = 'bottom',
    defaultOpen = false,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const toggle = () => setIsOpen(!isOpen);

    // 計算位置樣式
    const getPositionStyles = () => {
        const base = "absolute z-50 min-w-[200px] bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 animate-fadeIn p-4";
        switch (position) {
            case 'top':
                return `${base} bottom-full left-1/2 -translate-x-1/2 mb-2`;
            case 'left':
                return `${base} right-full top-1/2 -translate-y-1/2 mr-2`;
            case 'right':
                return `${base} left-full top-1/2 -translate-y-1/2 ml-2`;
            case 'bottom':
            default:
                return `${base} top-full left-1/2 -translate-x-1/2 mt-2`;
        }
    };

    return html`
        <div class="relative inline-block ${className}" ref=${containerRef}>
            <div onClick=${toggle} class="cursor-pointer">
                ${trigger}
            </div>

            ${isOpen && html`
                <div class="${getPositionStyles()}">
                    ${content}
                </div>
            `}
        </div>
    `;
};
