/**
 * 基础API演示
 * API内容：Alert(弹窗)、Platform(平台判断)、Dimensions(屏幕尺寸)、StyleSheet(样式工具)
 * 平台特性：Platform.select实现平台差异化
 * 适用场景：平台适配、屏幕适配、样式处理、调试输出等
 */
import {
  Alert,
  Button,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default () => {
  return (
    <View style={styles.root}>
      <Button
        title="按钮"
        onPress={() => {
          // eslint-disable-next-line no-alert
          alert('提示信息');

          const buttons = [
            {text: '取消', onPress: () => console.info('取消了')},
            {text: '确定', onPress: () => console.debug('确定了')},
            {text: '不知道', onPress: () => console.warn('不知道了')},
          ];
          Alert.alert('标题', '内容内容。。。', buttons);

          // console占位符
          const obj = {name: '小喵', color: '花色'};
          console.log('这是个对象 %o', obj);
          console.log(
            '%c这行日志准备用红色，大字号',
            'color:red; font-size:x-large',
          );
          console.log(
            '%c这行日志准备用绿色，小字号',
            'color:green; font-size:x-small',
          );
          // console输出组件树
          const viewLayout = (
            <View>
              <Text style={{fontSize: 20, color: 'red'}}>文字</Text>
            </View>
          );
          console.log(viewLayout);
          // console分组输出
          console.group();
          console.log('第1行日志');
          console.log('第2行日志');
          console.log('第3行日志');
          console.group();
          console.log('二级分组，第1行日志');
          console.log('二级分组，第2行日志');
          console.log('二级分组，第3行日志');
          console.groupEnd();
          console.groupEnd();
        }}
      />

      <Button
        title="按钮2"
        onPress={() => {
          console.log(Platform.OS);
          console.log(Platform.Version);
          console.log(Platform.constants);
          console.log(Platform.isTV);
          const style = Platform.select({
            android: {
              marginTop: 20,
            },
            ios: {
              marginTop: 0,
            },
            default: {
              marginTop: 10,
            },
          });
          console.log(style);

          // style的compose避免重复绘制，更推荐，而不是数组
          const s1 = {
            fontSize: 18,
          };
          const s2 = {
            fontSize: 20,
            color: 'red',
          };
          const composeStyle = StyleSheet.compose(s1, s2);
          console.log(composeStyle);
          // style的flatten同样的样式可以覆盖
          const flattenStyle = StyleSheet.flatten(s1, s2);
          console.log(flattenStyle);
          // 全屏，上下左右默认为0
          console.log(StyleSheet.absoluteFill);
          // 头发丝尺寸 常量0.363636
          console.log(StyleSheet.hairlineWidth);
          // 屏幕像素
          console.log(Dimensions.get('screen').scale);
          console.log(1 / Dimensions.get('screen').scale); // 实际上就是0.363636
        }}
      />
      <View style={styles.absoluteFillTest} />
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
  absoluteFillTest: {
    ...StyleSheet.absoluteFill, // 全屏，上下左右默认为0
    backgroundColor: '#FF000030',
  },
});
