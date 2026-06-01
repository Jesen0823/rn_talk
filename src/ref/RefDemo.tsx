/**
 * 【Ref 转发与命令调用演示】
 *
 * 知识点：
 *
 * 一、useRef 基本用法
 * 1. useRef 返回一个 ref 对象
 * 2. ref.current 指向被绑定的 DOM 元素或组件实例
 * 3. 改变 ref.current 不会触发重新渲染
 *
 * 二、Ref 转发 (forwardRef)
 * 1. 默认情况下，函数组件不能被 ref 绑定
 * 2. forwardRef 让父组件能访问子组件的 ref
 * 3. 语法：forwardRef((props, ref) => {...})
 * 4. 使用场景：访问子组件的 DOM 元素或调用子组件方法
 *
 * 三、useImperativeHandle 自定义暴露接口
 * 1. 用于自定义 ref 暴露的内容
 * 2. 替代直接暴露子组件内部方法
 * 3. 语法：useImperativeHandle(ref, () => ({...}), [deps])
 * 4. 作用：封装和限制子组件暴露的方法
 *
 * 四、类组件的 Ref
 * 1. 类组件天然支持 ref（React.createRef）
 * 2. 可以直接访问类组件的实例方法
 * 3. 如需限制暴露，使用 callback ref
 *
 * 五、本案例演示
 * - 函数组件 ref 转发：访问 TextInput 的 focus()
 * - 函数组件 useImperativeHandle：暴露自定义方法
 * - 类组件 ref：访问类组件的实例方法
 */
import {Button, StyleSheet, TextInput, View} from 'react-native';
import CustomInput from './CustomInput';
import {useRef} from 'react';
import CustomInputClass from './CustomInputClass';
import CustomInput2, {CustomInputComponentRef} from './CustomInput2';

// ref转发，在组件外部，操作子组件的ref
export default () => {
  const inputRef = useRef<TextInput>(null);

  const childRef = useRef<CustomInputComponentRef>(null);

  const classInputRef = useRef<CustomInputClass>(null);

  return (
    <View style={styles.root}>
      <CustomInput ref={inputRef} />
      <Button
        title="函数组件-ref转发-按钮"
        onPress={() => {
          inputRef.current?.focus();
        }}
      />

      <CustomInput2 ref={inputRef} />
      <Button
        title="函数组件-调用接口focus()-按钮"
        onPress={() => {
          childRef.current?.customFocus();
        }}
      />
      <Button
        title="函数组件-调用接口blur()-按钮"
        onPress={() => {
          childRef.current?.customBlur();
        }}
      />

      <CustomInputClass ref={classInputRef} />
      <Button
        title="Class组件-调用接口focus()-按钮"
        onPress={() => {
          classInputRef.current?.customFocus();
        }}
      />
      <Button
        title="Class组件-调用接口blur()-按钮"
        onPress={() => {
          classInputRef.current?.customBlur();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 20,
    paddingTop: 64,
  },
});
