/**
 * 【withAuth 使用示例 - 会员功能演示】
 *
 * 本文件演示如何在不同页面使用 withAuth 进行权限控制
 */
import React from 'react';
import {View, Text, Button, StyleSheet, FlatList, Alert} from 'react-native';
import withAuth, {AuthProvider, useAuth} from './withAuth';

/**
 * 普通商品列表 - 所有登录用户可见
 */
const ProductList = (props: any) => {
  const products = [
    {id: 1, name: '基础版商品', price: 99},
    {id: 2, name: '标准版商品', price: 199},
    {id: 3, name: '高级版商品', price: 299},
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>商品列表（所有用户可见）</Text>
      <Text style={styles.userInfo}>当前用户：{props.user.name}</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>¥{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
};

// 所有登录用户可见
const ProductListWithAuth = withAuth(ProductList);

/**
 * VIP 专属商品 - 仅 VIP 和 Admin 可见
 */
const VIPProductList = (props: any) => {
  const vipProducts = [
    {id: 1, name: 'VIP专属商品A', price: 999},
    {id: 2, name: 'VIP专属商品B', price: 1999},
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>VIP专属商品</Text>
      <Text style={styles.vipBadge}>⭐ VIP</Text>
      <FlatList
        data={vipProducts}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.vipItem}>{item.name}</Text>
            <Text style={styles.vipPrice}>¥{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
};

// 仅 VIP 和 Admin 可访问
const VIPProductWithAuth = withAuth(VIPProductList, {
  requiredRole: 'vip',
  unauthorizedMessage: '此功能仅VIP会员可用，开通VIP享受更多权益',
});

/**
 * 管理后台 - 仅 Admin 可见
 */
const AdminPanel = (props: any) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>管理后台</Text>
      <Text style={styles.adminBadge}>👑 管理员</Text>
      <View style={styles.adminContent}>
        <Text style={styles.adminText}>用户管理</Text>
        <Text style={styles.adminText}>订单管理</Text>
        <Text style={styles.adminText}>商品管理</Text>
        <Text style={styles.adminText}>数据统计</Text>
      </View>
    </View>
  );
};

// 仅 Admin 可访问
const AdminPanelWithAuth = withAuth(AdminPanel, {
  requiredRole: 'admin',
  unauthorizedMessage: '管理后台仅管理员可访问',
});

/**
 * 主页面 - 整合所有功能
 */
const AuthDemoPage = () => {
  const {user, logout} = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>权限控制演示</Text>
        {user && (
          <View style={styles.userBadge}>
            <Text style={styles.userBadgeText}>
              {user.name} ({user.role})
            </Text>
            <Button title="退出" onPress={logout} />
          </View>
        )}
      </View>

      <FlatList
        data={[1, 2, 3]}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({item, index}) => {
          if (index === 0) return <ProductListWithAuth />;
          if (index === 1) return <VIPProductWithAuth />;
          return <AdminPanelWithAuth />;
        }}
      />
    </View>
  );
};

/**
 * 带 AuthProvider 的包装
 */
export default function AuthDemo() {
  return (
    <AuthProvider>
      <AuthDemoPage />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userBadgeText: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  userInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  vipBadge: {
    color: '#FFD700',
    fontSize: 14,
    marginBottom: 12,
  },
  vipItem: {
    fontSize: 16,
  },
  vipPrice: {
    fontSize: 16,
    color: '#FF6B00',
    fontWeight: 'bold',
  },
  adminBadge: {
    fontSize: 14,
    marginBottom: 12,
  },
  adminContent: {
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  adminText: {
    fontSize: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
});
