/**
 * Hooks与Android API演示
 * 内容：useBackHandler(返回键拦截)、PermissionsAndroid(权限管理)、ToastAndroid(Toast提示)
 * 平台特性：仅Android平台可用
 * 适用场景：Android返回键处理、权限申请、轻量级提示等
 */
import {useEffect} from 'react';
import {
  Button,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from 'react-native';
import {useBackHandler} from '@react-native-community/hooks';
// 1. hooks使用，代替BackHandler
// 安装：npm i @react-native-community/hooks

// 2. android权限
// 权限检查 PermissionsAndroid.check()

// 3. android的Toast
//ToastAndroid.show('拦截了返回');

export default () => {
  // hooks代替BackHandler,直接返回是否拦截
  useBackHandler(() => {
    ToastAndroid.show('拦截了返回', ToastAndroid.SHORT);
    // 但是没有效果，Android原生不支持
    ToastAndroid.showWithGravity(
      '拦截了返回',
      ToastAndroid.SHORT,
      ToastAndroid.CENTER,
    );

    return true;
  });

  useEffect(() => {
    // hooks代替
    //BackHandler.addEventListener('hardwareBackPress',backForAndroid);

    return () => {
      // hooks代替
      //BackHandler.removeEventListener('hardwareBackPress',backForAndroid);
    };
  }, []);

  // hooks代替
  // 针对Android返回键拦截，返回true则业务自己消费
  //const backForAndroid = ()=>{
  //    return false;
  //};

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          PermissionsAndroid.check('android.permission.READ_EXTERNAL_STORAGE');
          // 列出所有权限
          console.log(PermissionsAndroid.PERMISSIONS);
        }}
      />
      <Button
        title="按钮"
        onPress={() => {
          // 检查权限，否则申请权限
          const needPermissions =
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;
          PermissionsAndroid.check(needPermissions).then(result => {
            console.log(result);
            if (!result) {
              PermissionsAndroid.request(needPermissions).then(status => {
                console.log(status);
              });
            }
          });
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
});
