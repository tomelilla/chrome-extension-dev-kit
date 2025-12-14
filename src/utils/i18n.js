/**
 * I18n Utility
 * @author GeminiCLI exp-1206
 * @description 國際化管理工具，支援自動語系偵測與 Fallback 機制
 */

import { storage } from './storage.js';

class I18nManager {
    constructor() {
        this.locale = 'en'; // 當前語系
        this.messages = {}; // 翻譯字典 (Web Fallback)
        this.fallbackLocale = 'en';
        this.listeners = [];
        this.isExtension = typeof chrome !== 'undefined' && chrome.i18n;
    }

    /**
     * 初始化
     * @param {Object} options
     * @param {Object} [options.messages] - 翻譯字典 { en: { key: 'val' }, zh_TW: { ... } }
     * @param {string} [options.defaultLocale='en'] - 預設語系
     */
    async init({ messages = {}, defaultLocale = 'en' } = {}) {
        this.messages = messages;
        this.fallbackLocale = defaultLocale;

        // 1. 嘗試從 Storage 讀取使用者設定
        const saved = await storage.get('user_locale');
        if (saved && saved.user_locale) {
            this.locale = saved.user_locale;
            return;
        }

        // 2. 偵測瀏覽器語系
        const browserLang = navigator.language.replace('-', '_'); // en-US -> en_US

        // 嘗試匹配 (zh_TW -> zh_TW, zh-TW -> zh_TW, zh -> zh_TW if exists)
        if (this.isSupported(browserLang)) {
            this.locale = browserLang;
        } else if (this.isSupported(browserLang.split('_')[0])) {
            this.locale = browserLang.split('_')[0];
        } else {
            // 3. Fallback
            this.locale = defaultLocale;
        }
    }

    /**
     * 檢查是否支援該語系 (僅限 Web 字典模式檢查，Extension 難以預檢)
     */
    isSupported(lang) {
        if (this.isExtension) return true; // Extension 假設支援，由 chrome.i18n 處理 fallback
        return !!this.messages[lang];
    }

    /**
     * 獲取翻譯
     * @param {string} key - 鍵名
     * @param {Object} [placeholders] - 參數 { name: 'John' }
     * @returns {string} translation
     */
    t(key, placeholders = {}) {
        let message = '';

        // 1. Extension Mode (優先使用 _locales)
        if (this.isExtension) {
            // chrome.i18n.getMessage 不支援動態 Key 有時候會報錯，需 try-catch
            try {
                // 注意：chrome.i18n 自動根據瀏覽器 UI 語言，無法用 JS 強制切換 (除非改瀏覽器設定)
                // 如果需要「應用內切換」，必須使用 Web Mode 的字典邏輯
                message = chrome.i18n.getMessage(key, Object.values(placeholders)); // Chrome 只支援陣列參數
            } catch (e) {
                console.warn(`[I18n] chrome.i18n error for key: ${key}`, e);
            }
        }

        // 2. Web Mode / Custom Dictionary (應用內切換支持)
        if (!message) {
            const localeMessages = this.messages[this.locale] || this.messages[this.fallbackLocale] || {};
            message = localeMessages[key] || key;
        }

        // 3. 處理 Placeholders (簡單替換 {name})
        // 如果是 Chrome API 回傳的，通常已經處理了 $1, $2 等，但如果是自訂字典需處理 {}
        if (message) {
            Object.entries(placeholders).forEach(([k, v]) => {
                message = message.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
            });
        }

        return message || key;
    }

    /**
     * 設定語系 (應用內切換)
     * @param {string} lang
     */
    async setLocale(lang) {
        this.locale = lang;
        await storage.set({ user_locale: lang });
        this.listeners.forEach(cb => cb(lang));

        // 如果是 Extension 環境且依賴 chrome.i18n，這裡其實無法改變 chrome.i18n 的輸出
        // 除非我們完全接管 i18n 機制不使用 chrome.i18n
        if (this.isExtension) {
             console.info('[I18n] Locale changed. Note: chrome.i18n uses browser UI language by default. Reload may be required for full effect if relying on _locales.');
        }
    }

    /**
     * 獲取當前語系
     */
    getLocale() {
        return this.locale;
    }

    /**
     * 監聽語系變更
     */
    onChange(callback) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(cb => cb !== callback);
        };
    }
}

export const i18n = new I18nManager();
