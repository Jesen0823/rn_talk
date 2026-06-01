import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';

const SimpleAnimationDemo2 = () => {
  const rotateRef = useRef(new Animated.Value(0)).current;

  const rotateValue = rotateRef.interpolate({
    inputRange: [0, 30],
    outputRange: ['0deg', '30deg'],
  });

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          Animated.timing(rotateRef, {
            toValue: 300,
            duration: 1000,
            useNativeDriver: false,
          }).start();
        }}
      />
      <Animated.View
        style={[styles.view, {transform: [{rotate: rotateValue}]}]}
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
    marginTop: 60,
    marginLeft: 60,
  },
});

export default SimpleAnimationDemo2;
