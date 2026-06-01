/**
 * Switch 组件演示 - 开关控件
 * 组件属性：value(开关状态)、onValueChange(状态变化回调)、trackColor(轨道颜色)、thumbColor(滑块颜色)
 * 平台特性：iOS圆形滑块，Android矩形滑块
 * 适用场景：开关设置、选项切换、功能启用/禁用等
 */
import {useState} from 'react';
import {StyleSheet, View, Switch} from 'react-native';

export default () => {
  const [switchValue, setSwitchValue] = useState(true);

  return (
    <View style={styles.root}>
      <Switch
        value={switchValue}
        onValueChange={value => {
          console.log('value=$(value)');
          setSwitchValue(value);
        }}
        trackColor={{true: 'red', false: '#808080'}}
        thumbColor={switchValue ? '#2030ff' : '#303030'}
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
