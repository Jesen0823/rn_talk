import React, {useState, useCallback, useRef} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const useDebounce = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
};

const useThrottle = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  const lastRun = useRef(Date.now());

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastRun.current >= delay) {
        lastRun.current = now;
        callback(...args);
      }
    },
    [callback, delay],
  );
};

const DebounceThrottleDemo = () => {
  const [debounceCount, setDebounceCount] = useState(0);
  const [throttleCount, setThrottleCount] = useState(0);

  const handleDebounce = useCallback(() => {
    setDebounceCount(n => n + 1);
    console.log('防抖函数执行');
  }, []);

  const handleThrottle = useCallback(() => {
    setThrottleCount(n => n + 1);
    console.log('节流函数执行');
  }, []);

  const debouncedFn = useDebounce(handleDebounce, 500);
  const throttledFn = useThrottle(handleThrottle, 500);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>防抖与节流中的 useCallback</Text>

      <Text style={styles.result}>防抖执行次数: {debounceCount}</Text>
      <Text style={styles.result}>节流执行次数: {throttleCount}</Text>

      <View style={styles.buttonColumn}>
        <Text>快速点击下面的按钮测试：</Text>
        <Button
          title="防抖按钮（500ms内只执行一次）"
          onPress={() => debouncedFn()}
        />
        <Button
          title="节流按钮（500ms内最多执行一次）"
          onPress={() => throttledFn()}
        />
      </View>

      <Text style={styles.note}>
        防抖：等待一定时间没有新调用后才执行，适用如搜索输入
        节流：固定时间间隔内最多执行一次，适用如滚动事件
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  result: {
    fontSize: 14,
    color: '#666',
    marginVertical: 3,
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  buttonColumn: {
    marginVertical: 10,
  },
});

export default DebounceThrottleDemo;