/**
 * RefreshControl 组件演示 - 下拉刷新
 * 组件属性：refreshing(刷新状态)、onRefresh(刷新回调)、colors(指示器颜色)、tintColor(指示器颜色)
 * 平台特性：iOS原生刷新动画，Android自定义动画
 * 适用场景：列表下拉刷新、页面刷新等
 */
import {
  SectionList,
  StyleSheet,
  Text,
  View,
  RefreshControl,
} from 'react-native';
import {SectionData} from '../constants/Data';
import {useEffect, useRef, useState} from 'react';

const SectionHeader = ({section}) => {
  return <Text style={styles.sectionHeaderTxt}>{section.type}</Text>;
};

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

const RefreshControlDemo = () => {
  const sectionRef = useRef(null);
  const [refreshing, setRefreshing] = useState(false);

  const myRenderItem = ({item, index, section}) => {
    return <Text style={styles.txt}>{item}</Text>;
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

  useEffect(() => {}, []);

  return (
    <SectionList
      ref={sectionRef}
      style={styles.sectionStyle}
      sections={SectionData}
      renderItem={myRenderItem}
      keyExtractor={(item, index) => `${item}-${index}`}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.containerStyle}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={ListHeader}
      ListFooterComponent={ListFoot}
      renderSectionHeader={SectionHeader}
      ItemSeparatorComponent={ItemSeparator}
      stickySectionHeadersEnabled={true}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            // request network
            setRefreshing(true);
            setTimeout(() => {
              setRefreshing(false);
            }, 1000);
            console.log('onRefresh');
          }}
        />
      }
      onEndReached={() => {
        console.log('onEndReached');
        // request next page
      }}
      onEndReachedThreshold={0.2} // 0-1之间
    />
  );
};

const styles = StyleSheet.create({
  sectionStyle: {
    width: '100%',
    height: '100%',
  },
  txt: {
    width: '100%',
    height: 82,
    fontSize: 28,
    color: '#333333',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  containerStyle: {
    backgroundColor: '#E0E0E0',
  },
  header: {
    width: '100%',
    height: 120,
    backgroundColor: '#FF222288',
    justifyContent: 'center',
    alignContent: 'center',
  },
  footer: {
    backgroundColor: 'pink',
  },
  sectionHeaderTxt: {
    width: '100%',
    height: 56,
    backgroundColor: '#DDEEDD',
    textAlignVertical: 'center',
    fontSize: 24,
    paddingLeft: 16,
    color: '#333333',
  },
  separator: {
    width: '100%',
    height: 2,
    backgroundColor: '#d0d0d0',
  },
});

export default RefreshControlDemo;
