import React, {useState, useMemo, useCallback} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const CombinedDemo = () => {
  const [items, setItems] = useState([
    {id: 1, name: '项目A', completed: false},
    {id: 2, name: '项目B', completed: true},
    {id: 3, name: '项目C', completed: false},
    {id: 4, name: '项目D', completed: false},
  ]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredItems = useMemo(() => {
    console.log('过滤列表...');
    switch (filter) {
      case 'active':
        return items.filter(item => !item.completed);
      case 'completed':
        return items.filter(item => item.completed);
      default:
        return items;
    }
  }, [items, filter]);

  const stats = useMemo(() => {
    const total = items.length;
    const active = items.filter(i => !i.completed).length;
    const completed = items.filter(i => i.completed).length;
    return {total, active, completed};
  }, [items]);

  const toggleComplete = useCallback((id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? {...item, completed: !item.completed} : item,
      ),
    );
  }, []);

  const addItem = useCallback(() => {
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    setItems(prev => [
      ...prev,
      {
        id: newId,
        name: `新项目${newId}`,
        completed: false,
      },
    ]);
  }, [items]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useMemo 与 useCallback 配合</Text>

      <View style={styles.statsBox}>
        <Text>总计: {stats.total}</Text>
        <Text>进行中: {stats.active}</Text>
        <Text>已完成: {stats.completed}</Text>
      </View>

      <View style={styles.filterRow}>
        <Button
          title="全部"
          onPress={() => setFilter('all')}
          color={filter === 'all' ? '#007AFF' : '#999'}
        />
        <Button
          title="进行中"
          onPress={() => setFilter('active')}
          color={filter === 'active' ? '#007AFF' : '#999'}
        />
        <Button
          title="已完成"
          onPress={() => setFilter('completed')}
          color={filter === 'completed' ? '#007AFF' : '#999'}
        />
      </View>

      <View style={styles.itemList}>
        {filteredItems.map(item => (
          <View key={item.id} style={styles.todoItem}>
            <Text
              style={[styles.todoText, item.completed && styles.todoCompleted]}>
              {item.name}
            </Text>
            <Button
              title={item.completed ? '取消' : '完成'}
              onPress={() => toggleComplete(item.id)}
            />
          </View>
        ))}
      </View>

      <Button title="添加项目" onPress={addItem} />

      <Text style={styles.note}>
        useMemo 处理派生数据和对象引用稳定性 useCallback
        处理事件回调的引用稳定性 两者配合实现完整的性能优化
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
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 5,
  },
  statsBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginVertical: 10,
  },
  itemList: {
    marginVertical: 10,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoText: {
    fontSize: 16,
    flex: 1,
  },
  todoCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});

export default CombinedDemo;