import React, {useState, useCallback, memo} from 'react';
import {View, Text, Button, StyleSheet, FlatList, TouchableOpacity} from 'react-native';

type ListItem = {
  id: number;
  name: string;
  description: string;
};

const generateListItems = (): ListItem[] =>
  Array.from({length: 10}, (_, i) => ({
    id: i + 1,
    name: `项目 ${i + 1}`,
    description: `这是第 ${i + 1} 个项目的描述信息`,
  }));

const ListItemComponent = memo(
  ({item, onPress}: {item: ListItem; onPress: (id: number) => void}) => {
    return (
      <TouchableOpacity
        style={styles.listItem}
        onPress={() => onPress(item.id)}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.description}</Text>
      </TouchableOpacity>
    );
  },
);

const ListRenderingDemo = () => {
  const [items] = useState<ListItem[]>(generateListItems);
  const [renderCount, setRenderCount] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleItemPress = useCallback((id: number) => {
    console.log(`项目 ${id} 被点击`);
    setSelectedId(id);
  }, []);

  const renderItem = useCallback(
    ({item}: {item: ListItem}) => (
      <ListItemComponent item={item} onPress={handleItemPress} />
    ),
    [handleItemPress],
  );

  const keyExtractor = useCallback((item: ListItem) => item.id.toString(), []);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>列表渲染中的 useCallback</Text>
      <Text style={styles.result}>渲染次数: {renderCount}</Text>
      <Text style={styles.result}>选中项目: {selectedId || '无'}</Text>

      <Button title="强制重渲染" onPress={() => setRenderCount(n => n + 1)} />

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={styles.list}
      />

      <Text style={styles.note}>
        在列表渲染中，renderItem 和 keyExtractor 使用 useCallback 包裹，
        可以避免不必要的重新渲染，提高列表滚动性能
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
  list: {
    maxHeight: 300,
    marginTop: 10,
  },
  listItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  itemDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default ListRenderingDemo;