/**
 * 【类组件 Ref 使用】
 *
 * 知识点：
 *
 * 一、类组件 Ref 创建
 * 1. 使用 React.createRef() 创建 ref
 * 2. 通过 ref 属性绑定到组件
 * 3. ref.current 指向组件实例
 *
 * 二、类组件实例方法暴露
 * 1. 类组件方法可以直接定义为实例方法
 * 2. 通过 ref.current.method() 调用
 * 3. 无需 forwardRef 或 useImperativeHandle
 *
 * 三、createRef vs useRef
 * 1. createRef：每次渲染创建新的 ref（用于类组件）
 * 2. useRef：保持引用稳定（用于函数组件）
 * 3. 本质区别：引用稳定性
 *
 * 四、本案例说明
 * - 使用 createRef 创建 ref
 * - 定义 customFocus、customBlur 实例方法
 * - 父组件通过 ref 调用这些方法
 *
 * 五、函数组件 vs 类组件
 * 函数组件需要 forwardRef + useImperativeHandle
 * 类组件天然支持（但已不推荐新项目使用类组件）
 */
import React from 'react';
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
  LayoutAnimation,
} from 'react-native';
import iconClose from '../assets/images/icon_close1.png';
import iconTip from '../assets/images/icon_tip.png';
import iconDone from '../assets/images/icon_done.png';

export default class CustomInputClass extends React.Component {
  inputRef = React.createRef<TextInput>();

  state = {
    value: '',
  };

  constructor(props: any) {
    super(props);
    this.state = {
      value: '',
    };
  }

  // 向外暴露接口
  customFocus() {
    this.inputRef.current?.focus();
  }
  // 向外暴露接口
  customBlur() {
    this.inputRef.current?.blur();
  }

  render() {
    const {value} = this.state;

    return (
      <View style={styles.root}>
        <View
          style={[
            styles.inputWrap,
            {
              borderColor: !value
                ? '#888'
                : value?.length === 11
                ? '#6DC781'
                : '#EE3333',
            },
          ]}>
          <TextInput
            ref={this.inputRef}
            style={styles.input}
            value={value}
            keyboardType="number-pad"
            onChangeText={v => {
              LayoutAnimation.spring();
              this.setState({
                value: v,
              });
            }}
            maxLength={11}
          />
          {value.length > 0 && (
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => {
                LayoutAnimation.Presets.easeInEaseOut;
                this.setState({
                  value: '',
                });
              }}>
              <Image style={styles.closeImg} source={iconClose} />
            </TouchableOpacity>
          )}
        </View>
        {!value ? (
          <>
            <View style={styles.tipLayout}>
              <Image style={styles.tipImg} source={iconTip} />
              <Text style={[styles.tipTxt, {color: '#343434'}]}>
                {'请输入手机号'}
              </Text>
            </View>
          </>
        ) : value.length < 11 ? (
          <>
            <View style={styles.tipLayout}>
              <Image style={styles.tipImg} source={iconTip} />
              <Text style={[styles.tipTxt, {color: '#EE3333'}]}>
                {'请输入正确的手机号'}
              </Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.tipLayout}>
              <Image style={styles.tipImg} source={iconDone} />
              <Text style={[styles.tipTxt, {color: '#6DC781'}]}>
                {'输入符合要求'}
              </Text>
            </View>
          </>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    backgroundColor: '#F0F0F0',
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingTop: 64,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderStyle: 'solid',
    borderWidth: 2,
  },
  input: {
    height: 68,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'left',
    textAlignVertical: 'center',
    padding: 16,
  },
  closeBtn: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    right: 16,
  },
  closeImg: {
    width: 42,
    height: 42,
    padding: 6,
    resizeMode: 'contain',
  },
  tipLayout: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 6,
  },
  tipImg: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 16,
  },
  tipTxt: {
    marginLeft: 8,
    fontSize: 14,
  },
});
