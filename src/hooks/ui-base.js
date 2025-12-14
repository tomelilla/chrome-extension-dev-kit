/**
 * UI Base - Preact Hooks and HTM Setup
 * @author GeminiCLI exp-1206
 * @description 提供 Preact 和 HTM 的基礎設定，供所有組件使用
 */

import { h, render } from 'https://esm.sh/preact@10';
import { useState, useEffect, useRef, useMemo, useCallback } from 'https://esm.sh/preact@10/hooks';
import htm from 'https://esm.sh/htm@3';

// 建立 html 標籤函數
const html = htm.bind(h);

// 導出所有必要的 hooks 和函數
export {
    h,
    render,
    html,
    useState,
    useEffect,
    useRef,
    useMemo,
    useCallback
};
