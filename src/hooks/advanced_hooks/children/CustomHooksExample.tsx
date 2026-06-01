import React, {useState, useEffect, useRef} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

/**
 * 窗口大小钩子
 * @returns 包含窗口宽度和高度的对象
 */
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({width: 0, height: 0});

  useEffect(() => {
    const updateSize = () => {
      const {width, height} = require('react-native').Dimensions.get('window');
      setWindowSize({width, height});
    };

    updateSize();

    const subscription = require('react-native').Dimensions.addEventListener(
      'change',
      updateSize,
    );
    return () => subscription?.remove();
  }, []);

  return windowSize;
};

/**
 * 异步数据获取钩子
 * @param asyncFn 异步函数，返回 Promise<T>
 * @param deps 依赖项数组，当依赖项变化时重新触发异步函数
 * @returns 包含数据、加载状态和错误对象的对象
 * 如果只写 <T> ，在某些情况下编译器可能会将其误认为是 JSX 标签的开始。添加逗号 <T,> 可以明确告诉编译器："这是一个泛型参数列表，不是 JSX 标签"
 */
const useAsyncData = <T,>(asyncFn: () => Promise<T>, deps: any[]) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const asyncFnRef = useRef(asyncFn); // 此处useRef是为了在依赖项变化时能够更新asyncFn

  useEffect(() => {
    asyncFnRef.current = asyncFn;
  }, [asyncFn]);

  // useEffect调用时机是依赖项变化时，或者组件挂载时调用，所以此处的mounted变量是为了防止组件卸载时异步函数继续执行
  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        // 执行函数并获取结果，设置数据状态为结果
        const result = await asyncFnRef.current();
        if (mounted) {
          setData(result);
          setError(null);
        }
      } catch (e) {
        if (mounted) {
          setError(e as Error);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {data, loading, error};
};

/**
 * 节流钩子
 * @param value 要节流的值
 * @param interval 节流间隔，单位毫秒
 * @returns 节流后的值
 */
const useThrottle = (value: any, interval: number = 500) => {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecuted = useRef(Date.now());

  useEffect(() => {
    const now = Date.now();
    if (now >= lastExecuted.current + interval) {
      lastExecuted.current = now;
      setThrottledValue(value);
    } else {
      const timerId = setTimeout(() => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
      }, interval - (now - lastExecuted.current));

      return () => clearTimeout(timerId);
    }
  }, [value, interval]);

  return throttledValue;
};

const CustomHooksExample = () => {
  const windowSize = useWindowSize();
  const [inputValue, setInputValue] = useState('Hello');
  const throttledValue = useThrottle(inputValue, 1000);

  const fetchData = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {message: '数据加载成功', timestamp: Date.now()};
  };

  // 解构赋值，并给data取别名asyncData，方便后续使用
  const {data: asyncData, loading, error} = useAsyncData(fetchData, []);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>自定义 Hooks</Text>

      <Text style={styles.result}>
        窗口尺寸: {windowSize.width}x{windowSize.height}
      </Text>

      <View style={styles.throttleDemo}>
        <Text>节流示例（1秒）:</Text>
        <Button
          title="输入"
          onPress={() => setInputValue(prev => prev + '!')}
        />
        <Text>输入值: {inputValue}</Text>
        <Text>节流值: {throttledValue}</Text>
      </View>

      <View style={styles.asyncDemo}>
        <Text>异步数据示例:</Text>
        {loading ? (
          <Text>加载中...</Text>
        ) : error ? (
          <Text>错误: {error.message}</Text>
        ) : (
          <Text>{JSON.stringify(asyncData)}</Text>
        )}
      </View>

      <Text style={styles.note}>
        自定义 Hook 将可复用逻辑提取，实现 Hooks 逻辑共享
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
    marginVertical: 5,
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  throttleDemo: {
    marginVertical: 10,
  },
  asyncDemo: {
    marginVertical: 10,
  },
});

export default CustomHooksExample;
