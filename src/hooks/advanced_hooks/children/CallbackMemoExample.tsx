import React, {useState, useEffect, useMemo, useCallback} from 'react';
import {View, Text, Button, StyleSheet, FlatList} from 'react-native';

type Item = {
  id: number;
  name: string;
  category: string;
  price: number;
};

const generateItems = (): Item[] => [
  {id: 1, name: '苹果', category: '水果', price: 5},
  {id: 2, name: '香蕉', category: '水果', price: 3},
  {id: 3, name: '白菜', category: '蔬菜', price: 2},
  {id: 4, name: '萝卜', category: '蔬菜', price: 3},
  {id: 5, name: '鸡肉', category: '肉类', price: 20},
  {id: 6, name: '牛肉', category: '肉类', price: 40},
];

const CallbackMemoExample = () => {
  const [items] = useState<Item[]>(generateItems);
  const [category, setCategory] = useState<string>('全部');
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name');
  const [renderCount, setRenderCount] = useState(0);

  const filteredAndSortedItems = useMemo(() => {
    console.log('计算过滤和排序...');
    let result = [...items];

    if (category !== '全部') {
      result = result.filter(item => item.category === category);
    }

    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else {
        return a.price - b.price;
      }
    });

    return result;
  }, [items, category, sortBy]);

  const totalPrice = useMemo(() => {
    return filteredAndSortedItems.reduce((sum, item) => sum + item.price, 0);
  }, [filteredAndSortedItems]);

  const handleItemClick = useCallback((item: Item) => {
    console.log(`点击了: ${item.name}`);
  }, []);

  const handleCategoryChange = useCallback((newCategory: string) => {
    setCategory(newCategory);
  }, []);

  const handleSortChange = useCallback((newSortBy: 'name' | 'price') => {
    setSortBy(newSortBy);
  }, []);

  useEffect(() => {
    setRenderCount(prev => prev + 1);
  }, [category, sortBy]);

  const categories = ['全部', '水果', '蔬菜', '肉类'];

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useCallback + useMemo 综合使用</Text>
      <Text style={styles.result}>组件渲染次数: {renderCount}</Text>

      <View style={styles.filterRow}>
        <Text>分类筛选: </Text>
        {categories.map(cat => (
          <Button
            key={cat}
            title={cat}
            onPress={() => handleCategoryChange(cat)}
            color={category === cat ? '#007AFF' : '#999'}
          />
        ))}
      </View>

      <View style={styles.filterRow}>
        <Text>排序方式: </Text>
        <Button
          title="按名称"
          onPress={() => handleSortChange('name')}
          color={sortBy === 'name' ? '#007AFF' : '#999'}
        />
        <Button
          title="按价格"
          onPress={() => handleSortChange('price')}
          color={sortBy === 'price' ? '#007AFF' : '#999'}
        />
      </View>

      <FlatList
        data={filteredAndSortedItems}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem} onTouchEnd={() => handleItemClick(item)}>
            <Text>{item.name}</Text>
            <Text>{item.category}</Text>
            <Text>¥{item.price}</Text>
          </View>
        )}
        style={styles.list}
      />

      <Text style={styles.total}>总价: ¥{totalPrice}</Text>
      <Text style={styles.note}>
        useMemo 避免重复计算，useCallback 保证子组件不因函数引用变化而重渲染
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
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    flexWrap: 'wrap',
  },
  list: {
    maxHeight: 200,
    marginTop: 10,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 10,
    textAlign: 'right',
  },
});

export default CallbackMemoExample;