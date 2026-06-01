/**
 * 【usePrevious - 上一个值 Hook】
 *
 * 知识点：
 * 1. useRef 保持引用
 * 2. 渲染周期同步
 * 3. 比较值的变化
 *
 * 适用场景：
 * - 比较值的前后变化
 * - 动画过渡状态
 * - 变化检测
 */
import {useRef, useEffect} from 'react';

export default function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  // 在渲染后更新 ref
  useEffect(() => {
    ref.current = value;
  }, [value]);

  // 返回之前的值
  return ref.current;
}
