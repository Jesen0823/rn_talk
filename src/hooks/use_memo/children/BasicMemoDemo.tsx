import React, {useState, useMemo, useRef} from 'react';
import {View, Text, Button, StyleSheet, TextInput} from 'react-native';

/**
 * 【expensiveCalculation - 模拟耗时计算函数】
 *
 * 用途：模拟一个计算密集型的操作，用于展示 useMemo 的性能优化效果
 * 注意：实际项目中应避免在渲染过程中执行如此耗时的操作
 *
 * @param n - 计算参数，越大计算越耗时
 * @returns 计算结果
 */
const expensiveCalculation = (n: number): number => {
  console.log('执行复杂计算...');
  let result = 0;
  // ⚠️ 注意：这是一个模拟的耗时操作，实际项目中不应这样做
  for (let i = 0; i < n * 1000000; i++) {
    result += Math.sqrt(i);
  }
  return result;
};

/**
 * 【BasicMemoDemo - useMemo 基础演示】
 *
 * 知识点：
 * 1. useMemo 用于缓存计算结果
 * 2. 只有当依赖项变化时，才会重新计算
 * 3. 适用于昂贵的计算操作
 *
 * useMemo vs 普通计算：
 * - 普通计算：每次渲染都会执行
 * - useMemo：仅在依赖项变化时执行，否则返回缓存值
 *
 * 使用场景：
 * - 复杂的数据处理（排序、过滤、分组）
 * - 昂贵的数学计算
 * - 对象/数组的稳定引用（配合 React.memo 使用）
 *
 * ⚠️ 注意事项：
 * - useMemo 本身也有开销，不要滥用
 * - 只有当计算成本明显高于 useMemo 开销时才使用
 * - 依赖项数组必须完整，否则可能导致缓存不更新
 */
const BasicMemoDemo = () => {
  const [count, setCount] = useState(10);
  const [trigger, setTrigger] = useState(0);
  const calcCountRef = useRef(0);

  // ❌ 普通计算：每次渲染都会执行，即使 count 没有变化
  const normalResult = expensiveCalculation(count);

  // ✅ useMemo 缓存：只有当 count 变化时才重新计算
  const memoizedResult = useMemo(() => {
    calcCountRef.current += 1;
    console.log(`useMemo 计算执行，第 ${calcCountRef.current} 次`);
    return expensiveCalculation(count);
  }, [count]); // 依赖项：只有 count 变化时才重新计算

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useMemo 基础对比</Text>

      <View style={styles.inputRow}>
        <Text>计算参数: </Text>
        <TextInput
          style={styles.input}
          value={count.toString()}
          onChangeText={text => setCount(parseInt(text) || 0)}
          keyboardType="number-pad"
        />
      </View>

      <Button
        title="触发重新渲染（不改变count）"
        onPress={() => setTrigger(t => t + 1)}
      />

      <Text style={styles.result}>普通计算结果: {normalResult.toFixed(0)}</Text>
      <Text style={styles.result}>
        useMemo计算结果: {memoizedResult.toFixed(0)}
      </Text>
      <Text style={styles.result}>useMemo计算次数: {calcCountRef.current}</Text>
      <Text style={styles.result}>渲染触发次数: {trigger}</Text>

      <Text style={styles.note}>
        实验说明：{'\n'}
        1. 修改"计算参数"，两种计算都会执行{'\n'}
        2. 点击"触发重新渲染"，只有普通计算会执行{'\n'}
        3. useMemo 在 count 不变时直接返回缓存值
      </Text>

      <Text style={styles.warning}>
        ⚠️ 注意：昂贵的计算会阻塞 UI，实际项目中应使用 Web Worker 或异步处理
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 8,
    width: 100,
  },
});

export default BasicMemoDemo;
