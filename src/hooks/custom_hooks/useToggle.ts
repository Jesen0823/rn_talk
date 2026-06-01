/**
 * 【useToggle - 开关切换 Hook】
 * 
 * 知识点：
 * 1. useState 函数式更新
 * 2. useCallback 稳定 API
 * 3. 返回对象解构
 * 
 * 适用场景：
 * - 开关控件
 * - 显示/隐藏切换
 * - 模式切换
 */
import { useState, useCallback } from 'react';

export default function useToggle(
  initialValue: boolean = false
): [boolean, () => void, (value: boolean) => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  const setToggle = useCallback((newValue: boolean) => {
    setValue(newValue);
  }, []);

  return [value, toggle, setToggle];
}
