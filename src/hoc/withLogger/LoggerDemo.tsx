/**
 * 【withLogger 使用示例 - 日志记录演示】
 *
 * 本文件演示 withLogger HOC 的各种用法和注意事项
 */
import React, {useState} from 'react';
import {View, Text, Button, StyleSheet, ScrollView} from 'react-native';
import withLogger, {LoggerDebugPanel} from './withLogger';

/**
 * 计数器组件 - 用于演示 Props 变化追踪
 */
const Counter = withLogger(
  ({count, onIncrement, onDecrement}: any) => {
    return (
      <View style={styles.counterContainer}>
        <Text style={styles.countText}>{count}</Text>
        <View style={styles.buttonRow}>
          <Button title="+1" onPress={onIncrement} />
          <Button title="-1" onPress={onDecrement} />
        </View>
      </View>
    );
  },
  {
    logLifecycle: true,
    logPropsChange: true,
    logRenderTime: true,
  },
);

/**
 * 用户信息组件 - 演示静态属性处理
 */
const UserProfileBase = ({user, onUpdate}: any) => {
  return (
    <View style={styles.profileContainer}>
      <Text style={styles.profileName}>{user?.name || '未登录'}</Text>
      <Text style={styles.profileEmail}>{user?.email || ''}</Text>
      <Button title="更新信息" onPress={onUpdate} />
    </View>
  );
};

// 静态属性
UserProfileBase.defaultProps = {
  user: {name: '默认用户', email: 'default@example.com'},
};

// 使用 withLogger 包装
const UserProfile = withLogger(UserProfileBase, {
  logLifecycle: true,
  logPropsChange: true,
});

/**
 * 列表组件 - 演示渲染性能
 */
const ProductList = withLogger(
  ({products, onRefresh}: any) => {
    return (
      <View style={styles.listContainer}>
        <Button title="刷新列表" onPress={onRefresh} />
        <ScrollView>
          {products.map((product: any, index: number) => (
            <View key={product.id} style={styles.listItem}>
              <Text>{product.name}</Text>
              <Text>¥{product.price}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  },
  {
    logRenderTime: true,
  },
);

/**
 * 主演示页面
 */
const LoggerDemo = () => {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
  });
  const [products] = useState([
    {id: 1, name: '商品A', price: 100},
    {id: 2, name: '商品B', price: 200},
    {id: 3, name: '商品C', price: 300},
    {id: 4, name: '商品D', price: 400},
    {id: 5, name: '商品E', price: 500},
  ]);
  const [showDebug, setShowDebug] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>withLogger 日志演示</Text>
        <Button
          title={showDebug ? '隐藏日志' : '显示日志'}
          onPress={() => setShowDebug(!showDebug)}
        />
      </View>

      <ScrollView style={styles.content}>
        {/* 计数器演示 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>计数器 Props 变化追踪</Text>
          <Counter
            count={count}
            onIncrement={() => setCount(c => c + 1)}
            onDecrement={() => setCount(c => c - 1)}
          />
        </View>

        {/* 用户信息演示 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>用户信息 Props 变化追踪</Text>
          <UserProfile
            user={user}
            onUpdate={() =>
              setUser({
                name: user.name === '张三' ? '李四' : '张三',
                email: user.email.replace('zhangsan', 'lisi'),
              })
            }
          />
        </View>

        {/* 列表演示 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>列表渲染性能监控</Text>
          <ProductList products={products} onRefresh={() => {}} />
        </View>

        {/* 使用说明 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>使用说明</Text>
          <Text style={styles.instruction}>
            1. 查看控制台日志输出{'\n'}
            2. Props 变化时会高亮显示{'\n'}
            3. 渲染时间超过 16ms 会警告{'\n'}
            4. 点击按钮切换组件状态观察日志
          </Text>
        </View>
      </ScrollView>

      {/* 调试面板 */}
      <LoggerDebugPanel visible={showDebug} />
    </View>
  );
};

export default LoggerDemo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  counterContainer: {
    alignItems: 'center',
  },
  countText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    marginVertical: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
  },
  profileContainer: {
    alignItems: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginVertical: 8,
  },
  listContainer: {
    maxHeight: 300,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  instruction: {
    fontSize: 14,
    color: '#666',
    lineHeight: 24,
  },
});
