import React, {useState, useCallback, useEffect, useRef} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const EffectDependencyDemo = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string[]>([]);
  const effectRunCountRef = useRef(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchDataWithoutCallback = () => {
    console.log('fetchDataWithoutCallback 执行');
    setData(prev => [...prev, `数据 ${Date.now()}`]);
  };

  const fetchDataWithCallback = useCallback(() => {
    console.log('fetchDataWithCallback 执行');
    setData(prev => [...prev, `数据 ${Date.now()}`]);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    effectRunCountRef.current += 1;
    console.log('副作用执行（不带 callback）');
  }, [fetchDataWithoutCallback]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    console.log('count 变化导致副作用重新执行');
  }, [count]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useEffect 依赖函数</Text>
      <Text style={styles.result}>
        副作用执行次数: {effectRunCountRef.current}
      </Text>
      <Text style={styles.result}>数据条数: {data.length}</Text>
      <Text style={styles.result}>计数器: {count}</Text>

      <View style={styles.buttonRow}>
        <Button title="触发副作用（普通）" onPress={fetchDataWithoutCallback} />
        <Button
          title="触发副作用（callback）"
          onPress={fetchDataWithCallback}
        />
        <Button title="增加计数" onPress={() => setCount(c => c + 1)} />
      </View>

      <Text style={styles.note}>
        点击"触发副作用"按钮时，普通函数会导致 useEffect 每次都执行， 而
        useCallback
        函数则只在依赖变化时执行。点击"增加计数"观察副作用执行次数变化。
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
});

export default EffectDependencyDemo;
