/**
 * ScrollView 组件演示 - 垂直滚动容器
 * 组件属性：contentContainerStyle(内容容器样式)、keyboardDismissMode(键盘关闭模式)、
 *          keyboardShouldPersistTaps(点击保持键盘)、onMomentumScrollBegin(惯性滚动开始)、
 *          overScrollMode(过度滚动模式)、scrollEnabled(滚动开关)、contentOffset(初始偏移)、
 *          showsVerticalScrollIndicator(垂直滚动条)、stickyHeaderIndices(粘性头部索引)
 * 平台特性：Android特有overScrollMode，iOS特有bounces
 * 适用场景：短列表、表单页面、详情页面等
 */
import {useRef} from 'react';
import {Button, ScrollView, StyleSheet, Text} from 'react-native';

const ScrollViewDemo = () => {
  const array = ['A', 'B', 'C', 'D', 'E'];

  const buildListView = () => {
    const arr = [];
    for (let i = 0; i < 10; i++) {
      arr.push(
        <Text key={`item-${i}`} style={styles.txt}>{`List item ${
          i + 1
        }`}</Text>,
      );
    }
    return arr;
  };

  const scrollRef = useRef(null);

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.root}
      contentContainerStyle={styles.containerStyle}
      keyboardDismissMode="none"
      keyboardShouldPersistTaps="never"
      onMomentumScrollBegin={() => {
        console.log('onMomentumScrollBegin');
      }}
      onScroll={event => {
        console.log(`onScroll: ${event.nativeEvent}`);
      }}
      overScrollMode="never"
      scrollEnabled={true}
      contentOffset={{y: 100}}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[0]}>
      <Text style={styles.txt}>1</Text>
      <Text style={styles.txt}>2</Text>
      <Text style={styles.txt}>3</Text>
      <Text style={styles.txt}>4</Text>
      <Text style={styles.txt}>5</Text>
      {array.map((item, index) => {
        return (
          <Text
            key={`item-${index}`}
            style={styles.txt}>{`item ${index}`}</Text>
        );
      })}
      <Button
        title="滚动到300"
        onPress={() => {
          // scrollTo 方法滚动到指定位置
          scrollRef.current.scrollTo({y: 300, animated: true});
        }}
      />
      <Button
        title="回到顶部"
        onPress={() => {
          // ⚠️ 修正：scrollView 没有 scrollToTop 方法
          // 正确的做法是使用 scrollTo({y: 0, animated: true})
          scrollRef.current.scrollTo({y: 0, animated: true});
        }}
      />
      {buildListView()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  txt: {
    width: '100%',
    height: 56,
    textAlignVertical: 'center',
    fontSize: 24,
    color: 'black',
  },
  containerStyle: {
    paddingHorizontal: 16,
    backgroundColor: '#E0E0E0',
    paddingTop: 10,
  },
});

export default ScrollViewDemo;
