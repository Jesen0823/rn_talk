import React, {useState, useEffect, useRef} from 'react';
import {View, Text, Button, StyleSheet, FlatList} from 'react-native';

/**
 * 【EffectExample - useEffect 生命周期演示】
 * 
 * 知识点：
 * 1. useEffect 用于处理副作用（数据获取、订阅、DOM操作等）
 * 2. 依赖项数组控制 effect 的执行时机
 * 3. cleanup 函数用于清理副作用
 * 
 * useEffect 执行时机：
 * - 无依赖项数组：每次渲染后都执行
 * - 空数组 []：只在组件挂载时执行
 * - 有依赖项 [a, b]：依赖项变化时执行
 * 
 * cleanup 函数执行时机：
 * - 组件卸载时
 * - 下一次 effect 执行前（用于清理上一次 effect）
 * 
 * 使用场景：
 * - 数据获取（API 调用）
 * - 订阅/取消订阅
 * - 手动 DOM 操作
 * - 定时器设置与清理
 * 
 * ⚠️ 注意事项：
 * - 依赖项必须完整，否则可能导致闭包陷阱
 * - 异步操作需要正确处理 cleanup，避免内存泄漏
 * - 不要在 useEffect 中直接调用 async 函数，应定义内部 async 函数
 */
const EffectExample = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /**
   * Effect 1: 组件挂载和卸载
   * 依赖项为空数组 []，只在组件挂载和卸载时执行
   * 模拟 componentDidMount 和 componentWillUnmount
   */
  useEffect(() => {
    console.log('✅ 组件挂载完成');
    
    // cleanup 函数：组件卸载时执行
    return () => {
      console.log('❌ 组件卸载');
    };
  }, []); // 空依赖数组

  /**
   * Effect 2: 监听 count 变化
   * 依赖项为 [count]，count 变化时执行
   * 演示：根据状态变化执行副作用
   */
  useEffect(() => {
    console.log(`📊 count 变化: ${count}`);
    if (count > 0) {
      setData(prev => [...prev, `第 ${count} 次点击`]);
    }
  }, [count]); // 依赖 count

  /**
   * Effect 3: 定时器设置与清理
   * 演示：需要 cleanup 的副作用
   * ⚠️ 重要：必须在 cleanup 中清除定时器，避免内存泄漏
   */
  useEffect(() => {
    // 设置定时器
    timerRef.current = setInterval(() => {
      console.log('⏰ 定时器运行中...');
    }, 2000);

    console.log('🔔 定时器已设置');

    // cleanup 函数：清除定时器
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        console.log('🛑 定时器已清除');
      }
    };
  }, []); // 只在挂载时设置，卸载时清除

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useEffect 生命周期</Text>
      
      <Text style={styles.result}>点击次数: {count}</Text>
      
      <Button 
        title="点击累加" 
        onPress={() => setCount(prev => prev + 1)} 
      />
      
      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => <Text style={styles.listItem}>{item}</Text>}
        style={styles.list}
      />
      
      <Text style={styles.note}>
        观察控制台输出：{'\n'}
        1. 组件挂载时输出 "组件挂载完成"{'\n'}
        2. 点击按钮时输出 "count 变化"{'\n'}
        3. 每2秒输出 "定时器运行中"{'\n'}
        4. 组件卸载时输出 "定时器已清除" 和 "组件卸载"
      </Text>

      <Text style={styles.warning}>
        ⚠️ 重要：cleanup 函数在组件卸载或下次 effect 执行前执行，用于清理副作用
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
    fontSize: 16,
    color: '#666',
    marginVertical: 5,
  },
  note: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
    lineHeight: 18,
  },
  warning: {
    fontSize: 12,
    color: '#E53935',
    marginTop: 10,
    fontStyle: 'italic',
  },
  list: {
    maxHeight: 100,
    marginTop: 10,
  },
  listItem: {
    fontSize: 14,
    color: '#666',
    paddingVertical: 2,
  },
});

export default EffectExample;