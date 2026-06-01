/**
 * 【原生容器组件封装】
 *
 * 本文件演示如何封装原生容器组件（支持子组件）：
 *
 * 一、Native View Groups 原生视图组
 * 1. Android 中的 ViewGroup（如 LinearLayout、FrameLayout）
 * 2. 可以包含多个子视图
 * 3. 在 RN 中作为容器使用
 *
 * 二、children 传递
 * 1. 原生组件可以直接渲染 React Native 子组件
 * 2. 通过 props.children 获取子组件
 * 3. 原生布局系统会负责子组件的测量和布局
 *
 * 三、使用场景
 * 1. 需要使用原生布局容器
 * 2. 原生组件需要包含 RN 子组件
 * 3. 性能优化：部分视图使用原生实现
 *
 * 四、注意事项
 * 1. 子组件仍受 React Native 管理
 * 2. 原生布局和 RN 布局需要协调
 * 3. 调试时注意原生和 RN 的边界
 */
import {StyleSheet, ViewProps, requireNativeComponent} from 'react-native';
import React from 'react';
// 将原生Group组件封装为一个js组件

// 定义一个类型
type NativeViewGroupType = ViewProps | {};

const NativeViewGroup = requireNativeComponent<NativeViewGroupType>(
  'NativeInfoViewGroup',
);

export default (props: any) => {
  const {children} = props;
  return (
    <NativeViewGroup style={styles.extendNative}>{children}</NativeViewGroup>
  );
};

const styles = StyleSheet.create({
  extendNative: {
    width: '100%',
    flexDirection: 'row',
  },
});
