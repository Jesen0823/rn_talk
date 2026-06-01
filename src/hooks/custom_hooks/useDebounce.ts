/**
 * 【useDebounce - 防抖 Hook】
 *
 * 知识点：
 * 1. useRef 存储定时器
 * 2. cleanup 清除定时器
 * 3. 闭包陷阱避免
 *
 * 防抖原理：
 * 在事件触发后等待 N 秒，
 * 如果 N 秒内再次触发，则重新计时
 *
 * 适用场景：
 * - 搜索输入（等待用户停止输入）
 * - 表单验证
 * - 窗口调整
 * - 按钮防重复点击
 */
import {useEffect, useRef, useCallback, useState} from 'react';

/**
 * 对值进行防抖处理
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * 对回调函数进行防抖处理
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay],
  );
}
