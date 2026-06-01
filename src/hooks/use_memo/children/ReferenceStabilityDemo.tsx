import React, {useState, useMemo, useEffect} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const ReferenceStabilityDemo = () => {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  const normalStyle = {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
  };

  const memoizedStyle = useMemo(
    () => ({
      backgroundColor: '#e3f2fd',
      padding: 15,
      borderRadius: 8,
      marginVertical: 5,
      borderWidth: count % 2 === 0 ? 0 : 1,
    }),
    [count],
  );

  const dataArray = useMemo(() => {
    return Array.from({length: 5}, (_, i) => ({id: i, value: `项 ${i + 1}`}));
  }, []);

  useEffect(() => {
    setRenderCount(c => c + 1);
  }, [count]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>对象和数组引用稳定性</Text>
      <Text style={styles.result}>渲染次数: {renderCount}</Text>
      <Text style={styles.result}>计数: {count}</Text>

      <Button title="增加计数" onPress={() => setCount(c => c + 1)} />
      <Button title="强制渲染" onPress={() => setCount(c => c)} />

      <View style={styles.demoArea}>
        <Text>普通对象样式:</Text>
        <View style={normalStyle}>
          <Text>对象引用: {normalStyle === normalStyle ? '相同' : '不同'}</Text>
        </View>

        <Text>useMemo 对象样式:</Text>
        <View style={memoizedStyle}>
          <Text>
            对象引用: {memoizedStyle === memoizedStyle ? '相同' : '不同'}
          </Text>
        </View>

        <Text>useMemo 数组（依赖为空）:</Text>
        <View style={normalStyle}>
          {dataArray.map(item => (
            <Text key={item.id}>{item.value}</Text>
          ))}
        </View>
      </View>

      <Text style={styles.note}>
        点击"强制渲染"时，普通对象会创建新引用， 而 useMemo
        只有依赖变化时才创建新引用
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
  demoArea: {
    marginTop: 10,
  },
});

export default ReferenceStabilityDemo;