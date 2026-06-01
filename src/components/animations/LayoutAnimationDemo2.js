// 首先需要在工程入口index.js打开动画设置UIManager

import {useState} from 'react';
import {
  Button,
  Image,
  LayoutAnimation,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {testPic} from '../../assets/images/test_pic.png';

export default () => {
  const [showView, setShowView] = useState(false);
  const [showRight, setShowRight] = useState(false);

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
          setShowRight(true);
        }}
      />
      <View
        style={[
          styles.view,
          {flexDirection: showRight ? 'row-reverse' : 'row'},
        ]}>
        <Image style={styles.imgStyle} source={testPic} />
        <Text style={styles.txt}>一行文本一行文本</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  view: {
    width: '100%',
    height: 100,
    backgroundColor: '#F0F0F0',
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  imgStyle: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  txt: {
    fontSize: 20,
    color: '#303030',
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
});
