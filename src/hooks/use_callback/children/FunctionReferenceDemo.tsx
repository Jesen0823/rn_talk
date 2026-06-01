import React, {useState, useCallback, useRef} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const FunctionReferenceDemo = () => {
  const [, forceUpdate] = useState(0);
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  const normalFunction = () => {
    console.log('普通函数被创建');
    return 'normal';
  };

  const memoizedFunction = useCallback(() => {
    console.log('useCallback 函数被创建');
    return 'memoized';
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useCallback 基础对比</Text>
      <Text style={styles.result}>渲染次数: {renderCountRef.current}</Text>

      <Button title="强制渲染" onPress={() => forceUpdate(n => n + 1)} />

      <View style={styles.demoRow}>
        <Text>普通函数: </Text>
        <Button title="调用" onPress={normalFunction} />
      </View>

      <View style={styles.demoRow}>
        <Text>useCallback: </Text>
        <Button title="调用" onPress={memoizedFunction} />
      </View>

      <Text style={styles.note}>
        每次点击"强制渲染"时，普通函数会创建新实例， 而 useCallback
        只有依赖变化时才创建新实例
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
  demoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
});

export default FunctionReferenceDemo;
