/**
 * ImageBackground 组件演示 - 背景图片容器
 * 组件属性：source(图片源)、imageStyle(图片样式)、imageRef(图片引用)
 * 平台特性：跨平台一致
 * 适用场景：需要背景图的卡片、头部横幅、登录页面等
 */
import React, {useRef} from 'react';
import {StyleSheet, View, Image, ImageBackground, Text} from 'react-native';

import testBg from '../assets/images/test_bg.png';
import testLogo from '../assets/images/test_logo.png';

export default () => {
  const bgViewRes = useRef(null);
  const bgImgRes = useRef(null);

  return (
    <View style={styles.root}>
      <ImageBackground
        style={styles.viewStyle}
        imageStyle={styles.imgStyle}
        source={testBg}
        ref={bgViewRes}
        imageRef={bgImgRes}>
        <Image style={styles.icon_logo} source={testLogo} />
        <Text style={styles.txtName}>
          {`天地汇滑雪俱乐部\n`}
          <Text style={styles.aprtTex}>{`哈尔滨总部\n\n`}</Text>
          <Text style={styles.phoneTxt}>*** *** *** 33809</Text>
        </Text>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
  },
  viewStyle: {
    width: '100%',
    height: 150,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  imgStyle: {
    resizeMode: 'cover',
    borderRadius: 12,
  },
  icon_logo: {
    width: 52,
    height: 52,
    marginLeft: 18,
    marginTop: 20,
  },
  txtName: {
    fontSize: 24,
    color: 'white',
    marginLeft: 10,
    marginTop: 20,
    fontWeight: 'bold',
  },
  aprtTex: {
    fontSize: 20,
    color: '#FFFFFFA0',
    fontWeight: 'normal',
  },
  phoneTxt: {
    fontSize: 26,
    color: 'white',
  },
});
