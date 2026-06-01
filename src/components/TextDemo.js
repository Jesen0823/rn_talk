/**
 * Text 组件演示 - 文本显示
 * 组件属性：numberOfLines(行数限制)、ellipsizeMode(省略模式)、selectable(可选中)、
 *          selectionColor(选中颜色)、allowFontScaling(字体缩放)、textDecorationLine(装饰线)
 * 平台特性：跨平台一致
 * 适用场景：标题、正文、描述文字等所有文本展示场景
 */
import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default () => {
  return (
    <View style={styles.root}>
      <Text style={styles.texNormal}>写文字011</Text>
      <Text
        style={styles.txt}
        numberOfLines={1}
        ellipsizeMode="tail"
        selectable={true}
        selectionColor="#38ed34"
        allowFontScaling={false}>
        0123456789
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  texNormal: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  txt: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'robotoregular',
    textAlign: 'center',
    color: '#3025ff',
    textAlignVertical: 'center',
    textDecorationLine: 'underline',
    textShadowColor: '#808080',
    textShadowOffset: {width: 2, height: 4},
    textShadowRadius: 8,
  },
});
