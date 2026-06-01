/**
 * TouchableOpacity 组件演示 - 透明度触摸
 * 组件属性：activeOpacity(按下透明度)、onPress(点击)、onLongPress(长按)、
 *          onPressIn(按下)、onPressOut(抬起)、delayLongPress(长按延迟)
 * 平台特性：跨平台一致的透明度效果
 * 适用场景：按钮、可点击区域、列表项等需要触摸反馈的场景
 */
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import React from 'react';

const TouchableOpacityDemo = () => {
  return (
    <View style={styles.root}>
      <TouchableOpacity
        style={styles.button}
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
      </TouchableOpacity>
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
    width: '100%',
    height: 65,
    padding: 20,
    backgroundColor: '#2030ff',
    marginHorizontal: 16,
  },
  txt: {
    fontSize: 36,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default TouchableOpacityDemo;
