/**
 * 【withLoading 使用示例】
 *
 * 本文件演示如何使用 withLoading HOC
 */
import React, {useState} from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import withLoading from './withLoading';

// 模拟数据列表
const mockData = Array.from({length: 20}, (_, i) => ({
  id: i + 1,
  title: `商品 ${i + 1}`,
  description: `这是第 ${i + 1} 个商品的描述信息`,
}));

/**
 * 普通商品列表组件
 * 通过 props.startLoading() 和 props.endLoading() 控制加载状态
 */
const ProductList = (props: any) => {
  const [data, setData] = useState<typeof mockData>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    props.startLoading(); // 显示加载指示器

    // 模拟网络请求
    await new Promise(resolve => setTimeout(resolve, 2000));

    props.endLoading(); // 隐藏加载指示器
    setData(mockData);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setData(mockData);
    setRefreshing(false);
  };

  // 初始加载
  React.useEffect(() => {
    loadData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>商品列表</Text>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>暂无数据</Text>
            <Button title="重新加载" onPress={loadData} />
          </View>
        }
      />
    </View>
  );
};

// 使用 withLoading 包装组件
const ProductListWithLoading = withLoading(ProductList, {
  loadingText: '正在加载商品...',
  timeout: 8000,
  loadingColor: '#34C759',
});

export default function LoadingDemo() {
  return <ProductListWithLoading />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#fff',
  },
  item: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  desc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 16,
  },
});
