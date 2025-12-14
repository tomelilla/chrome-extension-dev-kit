/**
 * Storage Utility
 * @author GeminiCLI exp-1206
 * @description 統一儲存介面，自動適配 Chrome Extension 與 Web 環境
 */

const isExtension = typeof chrome !== 'undefined' && chrome.storage;

export const storage = {
    /**
     * 獲取資料
     * @param {string|string[]} keys - 鍵名或鍵名陣列
     * @returns {Promise<any>}
     */
    async get(keys) {
        if (isExtension) {
            return chrome.storage.local.get(keys);
        } else {
            // Web Fallback: 模擬 chrome.storage.local.get 行為
            return new Promise((resolve) => {
                const result = {};
                const keyList = Array.isArray(keys) ? keys : (keys ? [keys] : []);

                if (keyList.length === 0) {
                    // 若無參數，回傳所有 (Web 下僅回傳此前綴的，避免汙染？暫時回傳所有)
                    return resolve({ ...localStorage });
                }

                keyList.forEach(key => {
                    const val = localStorage.getItem(key);
                    if (val !== null) {
                        try {
                            result[key] = JSON.parse(val);
                        } catch (e) {
                            result[key] = val;
                        }
                    }
                });
                resolve(result);
            });
        }
    },

    /**
     * 儲存資料
     * @param {Object} items - 要儲存的鍵值對
     * @returns {Promise<void>}
     */
    async set(items) {
        if (isExtension) {
            return chrome.storage.local.set(items);
        } else {
            // Web Fallback
            return new Promise((resolve) => {
                Object.entries(items).forEach(([key, value]) => {
                    const val = typeof value === 'string' ? value : JSON.stringify(value);
                    localStorage.setItem(key, val);
                });
                resolve();
            });
        }
    },

    /**
     * 移除資料
     * @param {string|string[]} keys
     * @returns {Promise<void>}
     */
    async remove(keys) {
        if (isExtension) {
            return chrome.storage.local.remove(keys);
        } else {
            return new Promise((resolve) => {
                const keyList = Array.isArray(keys) ? keys : [keys];
                keyList.forEach(key => localStorage.removeItem(key));
                resolve();
            });
        }
    },

    /**
     * 清空儲存
     * @returns {Promise<void>}
     */
    async clear() {
        if (isExtension) {
            return chrome.storage.local.clear();
        } else {
            return new Promise((resolve) => {
                localStorage.clear();
                resolve();
            });
        }
    }
};
