/**
 * 【useThrottle - 节流 Hook】
 *
 * 知识点：
 * 1. useRef 记录上次执行时间
 * 2. 时间戳比较
 * 3. 避免重复触发
 *
 * 节流原理：
 * 固定时间间隔内，函数最多执行一次
 * 无论触发多少次
 *
 * 适用场景：
 * - 滚动事件处理
 * - 窗口调整
 * - 按钮防抖
 * - 频繁 API 调用
 */
import {useRef, useCallback, useEffect, useState} from 'react';

/**
 * 对回调函数进行节流处理
 */
export default function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
): (...args: Parameters<T>) => void {
  const lastExecuted = useRef<number>(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbackRef = useRef(callback);

  callbackRef.current = callback;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      const remaining = delay - (now - lastExecuted.current);

      if (remaining <= 0) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        lastExecuted.current = now;
        callbackRef.current(...args);
      } else if (!timeoutRef.current) {
        timeoutRef.current = setTimeout(() => {
          lastExecuted.current = Date.now();
          timeoutRef.current = null;
          callbackRef.current(...args);
        }, remaining);
      }
    },
    [delay],
  );
}

/**
 * 节流后的值
 */
export function useThrottledValue<T>(value: T, delay: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastUpdated = useRef(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();
    const elapsed = now - lastUpdated.current;

    if (elapsed >= delay) {
      setThrottledValue(value);
      lastUpdated.current = now;
    } else if (!timeoutRef.current) {
      timeoutRef.current = setTimeout(() => {
        setThrottledValue(value);
        lastUpdated.current = Date.now();
        timeoutRef.current = null;
      }, delay - elapsed);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay]);

  return throttledValue;
}
