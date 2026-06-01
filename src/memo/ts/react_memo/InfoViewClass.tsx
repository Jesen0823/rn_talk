/**
 * 【类组件性能优化 - shouldComponentUpdate】
 *
 * 知识点：
 * 1. shouldComponentUpdate 生命周期方法
 *    - React 类组件的生命周期方法
 *    - 在 props 或 state 变化后、重新渲染前调用
 *    - 返回 true：继续渲染（默认）
 *    - 返回 false：阻止渲染
 *
 * 2. 与 React.memo 的区别
 *    - React.memo：函数组件使用，返回 true 表示使用缓存
 *    - shouldComponentUpdate：类组件使用，返回 true 表示继续渲染
 *    - 逻辑正好相反！
 *
 * 3. PureComponent 替代方案
 *    - class extends PureComponent
 *    - 自动对 props 和 state 进行浅比较
 *    - 等同于实现了默认的 shouldComponentUpdate
 *
 * 4. 使用建议
 *    - 新项目推荐使用函数组件 + React.memo
 *    - 遗留类组件可考虑重构为函数组件
 *    - 必须使用类组件时，优先考虑 PureComponent
 */
import React from 'react';
import {StyleSheet, View, Image, Text} from 'react-native';

type Props = {
  info: UserInfo;
};

export default class InfoViewClass extends React.Component<Props, any> {
  constructor(props: Props) {
    super(props);
  }

  // shouldComponentUpdate：类组件的手动性能优化手段
  // 返回 true：继续渲染（需要更新）
  // 返回 false：不渲染（使用缓存）
  // 注意：与 React.memo 的返回值含义相反！
  shouldComponentUpdate(
    nextProps: Readonly<Props>,
    nextState: Readonly<any>,
    nextContext: any,
  ): boolean {
    return JSON.stringify(this.props.info) !== JSON.stringify(nextProps.info);
  }

  render(): React.ReactNode {
    const {info} = this.props;

    console.log('render...');

    return (
      <View style={styles.content}>
        <Image style={styles.img} source={{uri: info.avatar}} />
        <Text style={styles.txt}>{info.name}</Text>
        <View style={styles.infoLayout}>
          <Text style={styles.infoTxt}>{info.desc}</Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#353535',
    paddingHorizontal: 16,
    paddingTop: 64,
  },
  img: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: '#ffffff50',
    resizeMode: 'contain',
  },
  txt: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: 24,
  },
  infoLayout: {
    width: '100%',
    backgroundColor: '#ffffff44',
    borderRadius: 12,
    marginTop: 28,
    padding: 8,
  },
  infoTxt: {
    fontSize: 16,
    fontStyle: 'normal',
    color: '#ffffff',
    textAlign: 'auto',
    textAlignVertical: 'center',
  },
});
