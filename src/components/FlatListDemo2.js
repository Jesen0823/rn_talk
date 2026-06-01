/**
 * FlatList 组件演示 - 水平列表
 * 组件属性：horizontal(水平滚动)、showsHorizontalScrollIndicator(水平滚动条)
 * 平台特性：跨平台一致
 * 适用场景：横向滑动列表、轮播图、横向商品展示等
 */
import React from 'react';
import {View, FlatList, Text, StyleSheet} from 'react-native';

const data = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

const FlatListDemo2 = () => {
  const renderItem = itenInfo => {
    const {item, index} = itenInfo;
    return <Text style={styles.txt}>{`List item ${item}-${index}`}</Text>;
  };

  return (
    <FlatList
      style={styles.flatList}
      data={data}
      renderItem={renderItem}
      keyExtractor={(_, index) => {
        return `item-${index}`;
      }}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  flatList: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  txt: {
    width: 200,
    height: 200,
    fontSize: 28,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: 'green',
    backgroundColor: '#de888888',
  },
  containerStyle: {
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: '#88dede44',
  },
});

export default FlatListDemo2;
