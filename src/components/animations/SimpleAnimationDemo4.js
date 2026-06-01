import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';
import {Easing} from 'react-native-reanimated';

const SimpleAnimationDemo4 = () => {
  const marginLeftRef = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          Animated.timing(marginLeftRef, {
            toValue: 200,
            duration: 1000,
            useNativeDriver: false,
            // 效果：https://easings.net/#
            //easing:Easing.back(3), // 回拉
            //easing:Easing.ease, // 平缓
            //easing:Easing.bounce, // 弹跳
            //easing:Easing.elastic(4), // 弹性
            //easing:Easing.linear, // 一次方，线性
            //easing:Easing.quad, // 二次函数
            //easing:Easing.cubic, // 三次曲线
            //easing:Easing.bezier(0.8,0.74,0.42,0.82), // 贝赛埃曲线
            easing: Easing.inOut(Easing.elastic(3)), // 叠加
          }).start();
        }}
      />
      <Animated.View style={[styles.view, {marginLeft: marginLeftRef}]} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  view: {
    width: 100,
    height: 100,
    backgroundColor: '#3050FF',
    marginTop: 30,
  },
});

export default SimpleAnimationDemo4;
