/**
 * Theme Configuration
 * @author GeminiCLI exp-1206
 * @description 統一的主題設定與色彩管理
 */

/**
 * 主題色彩定義
 * 使用 CSS 變數名稱作為 key，方便與 Tailwind 整合
 */
export const colors = {
    // Primary Colors
    primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
    },
    // Semantic Colors
    success: {
        DEFAULT: '#22c55e',
        hover: '#16a34a',
    },
    danger: {
        DEFAULT: '#ef4444',
        hover: '#dc2626',
    },
    warning: {
        DEFAULT: '#f59e0b',
        hover: '#d97706',
    },
    info: {
        DEFAULT: '#0ea5e9',
        hover: '#0284c7',
    },
    // Neutral Colors
    gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
    }
};

/**
 * 間距系統
 */
export const spacing = {
    xs: '0.25rem',  // 4px
    sm: '0.5rem',   // 8px
    md: '1rem',     // 16px
    lg: '1.5rem',   // 24px
    xl: '2rem',     // 32px
    '2xl': '3rem',  // 48px
};

/**
 * 圓角系統
 */
export const borderRadius = {
    none: '0',
    sm: '0.125rem',   // 2px
    DEFAULT: '0.25rem', // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    '2xl': '1rem',    // 16px
    full: '9999px',
};

/**
 * 陰影系統
 */
export const shadows = {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
};

/**
 * 字體系統
 */
export const typography = {
    fontFamily: {
        sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
    fontSize: {
        xs: '0.75rem',    // 12px
        sm: '0.875rem',   // 14px
        base: '1rem',     // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
    },
};

/**
 * 將主題注入到 DOM 中（作為 CSS 變數）
 */
export function injectTheme() {
    const root = document.documentElement;

    // 注入主色
    Object.entries(colors.primary).forEach(([key, value]) => {
        root.style.setProperty(`--color-primary-${key}`, value);
    });

    // 注入語義色
    root.style.setProperty('--color-success', colors.success.DEFAULT);
    root.style.setProperty('--color-success-hover', colors.success.hover);
    root.style.setProperty('--color-danger', colors.danger.DEFAULT);
    root.style.setProperty('--color-danger-hover', colors.danger.hover);
    root.style.setProperty('--color-warning', colors.warning.DEFAULT);
    root.style.setProperty('--color-warning-hover', colors.warning.hover);
    root.style.setProperty('--color-info', colors.info.DEFAULT);
    root.style.setProperty('--color-info-hover', colors.info.hover);
}

export default {
    colors,
    spacing,
    borderRadius,
    shadows,
    typography,
    injectTheme
};
