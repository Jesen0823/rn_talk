// 首先需要在工程入口index.js打开动画设置UIManager

import {useState} from 'react';
import {Button, LayoutAnimation, StyleSheet, View} from 'react-native';

export default () => {
  const [showView, setShowView] = useState(false);

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          LayoutAnimation.configureNext(
            //LayoutAnimation.Presets.linear,
            //LayoutAnimation.Presets.spring,
            LayoutAnimation.Presets.easeInEaseOut,
            () => {
              console.log('动画结束');
            },
            () => {
              console.log('动画异常');
            },
          );
          setShowView(true);
        }}
      />
      {showView && <View style={styles.view} />}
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
    width: 100,
    height: 100,
    backgroundColor: '#ee55dd88',
    marginTop: 20,
  },
});
