/**
 * Button 组件演示
 * 组件属性：title(按钮文字)、color(按钮颜色)、onPress(点击回调)、disabled(禁用状态)
 * 平台特性：iOS 默认圆角样式，Android 默认矩形带阴影样式
 * 适用场景：简单的按钮交互，表单提交、操作触发等
 */
import {View, StyleSheet, Button} from 'react-native';
// button 不支持style属性
const ButtonDemo = () => {
  return (
    <View style={styles.root}>
      <Button
        title="按 钮"
        color={'green'}
        onPress={() => {
          console.log('onPress');
        }}
        disabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
});

export default ButtonDemo;
