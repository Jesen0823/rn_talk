/* eslint-disable react-native/no-inline-styles */
/**
 * 【forwardRef - 函数组件 Ref 转发】
 *
 * 知识点：
 *
 * 一、forwardRef 作用
 * 1. 让函数组件能够被 ref 引用
 * 2. 将 ref 作为第二个参数传递给函数组件
 * 3. 将 ref 绑定到内部的 DOM 元素（如 TextInput）
 *
 * 二、使用场景
 * 1. 父组件需要访问子组件的 DOM 元素
 * 2. 父组件需要调用子组件的方法（如 focus、blur）
 * 3. 表单组件需要被外部触发验证或重置
 *
 * 三、注意事项
 * 1. ref 转发会破坏组件的封装性，谨慎使用
 * 2. 优先使用 Props 传递回调函数
 * 3. 使用 useImperativeHandle 限制暴露的方法
 *
 * 四、本案例说明
 * - 使用 forwardRef 包装组件
 * - 将 ref 传递给内部的 TextInput
 * - 父组件可以调用 inputRef.current.focus()
 */
import {forwardRef, useState} from 'react';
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

export default forwardRef<TextInput, any>((props, ref) => {
  const [value, setValue] = useState<string>('');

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
          ref={ref}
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
