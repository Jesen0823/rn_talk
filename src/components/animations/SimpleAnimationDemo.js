/**
 * 【SimpleAnimationDemo - 基础动画演示】
 *
 * 知识点：
 * 1. Animated.Value - 创建动画值
 * 2. Animated.timing - 创建定时动画
 * 3. useNativeDriver - 使用原生驱动提升性能
 * 4. start() - 启动动画
 *
 * 动画原理：
 * - 通过 Animated.Value 管理动画状态
 * - 使用 Animated.timing 定义动画时间和目标值
 * - 通过 useNativeDriver: true 让动画在原生线程执行，避免JS线程阻塞
 *
 * 适用场景：
 * - 页面过渡动画
 * - 元素位移动画
 * - 透明度/缩放动画
 *
 * ⚠️ 注意事项：
 * - 尽量使用 useNativeDriver: true 提升性能
 * - 只有 layout 属性（如 transform、opacity）支持原生驱动
 * - layout 属性（如 width、height、margin）不支持原生驱动
 */
import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';

const SimpleAnimationDemo = () => {
  // 使用 useRef 创建动画值，避免重复创建
  const marginLeftRef = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    // 重置动画值到初始位置
    marginLeftRef.setValue(0);

    // 创建并启动动画
    Animated.timing(marginLeftRef, {
      toValue: 200,        // 目标值
      duration: 1000,      // 动画时长（毫秒）
      useNativeDriver: false, // marginLeft 不支持原生驱动，必须设为 false
      // ⚠️ 注意：只有 transform 和 opacity 可以设为 true
    }).start(() => {
      // 动画完成回调
      console.log('动画完成');
    });
  };

  return (
    <View style={styles.root}>
      <Button title="开始动画" onPress={startAnimation} />
      <Animated.View style={[styles.view, {marginLeft: marginLeftRef}]} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    padding: 20,
  },
  view: {
    width: 100,
    height: 100,
    backgroundColor: '#3050FF',
    marginTop: 30,
    borderRadius: 8,
  },
});

export default SimpleAnimationDemo;