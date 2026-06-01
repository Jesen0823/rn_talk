/**
 * 【useWindowSize - 窗口尺寸监听】
 *
 * 知识点：
 * 1. Dimensions API 使用
 * 2. 屏幕旋转监听
 * 3. useState + useEffect 组合
 * 4. cleanup 函数清理监听
 *
 * 适用场景：
 * - 响应式布局
 * - 屏幕适配
 * - 动态调整 UI
 */
import {useState, useEffect} from 'react';
import {Dimensions, ScaledSize} from 'react-native';

interface WindowSize {
  width: number;
  height: number;
  scale: number;
  fontScale: number;
}

export default function useWindowSize(): WindowSize {
  const [windowSize, setWindowSize] = useState<WindowSize>(() => {
    const {width, height} = Dimensions.get('window');
    return {
      width,
      height,
      scale: Dimensions.get('window').scale,
      fontScale: Dimensions.get('window').fontScale || 1,
    };
  });

  useEffect(() => {
    const handleChange = (result: {window: ScaledSize; screen: ScaledSize}) => {
      const {width, height, scale, fontScale} = result.window;
      setWindowSize({
        width,
        height,
        scale,
        fontScale: fontScale || 1,
      });
    };

    // 添加屏幕尺寸变化监听
    const subscription = Dimensions.addEventListener('change', handleChange);

    // cleanup: 移除监听
    return () => {
      subscription?.remove();
    };
  }, []);

  return windowSize;
}
