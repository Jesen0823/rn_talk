/**
 * FlatList 组件演示 - 垂直列表
 * 组件属性：data(数据源)、renderItem(渲染项)、keyExtractor(唯一标识)、ListHeaderComponent(头部)、
 *          ListFooterComponent(尾部)、ListEmptyComponent(空状态)、ItemSeparatorComponent(分隔线)、
 *          initialNumToRender(初始渲染数量)、numColumns(列数)、inverted(反转)
 * 平台特性：跨平台一致，虚拟列表优化性能
 * 适用场景：长列表展示、数据列表、商品列表等
 */
import React, {useEffect, useRef} from 'react';
import {View, FlatList, Text, StyleSheet} from 'react-native';

const data = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

const FlatListDemo = () => {
  const flatRef = useRef(null);

  const renderItem = itenInfo => {
    const {item, index} = itenInfo;
    return <Text style={styles.txt}>{`List item ${item}-${index}`}</Text>;
  };

  const ListHeader = (
    <View style={styles.header}>
      <Text style={styles.txt}>头部</Text>
    </View>
  );

  const ListFoot = (
    <View style={[styles.header, styles.footer]}>
      <Text style={styles.txt}>尾部</Text>
    </View>
  );

  const ListEmpty = (
    <View style={styles.empty}>
      <Text style={[styles.txt, styles.emptyTxt]}>暂无数据</Text>
    </View>
  );

  useEffect(() => {
    setTimeout(() => {
      flatRef.current.scrollToIndex({
        index: 5,
        //viewPosition:4,
        animated: true, // ⚠️ 修正：原代码拼写错误 animted -> animated
      });
    }, 3000);

    setTimeout(() => {
      flatRef.current.scrollToOffset({
        offset: 200,
      });
    }, 5000);

    setTimeout(() => {
      flatRef.current.scrollToEnd({
        animated: true,
      });
    }, 7000);
  }, []);

  return (
    <FlatList
      ref={flatRef}
      style={styles.flatList}
      data={data}
      renderItem={renderItem}
      keyExtractor={(_, index) => {
        return `item-${index}`;
      }}
      contentContainerStyle={styles.containerStyle}
      showsVerticalScrollIndicator={false}
      onScroll={event => {
        console.log(`onScroll: ${event.nativeEvent.contentOffset.y}`);
      }}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={ListHeader}
      ListFooterComponent={ListFoot}
      ListEmptyComponent={ListEmpty}
      ItemSeparatorComponent={<View style={styles.separator} />}
      initialNumToRender={10}
      inverted={false}
      numColumns={1}
      onViewableItemsChanged={info => {
        //const { viewableItems } = info;
        //console.log(`onViewableItemsChanged: ${viewableItems[0].index}`);
      }}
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
    width: '100%',
    height: 82,
    fontSize: 28,
    color: 'green',
    backgroundColor: '#de888888',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  containerStyle: {
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: '#88dede44',
  },
  header: {
    width: '100%',
    height: 120,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignContent: 'center',
  },
  footer: {
    backgroundColor: 'pink',
  },
  empty: {
    width: '100%',
    height: 400,
    backgroundColor: '#34343499',
    justifyContent: 'center',
    alignContent: 'center',
  },
  emptyTxt: {
    fontSize: 30,
    color: 'white',
    backgroundColor: '#de888800',
  },
  separator: {
    width: '100%',
    height: 2,
    backgroundColor: '#d0d0d0',
  },
});

export default FlatListDemo;
