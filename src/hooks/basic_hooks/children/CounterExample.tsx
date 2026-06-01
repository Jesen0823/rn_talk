import React, {useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

/**
 * 【CounterExample - useState 基础演示】
 * 
 * 知识点：
 * 1. useState 用于在函数组件中添加状态
 * 2. 返回 [state, setState] 元组
 * 3. setState 可以是新值或更新函数
 * 
 * useState 更新方式：
 * - 直接赋值：setCount(count + 1)
 *   使用当前 state 值计算新值，适用于不依赖前一次状态的场景
 * 
 * - 函数式更新：setCount(prev => prev + 1)
 *   使用前一个 state 值计算新值，推荐在依赖前状态时使用
 *   可以避免闭包陷阱，确保使用最新状态
 * 
 * 使用场景：
 * - 计数器、开关状态、表单输入、列表数据等
 * 
 * ⚠️ 注意事项：
 * - state 更新是异步的，不要依赖立即获取新值
 * - 对象/数组状态更新需要创建新引用（不可变更新）
 * - 多个 setState 可能合并执行
 */
const CounterExample = () => {
  const [count, setCount] = useState(0);

  /**
   * 直接赋值方式
   * 适用于不依赖前一次状态的场景
   */
  const incrementDirect = () => {
    setCount(count + 1);
    console.log('直接赋值后 count:', count); // ⚠️ 注意：这里还是旧值
  };

  /**
   * 函数式更新方式（推荐）
   * 适用于依赖前一次状态的场景
   * 确保使用最新的 state 值
   */
  const incrementFunctional = () => {
    setCount(prev => prev - 1);
  };

  /**
   * 连续调用 setState 的陷阱演示
   * 由于 React 可能合并更新，结果可能不符合预期
   */
  const incrementThreeTimes = () => {
    // ❌ 错误方式：三次都使用同一个 count 值
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // 结果可能只增加 1，而不是 3
  };

  /**
   * 正确的连续更新方式
   */
  const incrementThreeTimesCorrect = () => {
    // ✅ 正确方式：使用函数式更新
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    // 结果会增加 3
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useState 计数器</Text>
      
      <Text style={styles.result}>当前计数: {count}</Text>
      
      <View style={styles.buttonRow}>
        <Button title="+1 (直接)" onPress={incrementDirect} />
        <Button title="-1 (函数式)" onPress={incrementFunctional} />
        <Button title="重置" onPress={() => setCount(0)} />
      </View>

      <View style={styles.buttonRow}>
        <Button 
          title="+3 (错误方式)" 
          onPress={incrementThreeTimes}
          color="#FF6B6B"
        />
        <Button 
          title="+3 (正确方式)" 
          onPress={incrementThreeTimesCorrect}
          color="#4ECDC4"
        />
      </View>

      <Text style={styles.note}>
        对比说明：{'\n'}
        1. 直接赋值：setCount(count + 1){'\n'}
        2. 函数式更新：setCount(prev ={'>'} prev + 1){'\n'}
        推荐在依赖前状态时，使用函数式更新
      </Text>

      <Text style={styles.warning}>
        ⚠️ 注意：连续调用 setState 时，直接赋值可能导致意外结果，请使用函数式更新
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
    fontSize: 24,
    color: '#6200EE',
    marginVertical: 10,
    textAlign: 'center',
    fontWeight: 'bold',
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
});

export default CounterExample;