/**
 * SectionList 组件演示 - 分组列表
 * 组件属性：sections(分组数据)、renderSectionHeader(分组头部)、stickySectionHeadersEnabled(粘性头部)、
 *          scrollToLocation(滚动到指定位置)
 * 平台特性：跨平台一致，粘性头部效果
 * 适用场景：联系人列表、分类列表、分组数据展示等
 */
import {SectionList, StatusBar, StyleSheet, Text, View} from 'react-native';
import {SectionData} from '../constants/Data';
import {useEffect, useRef} from 'react';

const SectionHeader = ({section}) => {
  return <Text style={styles.sectionHeaderTxt}>{section.type}</Text>;
};

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

const SectionListDemo = () => {
  const sectionRef = useRef(null);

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

  useEffect(() => {
    setTimeout(() => {
      sectionRef.current.scrollToLocation({
        sectionIndex: 1,
        itemIndex: 3, // 会将section也算上
        //viewPosition:0,
        animated: true,
      });
    }, 2000);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        animated={true}
        translucent={true}
        hidden={false}
      />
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
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
  },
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
    backgroundColor: 'red',
    justifyContent: 'center',
    alignContent: 'center',
  },
  footer: {
    backgroundColor: 'pink',
  },
  sectionHeaderTxt: {
    width: '100%',
    height: 56,
    backgroundColor: '#DDDDDD',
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

export default SectionListDemo;
