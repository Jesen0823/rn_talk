/**
 * 【TextInputDemo - TextInput 组件演示】
 * 
 * 知识点：
 * 1. ref 获取输入框引用，用于控制焦点
 * 2. autoFocus 自动聚焦（与 ref.focus() 的区别）
 * 3. keyboardType 键盘类型控制
 * 4. returnKeyType 返回键类型
 * 5. selection 文本选中范围
 * 
 * 组件属性详解：
 * - autoFocus: 自动聚焦（仅在组件挂载时生效一次）
 * - blurOnSubmit: 提交时是否失焦
 * - caretHidden: 是否隐藏光标
 * - defaultValue: 默认值（非受控组件使用）
 * - editable: 是否可编辑
 * - keyboardType: 键盘类型 (default/numeric/email-address/phone-pad 等)
 * - returnKeyType: 返回键文字 (done/go/next/search/send)
 * - cursorColor: 光标颜色
 * - maxLength: 最大输入长度
 * - multiline: 是否多行
 * - textAlignVertical: 垂直对齐方式 (top/center/bottom)
 * - textAlign: 水平对齐方式
 * - numberOfLines: 显示行数（仅多行时有效）
 * - onFocus/onBlur: 聚焦/失焦回调
 * - onChange: 内容变化事件（包含原生事件对象）
 * - onChangeText: 文本变化回调（仅文本内容）
 * - selection: 选中范围 {start, end}
 * - selectionColor: 选中区域背景色
 * - selectTextOnFocus: 聚焦时是否全选文本
 * 
 * 平台特性：
 * - iOS: 键盘外观差异，支持 keyboardAppearance
 * - Android: 输入框默认样式差异，需要自定义样式统一
 * 
 * 适用场景：
 * - 表单输入、搜索框、聊天输入、密码输入等
 * 
 * ⚠️ 注意事项：
 * - autoFocus 和 ref.current.focus() 不要同时使用，可能冲突
 * - 受控组件使用 value + onChangeText，非受控使用 defaultValue
 * - multiline=true 时，returnKeyType 可能不生效
 */
import React, {useEffect, useRef} from 'react';
import {StyleSheet, View, TextInput} from 'react-native';

const TextInputDemo = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    // ⚠️ 注意：autoFocus 和手动 focus 不要同时使用
    // 这里使用 setTimeout 延迟聚焦，避免与 autoFocus 冲突
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.root}>
      <TextInput
        ref={inputRef}
        style={styles.inputStyle}
        autoFocus={false}           // 自动聚焦（组件挂载时）
        blurOnSubmit={true}         // 提交时失焦
        caretHidden={false}         // 显示光标
        defaultValue="请输入"        // 默认值
        editable={true}             // 可编辑
        keyboardType="default"      // 默认键盘
        returnKeyType="send"        // 返回键显示"发送"
        cursorColor="#d04545"       // 光标颜色
        maxLength={50}              // 最大长度
        multiline={true}            // 多行输入
        textAlignVertical="top"     // 垂直顶部对齐
        textAlign="left"            // 水平左对齐
        numberOfLines={5}           // 显示5行
        onFocus={() => {
          console.log('onFocus - 输入框获得焦点');
        }}
        onBlur={() => {
          console.log('onBlur - 输入框失去焦点');
        }}
        onChange={event => {
          // 包含原生事件对象
          console.log('onChange:', event.nativeEvent);
        }}
        onChangeText={text => {
          // 仅文本内容，推荐使用
          console.log('onChangeText:', text);
        }}
        selection={{start: 1, end: 3}}  // 默认选中第1-3个字符
        selectionColor="#45ed8888"      // 选中区域颜色
        selectTextOnFocus={true}        // 聚焦时全选
        placeholder="请输入内容..."      // 占位提示文字
        placeholderTextColor="#999"     // 占位文字颜色
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    padding: 16,
  },
  inputStyle: {
    width: '100%',
    height: 120,
    backgroundColor: '#D0D0E0',
    fontSize: 24,
    color: '#333333',
    fontWeight: 'bold',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});

export default TextInputDemo;