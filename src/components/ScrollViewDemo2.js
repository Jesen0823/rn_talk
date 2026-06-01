/**
 * ScrollView 组件演示 - 水平滚动容器(分页)
 * 组件属性：horizontal(水平滚动)、pagingEnabled(分页模式)、scrollEventThrottle(滚动事件节流)
 * 平台特性：跨平台一致
 * 适用场景：轮播图、横向滑动卡片、Tab切换等
 */
import {ScrollView, View, StyleSheet, Text, Dimensions} from 'react-native';
const {width} = Dimensions.get('window');

const ScrollViewDemo2 = () => {
  return (
    <ScrollView
      style={styles.root}
      horizontal={true}
      pagingEnabled={true}
      scrollEventThrottle={16} //属性 scrollEventThrottle ，可以直接控制 onScroll 的触发频率,约60fps，每16ms触发一次
      onScroll={event => {
        console.log(event.nativeEvent.contentOffset.x);
      }}>
      <View style={{width: width, height: 200, backgroundColor: 'yellow'}} />
      <View style={{width: width, height: 200, backgroundColor: 'red'}} />
      <View style={{width: width, height: 200, backgroundColor: 'blue'}} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: 200,
    backgroundColor: '#F0F0F0',
  },
});

export default ScrollViewDemo2;
