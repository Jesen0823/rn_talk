import React, {useState, useMemo, useCallback} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const DerivedStateDemo = () => {
  const [items, setItems] = useState([
    {id: 1, name: '商品A', price: 100, quantity: 2},
    {id: 2, name: '商品B', price: 200, quantity: 1},
    {id: 3, name: '商品C', price: 50, quantity: 5},
  ]);

  const summary = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const discount = subtotal >= 500 ? subtotal * 0.1 : 0;
    const tax = (subtotal - discount) * 0.13;
    const total = subtotal - discount + tax;
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal,
      discount,
      tax,
      total,
      totalQuantity,
      itemCount: items.length,
    };
  }, [items]);

  const addItem = useCallback(() => {
    const newId = Math.max(...items.map(i => i.id)) + 1;
    setItems(prev => [
      ...prev,
      {
        id: newId,
        name: `商品${String.fromCharCode(64 + newId)}`,
        price: Math.floor(Math.random() * 200) + 50,
        quantity: Math.floor(Math.random() * 5) + 1,
      },
    ]);
  }, [items]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>派生状态计算</Text>

      {items.map(item => (
        <View key={item.id} style={styles.cartItem}>
          <Text style={styles.cartName}>{item.name}</Text>
          <Text>
            单价: ¥{item.price} × {item.quantity}
          </Text>
          <Text>小计: ¥{item.price * item.quantity}</Text>
        </View>
      ))}

      <Button title="添加商品" onPress={addItem} />

      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>订单汇总</Text>
        <Text>商品数量: {summary.itemCount} 件</Text>
        <Text>商品总数: {summary.totalQuantity} 件</Text>
        <Text>小计: ¥{summary.subtotal.toFixed(2)}</Text>
        {summary.discount > 0 && (
          <Text style={styles.discountText}>
            折扣: -¥{summary.discount.toFixed(2)}
          </Text>
        )}
        <Text>税费(13%): ¥{summary.tax.toFixed(2)}</Text>
        <Text style={styles.totalText}>总计: ¥{summary.total.toFixed(2)}</Text>
      </View>

      <Text style={styles.note}>
        useMemo 确保只有在 items 变化时才重新计算汇总信息， 避免每次渲染都执行
        reduce 计算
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
  cartItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cartName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  discountText: {
    color: '#34c759',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff3b30',
    marginTop: 10,
  },
});

export default DerivedStateDemo;