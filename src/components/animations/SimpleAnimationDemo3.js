import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';

const SimpleAnimationDemo3 = () => {
  const marginLeftRef = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          Animated.spring(marginLeftRef, {
            toValue: 200,
            useNativeDriver: false,

            // 第一组效果
            //bounciness:15,
            //speed:48,
            // 第二组效果
            //tension:40,
            //friction:7,
            // 第三组效果
            stiffness: 100,
            damping: 10,
            mass: 1,
          }).start();
        }}
      />
      <Animated.View style={[styles.view, {marginLeft: marginLeftRef}]} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
  },
  view: {
    width: 100,
    height: 100,
    backgroundColor: '#3050FF',
    marginTop: 30,
  },
});

export default SimpleAnimationDemo3;
