/**
 * 【useMemo 实战 - 消费清单总金额计算】
 *
 * 本文件演示 useMemo 的实际应用场景：
 *
 * 一、useMemo 用于计算结果缓存
 * calculateTotal：
 * - 使用 useMemo 包裹金额合计计算逻辑
 * - 当 data 变化时才重新计算，否则使用缓存值
 * - 避免每次渲染都执行昂贵的 reduce 计算
 *
 * 二、useMemo 用于组件缓存
 * totalAmountView：
 * - 将整个 JSX 结构作为 useMemo 的返回值
 * - 整个底部合计视图会被缓存
 * - data 未变化时不重新创建视图对象
 *
 * 三、useCallback 用于函数缓存
 * onItemPress：
 * - 缓存点击回调函数
 * - 配合 FlatList 的 keyExtractor 和 renderItem
 * - 避免子组件因函数引用变化而重新渲染
 *
 * 四、性能分析
 * - 不使用 useMemo：每次渲染都执行 reduce 计算
 * - 使用 useMemo：只有 data 变化时才计算
 * - FlatList 自带虚拟化，但函数引用稳定性仍很重要
 */
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Switch,
  Button,
  TouchableOpacity,
} from 'react-native';
import React, {useCallback, useMemo, useState} from 'react';
import {ListData, ListData2, TypeColors} from '../../../constants/Data';

export default () => {
  const [data, setData] = useState<any>(ListData);

  const [showType, setShowType] = useState<boolean>(true);

  // 用useMemo包裹计算逻辑，对计算缓存
  // 如果计算结果不变，就不必重新渲染
  const calculateTotal = useMemo(() => {
    console.log('计算一次合计结果');
    return data
      .map((item: any) => item.amount)
      .reduce((pre: number, cur: number) => pre + cur);
  }, [data]);

  // 也可以对一个组件整体进行缓存
  const totalAmountView = useMemo(() => {
    const total = data
      .map((item: any) => item.amount)
      .reduce((pre: number, cur: number) => pre + cur);

    console.log('totalAmountView整体缓存');
    return (
      <View style={styles.totalLayout}>
        <Text style={styles.totalTxt}>{total}</Text>
        <Text style={styles.totalTxt}>TOTAL: </Text>
      </View>
    );
  }, [data]);

  // 用useCallback对点击事件进行缓存
  // 避免onItemPress被重复创建
  const onItemPress = useCallback(
    (item: any, index: number) => () => {
      console.log(`click: ${JSON.stringify(item)} - ${index}`);
    },
    [],
  );

  const renderItem = ({item, index}: any) => {
    const styles = StyleSheet.create({
      itemLayout: {
        width: '100%',
        padding: 16,
        flexDirection: 'column',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
      },
      labelRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
      },
      txt: {
        flex: 1,
        fontSize: 14,
        color: '#666',
      },
      txtFirst: {
        flex: 0.4,
      },
      txtSecond: {
        flex: 0.3,
      },
      txtLast: {
        flex: 0.6,
      },
      valueRow: {
        marginTop: 10,
      },
      txtValue: {
        flex: 1,
        fontSize: 18,
        color: '#333',
        fontWeight: 'bold',
      },
      typeLayout: {
        flex: 0.3,
      },
      typeTxt: {
        width: 20,
        height: 20,
        backgroundColor: 'red',
        textAlign: 'center',
        textAlignVertical: 'center',
        color: 'white',
        borderRadius: 4,
        fontWeight: 'bold',
      },
    });

    return (
      <TouchableOpacity
        style={styles.itemLayout}
        onPress={onItemPress(item, index)}>
        <View style={styles.labelRow}>
          <Text style={[styles.txt, styles.txtFirst]}>序号</Text>
          {showType && <Text style={[styles.txt, styles.txtSecond]}>类型</Text>}
          <Text style={styles.txt}>消费名称</Text>
          <Text style={[styles.txt, styles.txtLast]}>消费金额</Text>
        </View>
        <View style={[styles.labelRow, styles.valueRow]}>
          <Text style={[styles.txtValue, styles.txtFirst]}>{item.index}</Text>
          {showType && (
            <View style={styles.typeLayout}>
              <Text
                style={[
                  styles.typeTxt,
                  {
                    backgroundColor:
                      TypeColors[item.type as keyof typeof TypeColors],
                  },
                ]}>
                {item.type}
              </Text>
            </View>
          )}
          <Text style={styles.txtValue}>{item.name}</Text>
          <Text style={[styles.txtValue, styles.txtLast]}>{item.amount}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.root}>
      <View style={styles.titleLayout}>
        <Text style={styles.titleTxt}>消费清单</Text>
        <Switch
          style={styles.switch}
          value={showType}
          onValueChange={value => setShowType(value)}
        />
        <Button
          title="切换数据"
          onPress={() => {
            setData(ListData2);
          }}
        />
      </View>
      <FlatList
        data={data}
        keyExtractor={(item, index) => `${index}-${item.index}-${item.name}`}
        renderItem={renderItem}
      />
      <View style={styles.bottomLayout}>
        <View style={styles.totalLayout}>
          <Text style={styles.totalTxt}>{calculateTotal}</Text>
          <Text style={styles.totalTxt}>合计：</Text>
        </View>
        {totalAmountView}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  titleLayout: {
    width: '100%',
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  titleTxt: {
    fontSize: 18,
    color: '#333333',
    fontWeight: 'bold',
  },
  totalLayout: {
    width: '100%',
    height: 60,
    flex: 1,
    flexDirection: 'row-reverse',
    backgroundColor: '#FFDDAA88',
    borderTopWidth: 1,
    borderTopColor: '#C0C0C0',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  totalTxt: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  switch: {
    position: 'absolute',
    right: 16,
  },
  bottomLayout: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
