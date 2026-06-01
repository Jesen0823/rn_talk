/* eslint-disable react-native/no-inline-styles */
/**
 * 【useImperativeHandle - 自定义暴露接口】
 *
 * 知识点：
 *
 * 一、useImperativeHandle 作用
 * 1. 自定义 ref 暴露的内容
 * 2. 不暴露原生元素，而是暴露自定义方法
 * 3. 提供更清晰的 API 接口
 *
 * 二、语法详解
 * useImperativeHandle(ref, createHandle, [deps])
 * - ref: forwardRef 传递的 ref
 * - createHandle: 返回要暴露的对象
 * - deps: 依赖数组，控制何时更新
 *
 * 三、使用场景
 * 1. 封装组件库，提供统一 API
 * 2. 限制子组件暴露的方法（安全性）
 * 3. 提供更符合业务的方法名
 *
 * 四、本案例说明
 * - 自定义接口名：customFocus、customBlur
 * - 内部调用原生 TextInput 的 focus、blur
 * - 外部调用更语义化，更易理解
 *
 * 五、注意事项
 * 1. 不要滥用 useImperativeHandle
 * 2. 优先考虑 Props 传递回调
 * 3. 确保暴露的接口稳定
 */
import React from 'react';
import {forwardRef, useImperativeHandle, useRef, useState} from 'react';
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

// 自定义一个Ref类型，供组件调用者使用
export interface CustomInputComponentRef {
  customFocus: () => void;
  customBlur: () => void;
}

export default forwardRef((props, ref) => {
  const [value, setValue] = useState<string>('');

  useImperativeHandle(ref, () => {
    // 返回要暴露的对象
    return {
      customFocus: customFocus,
      customBlur: customBlur,
    };
  });
  const myInputRef = useRef<TextInput>(null);

  // 向外暴露接口
  const customFocus = () => {
    myInputRef.current?.focus();
  };
  // 向外暴露接口
  const customBlur = () => {
    myInputRef.current?.blur();
  };

  const statusView = () => {
    const styles = StyleSheet.create({
      root: {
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
    return (
      <View style={styles.root}>
        <Image
          style={styles.tipImg}
          source={value.length < 11 ? iconTip : iconDone}
        />
        <Text
          style={[
            styles.tipTxt,
            {
              color:
                value.length === 0
                  ? '#343434'
                  : value.length < 11
                  ? '#EE3333'
                  : '#6DC781',
            },
          ]}>
          {value.length === 0
            ? '请输入手机号'
            : value.length < 11
            ? '请输入正确的手机号'
            : '输入符合要求'}
        </Text>
      </View>
    );
  };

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
          ref={myInputRef}
          style={styles.input}
          value={value}
          keyboardType="number-pad"
          onChangeText={v => {
            LayoutAnimation.spring();
            setValue(v);
          }}
          maxLength={11}
        />
        {value.length > 0 && (
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => {
              LayoutAnimation.Presets.easeInEaseOut;
              setValue('');
            }}>
            <Image style={styles.closeImg} source={iconClose} />
          </TouchableOpacity>
        )}
      </View>
      {statusView()}
    </View>
  );
});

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
});
