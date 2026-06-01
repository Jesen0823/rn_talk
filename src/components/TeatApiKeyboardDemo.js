/**
 * Keyboard API 演示 - 键盘控制
 * API方法：addListener(监听键盘事件)、dismiss(隐藏键盘)
 * 事件类型：keyboardDidShow(键盘显示)、keyboardDidHide(键盘隐藏)
 * 平台特性：跨平台一致
 * 适用场景：键盘状态监听、自定义键盘行为、表单处理等
 */
import {useEffect} from 'react';
import {
  Button,
  Keyboard,
  Platform,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

export default () => {
  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      'keyboardDidShow',
      onKeyboardShow,
    );
    const hideSubscription = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardHide,
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const onKeyboardShow = () => {
    console.log('onKeyboardShow');
  };
  const onKeyboardHide = () => {
    console.log('onKeyboardHide');
  };

  return (
    <View style={styles.root}>
      <TextInput style={styles.input} />
      <Button
        title="按钮"
        onPress={() => {
          Keyboard.dismiss();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    ...Platform.select({
      android: {
        paddingTop: 20,
      },
      ios: {
        paddingTop: 0,
      },
      default: {
        marginTop: 10,
      },
    }),
  },
  input: {
    width: '100%',
    height: 88,
    backgroundColor: '#ee555544',
  },
});
