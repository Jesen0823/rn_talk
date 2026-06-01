import React, {useState, useMemo, useEffect} from 'react';
import {View, Text, Button, StyleSheet, FlatList, TextInput} from 'react-native';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

const initialProducts: Product[] = [
  {id: 1, name: 'iPhone 15', category: '手机', price: 6999, stock: 100},
  {id: 2, name: 'MacBook Pro', category: '电脑', price: 14999, stock: 50},
  {id: 3, name: 'AirPods', category: '配件', price: 999, stock: 200},
  {id: 4, name: 'iPad Pro', category: '平板', price: 7999, stock: 80},
  {id: 5, name: 'Apple Watch', category: '配件', price: 2999, stock: 150},
  {id: 6, name: '三星手机', category: '手机', price: 5999, stock: 90},
  {id: 7, name: '华为笔记本', category: '电脑', price: 8999, stock: 60},
];

const ListProcessingDemo = () => {
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('全部');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'stock'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [renderCount, setRenderCount] = useState(0);

  const processedProducts = useMemo(() => {
    console.log('执行过滤和排序计算...');

    let result = [...initialProducts];

    if (searchText) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    if (categoryFilter !== '全部') {
      result = result.filter(p => p.category === categoryFilter);
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === 'price') {
        comparison = a.price - b.price;
      } else {
        comparison = a.stock - b.stock;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchText, categoryFilter, sortBy, sortOrder]);

  const statistics = useMemo(() => {
    const totalProducts = processedProducts.length;
    const totalValue = processedProducts.reduce(
      (sum, p) => sum + p.price * p.stock,
      0,
    );
    const avgPrice =
      totalProducts > 0
        ? processedProducts.reduce((sum, p) => sum + p.price, 0) / totalProducts
        : 0;
    return {totalProducts, totalValue, avgPrice};
  }, [processedProducts]);

  useEffect(() => {
    setRenderCount(c => c + 1);
  }, [searchText, categoryFilter, sortBy, sortOrder]);

  const categories = ['全部', '手机', '电脑', '平板', '配件'];

  return (
    <View style={styles.section}>
      <Text style={styles.title}>列表排序和筛选</Text>
      <Text style={styles.result}>渲染次数: {renderCount}</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="搜索产品名称..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <View style={styles.filterRow}>
        {categories.map(cat => (
          <Button
            key={cat}
            title={cat}
            onPress={() => setCategoryFilter(cat)}
            color={categoryFilter === cat ? '#007AFF' : '#999'}
          />
        ))}
      </View>

      <View style={styles.sortRow}>
        <Text>排序: </Text>
        <Button
          title="名称"
          onPress={() => setSortBy('name')}
          color={sortBy === 'name' ? '#007AFF' : '#999'}
        />
        <Button
          title="价格"
          onPress={() => setSortBy('price')}
          color={sortBy === 'price' ? '#007AFF' : '#999'}
        />
        <Button
          title="库存"
          onPress={() => setSortBy('stock')}
          color={sortBy === 'stock' ? '#007AFF' : '#999'}
        />
        <Button
          title={sortOrder === 'asc' ? '↑升' : '↓降'}
          onPress={() => setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'))}
        />
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statText}>商品数: {statistics.totalProducts}</Text>
        <Text style={styles.statText}>
          总价值: ¥{statistics.totalValue.toLocaleString()}
        </Text>
        <Text style={styles.statText}>
          均价: ¥{statistics.avgPrice.toFixed(0)}
        </Text>
      </View>

      <FlatList
        data={processedProducts}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.productItem}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productCategory}>{item.category}</Text>
            <Text style={styles.productPrice}>¥{item.price}</Text>
            <Text style={styles.productStock}>库存: {item.stock}</Text>
          </View>
        )}
        style={styles.productList}
      />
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
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 5,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  statText: {
    fontSize: 12,
    color: '#666',
  },
  productList: {
    maxHeight: 250,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
  },
  productCategory: {
    fontSize: 12,
    color: '#999',
    flex: 0.5,
  },
  productPrice: {
    fontSize: 14,
    color: '#007AFF',
    flex: 0.5,
    textAlign: 'right',
  },
  productStock: {
    fontSize: 12,
    color: '#666',
    flex: 0.5,
    textAlign: 'right',
  },
});

export default ListProcessingDemo;