/**
 * 【原生组件封装与命令调用】
 *
 * 本文件演示如何封装和使用原生 Android 组件：
 *
 * 一、requireNativeComponent 封装原生组件
 * 1. const NativeView = requireNativeComponent('NativeInfoView')
 * 2. 'NativeInfoView' 必须与原生端注册的名称一致
 * 3. 返回的 NativeView 可以像普通 RN 组件一样使用
 *
 * 二、自定义 Props 类型定义
 * 1. 可以定义原生组件接受的额外 Props
 * 2. avatar、desc 等自定义属性
 * 3. onShapeChange 等事件回调
 *
 * 三、findNodeHandle 获取原生视图句柄
 * 1. 用于向原生组件发送命令
 * 2. 将 React ref 转换为原生视图 ID
 *
 * 四、UIManager.dispatchViewManagerCommand 发送命令
 * 1. 格式：UIManager.dispatchViewManagerCommand(viewId, commandId, params)
 * 2. 命令 ID 通过 UIManager.组件名.Commands.命令名 获取
 * 3. 原生端通过 @ReactMethod 定义可调用的方法
 *
 * 五、使用场景
 * 1. 使用原生 UI 组件（如特定 Android 控件）
 * 2. 调用原生能力（如系统 API）
 * 3. 性能敏感的场景
 */
import {
  StyleSheet,
  UIManager,
  ViewProps,
  findNodeHandle,
  requireNativeComponent,
} from 'react-native';
import {hearderUrl} from '../constants/Uri';
import {useEffect, useRef} from 'react';
// 将原生组件封装为一个js组件

// 定义一个类型
type NativeViewType =
  | ViewProps
  | {
      // 自定义的类型
      avatar: string;
      desc: string;
      onShapeChange: (e: any) => void;
    };

const NativeView = requireNativeComponent<NativeViewType>('NativeInfoView');

export default () => {
  // 对原生组件发起命令调用
  const ref = useRef(null);
  const sendCommand = (command: string, params: any[]) => {
    const viewId = findNodeHandle(ref.current);
    // @ts-ignore
    const commands = UIManager.NativeInfoView.Commands[command].toString();
    UIManager.dispatchViewManagerCommand(viewId, commands, params);
  };

  useEffect(() => {
    setTimeout(() => {
      console.log('send to native');
      sendCommand('setShape', ['round']);
    }, 3000);
  }, []);

  return (
    <NativeView
      ref={ref}
      style={styles.extendNative}
      avatar={hearderUrl}
      desc="个人简介，从React js组件传入，从而修改native组件属性"
      onShapeChange={(e: any) => {
        console.log(e.nativeEvent.shape);
      }}
    />
  );
};

const styles = StyleSheet.create({
  extendNative: {
    width: '100%',
    height: '100%',
  },
});
