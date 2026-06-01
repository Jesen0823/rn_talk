import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';
// 矢量动画
const SimpleAnimationDemo5 = () => {
  const vector = useRef(new Animated.ValueXY({x: 0, y: 0})).current;

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          Animated.timing(vector, {
            toValue: {x: 300, y: 400},
            duration: 1000,
            useNativeDriver: false,
          }).start();
        }}
      />
      <Animated.View
        style={[styles.view, {marginLeft: vector.x, marginTop: vector.y}]}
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
  view: {
    width: 100,
    height: 100,
    backgroundColor: '#3050FF',
    marginTop: 30,
  },
});

export default SimpleAnimationDemo5;
