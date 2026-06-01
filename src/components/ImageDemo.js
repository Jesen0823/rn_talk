/**
 * Image 组件演示
 * 组件属性：source(图片源)、defaultSource(默认图)、blurRadius(模糊度)、fadeDuration(渐入时长)、
 *          resizeMode(缩放模式)、onLoad(加载完成回调)
 * 平台特性：iOS支持WebP，Android需额外配置
 * 适用场景：头像、图标、商品图片、图文展示等
 */
import React, {useEffect, useRef} from 'react';
import {StyleSheet, View, Image} from 'react-native';

import testPic from '../assets/images/test_pic.png';
import {imageUrl} from '../constants/Uri';

export default () => {
  const imageRef = useRef(null);

  useEffect(() => {
    Image.getSize(
      imageUrl,
      (width, height) => {
        console.log(`image width=${width}, height=${height}`);
      },
      error => {
        console.log('error');
      },
    );
  }, []);

  return (
    <View style={styles.root}>
      <Image
        ref={imageRef}
        source={{uri: imageUrl}}
        style={styles.img}
        defaultSource={testPic}
        blurRadius={1}
        fadeDuration={500}
        onLoad={() => {
          console.log('image loading...');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
  },
  img: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    backgroundColor: '#a0a0a0',
  },
});
