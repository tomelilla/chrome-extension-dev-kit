/**
 * DropZone Component
 * @author GeminiCLI exp-1206
 * @description 檔案拖放上傳區域
 */

import { html, useState, useRef } from '../../hooks/ui-base.js';
import { Button } from '../base/Button.js';

/**
 * DropZone 組件
 * @param {Object} props
 * @param {Function} props.onFileSelect - 檔案選中回調 (File | File[])
 * @param {string} [props.accept='image/*'] - 接受的檔案類型
 * @param {string} [props.title='Upload File'] - 標題
 * @param {string} [props.subtitle='Drag & drop or click to select'] - 副標題
 * @param {string} [props.buttonText='Select File'] - 按鈕文字
 * @param {boolean} [props.isLoading=false] - 載入中狀態
 * @param {boolean} [props.multiple=false] - 是否多選
 * @param {boolean} [props.hideDefaultContent=false] - 是否隱藏預設內容
 * @param {any} [props.children] - 自訂內容
 * @param {string} [props.className=''] - 額外樣式類
 */
export const DropZone = ({
    onFileSelect,
    accept = 'image/*',
    title = 'Upload File',
    subtitle = 'Drag & drop or click to select',
    buttonText = 'Select File',
    isLoading = false,
    multiple = false,
    hideDefaultContent = false,
    children,
    className = ''
}) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef(null);

    const handleFile = (files) => {
        if (!files || files.length === 0) return;

        if (onFileSelect) {
            if (multiple) {
                onFileSelect(Array.from(files));
            } else {
                onFileSelect(files[0]);
            }
        }
    };

    const onDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const onDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        const files = e.dataTransfer.files;
        handleFile(files);
    };

    const handleFileInputChange = (e) => {
        const files = e.target.files;
        handleFile(files);
        // Reset input so same file can be selected again if needed
        e.target.value = '';
    };

    // Upload Icon SVG
    const UploadIcon = html`
        <svg class="w-12 h-12 text-[#3b82f6]/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
    `;

    return html`
        <div
            class="relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-all cursor-pointer bg-white ${className}
                ${isDragOver ? 'border-[#3b82f6] bg-blue-50' : 'border-gray-300 hover:border-[#3b82f6] hover:bg-gray-50'}
                ${isLoading ? 'opacity-50 pointer-events-none' : ''}"
            onDragOver=${onDragOver}
            onDragLeave=${onDragLeave}
            onDrop=${onDrop}
            onClick=${() => fileInputRef.current?.click()}
        >
            ${hideDefaultContent
                ? children
                : html`
                    ${UploadIcon}

                    <p class="text-lg font-medium text-gray-700 mb-1">
                        ${title}
                    </p>
                    <p class="text-sm text-gray-400 mb-4">
                        ${subtitle}
                    </p>

                    <${Button}
                        variant="primary"
                        isLoading=${isLoading}
                        onClick=${(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                        }}
                    >
                        ${buttonText}
                    </${Button}>
                `
            }

            <input
                type="file"
                ref=${fileInputRef}
                class="hidden"
                accept=${accept}
                multiple=${multiple}
                onChange=${handleFileInputChange}
            />
        </div>
    `;
};
