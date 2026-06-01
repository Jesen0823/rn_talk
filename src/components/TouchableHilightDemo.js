/**
 * TouchableHighlight 组件演示 - 高亮触摸
 * 组件属性：underlayColor(高亮颜色)、activeOpacity(透明度)、onPress(点击)、
 *          onLongPress(长按)、onPressIn(按下)、onPressOut(抬起)、delayLongPress(长按延迟)
 * 平台特性：Android默认有波纹效果
 * 适用场景：需要高亮反馈的按钮、可点击卡片等
 */
import React from 'react';
import {StyleSheet, View, Text, TouchableHighlight} from 'react-native';
// 只能有一个子节点
// 必须复写onPress()才有点击效果
export default () => {
  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={styles.button}
        underlayColor="#00dcb4"
        activeOpacity={0.7} // 0~1不透明度变化范围
        onPress={() => {
          console.log('onPress...');
        }}
        onLongPress={() => {
          console.log('onLongPress...');
        }}
        onPressIn={() => {
          console.log('onPressIn...');
        }}
        onPressOut={() => {
          console.log('onPressOut...');
        }}
        delayLongPress={1000}>
        <Text style={styles.txt}>点击吧</Text>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  button: {
    width: 300,
    height: 65,
    justifyContent: 'center',
    backgroundColor: '#20d5ff',
    alignItems: 'center',
  },
  txt: {
    fontSize: 36,
    color: 'white',
    fontWeight: 'bold',
  },
});
