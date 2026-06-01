import React, {useState, useCallback, memo} from 'react';
import {View, Text, Button, StyleSheet, TouchableOpacity} from 'react-native';

const MemoizedChild = memo(
  ({
    title,
    onPress,
    count,
  }: {
    title: string;
    onPress: () => void;
    count: number;
  }) => {
    console.log(`子组件渲染: ${title}`);
    return (
      <TouchableOpacity style={styles.childButton} onPress={onPress}>
        <Text style={styles.childTitle}>{title}</Text>
        <Text>计数: {count}</Text>
      </TouchableOpacity>
    );
  },
);

const ParentWithMemo = () => {
  const [parentCount, setParentCount] = useState(0);
  const [childCount, setChildCount] = useState(0);

  const handleNormalPress = () => {
    console.log('普通按钮被点击');
  };

  const handleMemoizedPress = useCallback(() => {
    console.log('useCallback 按钮被点击');
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>配合 React.memo 避免重渲染</Text>

      <View style={styles.counterRow}>
        <Text>父组件计数: {parentCount}</Text>
        <Button title="父组件+" onPress={() => setParentCount(n => n + 1)} />
      </View>

      <View style={styles.counterRow}>
        <Text>子组件计数: {childCount}</Text>
        <Button title="子组件+" onPress={() => setChildCount(n => n + 1)} />
      </View>

      <View style={styles.childrenContainer}>
        <MemoizedChild
          title="普通按钮"
          onPress={handleNormalPress}
          count={childCount}
        />
        <MemoizedChild
          title="useCallback 按钮"
          onPress={handleMemoizedPress}
          count={childCount}
        />
      </View>

      <Text style={styles.note}>
        点击"父组件+"时： - 普通按钮：由于 onPress 引用变化，子组件会重渲染 -
        useCallback 按钮：由于 onPress 引用稳定，子组件不会重渲染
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
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  childrenContainer: {
    marginTop: 10,
  },
  childButton: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
  },
  childTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ParentWithMemo;