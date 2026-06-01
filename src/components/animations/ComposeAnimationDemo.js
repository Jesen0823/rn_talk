import {useRef} from 'react';
import {Animated, Button, StyleSheet, View} from 'react-native';
// 动画的组合

const ComposeAnimationDemo = () => {
  const scale = useRef(new Animated.Value(0)).current;
  const marginLeftRef = useRef(new Animated.Value(0)).current;
  const marginTopRef = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          const moveX = Animated.timing(marginLeftRef, {
            toValue: 200,
            duration: 1000,
            useNativeDriver: false,
          });
          const moveY = Animated.timing(marginTopRef, {
            toValue: 300,
            duration: 500,
            useNativeDriver: false,
          });
          const scaleAnim = Animated.timing(marginTopRef, {
            toValue: 1.5,
            duration: 500,
            useNativeDriver: false,
          });

          //Animated.parallel([moveX,moveY,scaleAnim]).start();
          //Animated.sequence([moveX,moveY,scaleAnim]).start();
          //Animated.stagger(1500,[moveX,moveY,scaleAnim]).start();
          Animated.sequence([
            moveX,
            Animated.delay(500),
            moveY,
            Animated.delay(400),
            scaleAnim,
          ]).start();
        }}
      />
      <Animated.View
        style={[
          styles.view,
          {
            transform: [
              {scale: scale},
              {translateX: marginLeftRef},
              {translateY: marginTopRef},
            ],
          },
        ]}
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

export default ComposeAnimationDemo;
