/**
 * 主页面
 * 列表项展示各案例的入口
 * 异步加载并解析src/assets/data.json的数据，展示列表
 * 取"title"字段展示UI,"router"字段跳转路由
 */
import React, {useState, useEffect, useCallback, useMemo} from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import dataJson from './assets/data.json';
import {iconMap} from './utils/icons';

// 纯函数组件，使用 React.memo 优化
const ListItem = React.memo(({item, onPress}) => (
  <TouchableOpacity
    style={styles.itemContainer}
    onPress={() => onPress(item.router)}
    activeOpacity={0.7}>
    <View style={styles.itemContent}>
      <View style={styles.iconWrapper}>
        <Image
          source={{uri: iconMap[item.icon] || iconMap.text}}
          style={styles.icon}
          resizeMode="contain"
        />
      </View>
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
      <View style={styles.arrowWrapper}>
        <Image
          source={{
            uri: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Cpath d="M9 18l6-6-6-6"/%3E%3C/svg%3E',
          }}
          style={styles.arrow}
          resizeMode="contain"
        />
      </View>
    </View>
  </TouchableOpacity>
));

const MainPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigation();

  // 使用 useMemo 缓存数据，避免重复解析
  const data = useMemo(() => {
    try {
      return dataJson.list;
    } catch (err) {
      console.error('解析数据失败:', err);
      return [];
    }
  }, []);

  useEffect(() => {
    // 模拟异步加载效果
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // 使用 useCallback 缓存回调函数
  const handleItemPress = useCallback(
    router => {
      navigation.navigate(router);
    },
    [navigation],
  );

  // 优化 FlatList 性能：getItemLayout
  const getItemLayout = useCallback(
    (_data, index) => ({
      length: 80,
      offset: 80 * index,
      index,
    }),
    [],
  );

  // 渲染分割线
  const renderSeparator = useCallback(
    () => <View style={styles.separator} />,
    [],
  );

  // 渲染头部
  const renderHeader = useCallback(
    () => (
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>案例列表</Text>
      </View>
    ),
    [],
  );

  // 渲染空状态
  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>暂无案例</Text>
      </View>
    ),
    [],
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setLoading(true);
            setError(null);
          }}>
          <Text style={styles.retryText}>重试</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>React Native Demo</Text>
        <Text style={styles.headerSubtitle}>学习案例集合</Text>
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{data.length}</Text>
          <Text style={styles.statLabel}>案例数量</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {dataJson.categories?.length || 0}
          </Text>
          <Text style={styles.statLabel}>分类数量</Text>
        </View>
      </View>

      <FlatList
        data={data}
        renderItem={({item}) => (
          <ListItem item={item} onPress={handleItemPress} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#6200EE',
    padding: 24,
    paddingTop: 50,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#6200EE',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  statsBar: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  listHeader: {
    paddingVertical: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EDE7F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: {
    width: 24,
    height: 24,
  },
  textWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  category: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  arrowWrapper: {
    padding: 8,
  },
  arrow: {
    width: 20,
    height: 20,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 0,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#999',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: '#E53935',
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default React.memo(MainPage);
