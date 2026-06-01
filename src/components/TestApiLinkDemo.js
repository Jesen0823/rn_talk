/**
 * Linking与像素适配API演示
 * 内容：Linking(链接跳转)、PixelRatio(像素适配)、BackHandler(返回键)、Dimensions(屏幕尺寸)
 * 平台特性：跨平台一致
 * 适用场景：URL跳转、电话/短信/邮件、屏幕适配、返回键处理等
 */
import {useEffect} from 'react';
import {
  Alert,
  BackHandler,
  Button,
  Dimensions,
  Linking,
  PixelRatio,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// openURL()、canOpenURL()
// 用来打开网页连接、地图定位、拨打电话、发送短信、发送邮件、跳转应用

export default () => {
  useEffect(() => {
    const subcription = Dimensions.addEventListener(
      'change',
      (window, screen) => {
        console.log(`subcription window: ${window}`);
        console.log(`subcription screen: ${screen}`);
      },
    );
    BackHandler.addEventListener('hardwareBackPress', backForAndroid);

    return () => {
      subcription.remove();
      BackHandler.removeEventListener('hardwareBackPress', backForAndroid);
    };
  }, []);

  // 针对Android返回键拦截，返回true则业务自己消费
  const backForAndroid = () => {
    return false;
  };

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          //const url = 'https://www.baidu.com/';
          //if(Linking.canOpenURL(url)){
          //    Linking.openURL(url);
          //}
          // 跳转地图
          //Linking.openURL('geo:37.2122,12.22');
          // 跳转拨号面板
          Linking.openURL('tel:10086');
          // 发短信
          Linking.openURL('smsto:10086');
          // 发邮件
          Linking.openURL('mailto:10086@qq.com');
          // 跳转应用
          Linking.openURL('');
        }}
      />
      <Button
        title="按钮-PixeRatio"
        onPress={() => {
          // PixeRatio 2.625
          // 屏幕物理像素和真实像素的比例
          // 两个是一样的：
          console.log(PixelRatio.get());
          console.log(Dimensions.get('screen').scale);
          // 针对安卓字体缩放比例
          console.log(PixelRatio.getFontScale());
          // 设计尺寸对应的真实尺寸大小，如2.625*200=525
          console.log(PixelRatio.getPixelSizeForLayoutSize(200));
          // roundToNearestPixel最接近的正确值
          // 因为浮点数可能会积累误差，造成UI尺寸异常
          PixelRatio.roundToNearestPixel(32.1);
        }}
      />
      <View style={styles.testView}>
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
        <View style={styles.testSubView} />
      </View>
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
  testView: {
    width: '100%',
    backgroundColor: 'red',
  },
  testSubView: {
    width: '100%',
    backgroundColor: 'green',
    height: 32.1,
    //height:PixelRatio.roundToNearestPixel(32.1), // 修正
  },
});
