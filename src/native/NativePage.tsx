/**
 * 【React Native 与原生 Android 交互演示】
 *
 * 知识点：
 *
 * 一、NativeModules 原生模块调用
 * 1. NativeModules 是 React Native 提供的访问原生平台的接口
 * 2. 通过 NativeModules.模块名 访问原生模块
 * 3. 可以调用原生方法、获取原生数据
 * 4. 语法：NativeModules.原生模块.方法名()
 *
 * 二、requireNativeComponent 原生组件嵌入
 * 1. 将原生 View 组件包装成 React Native 组件使用
 * 2. 可以传递 Props 给原生组件
 * 3. 可以监听原生事件（如 onShapeChange）
 * 4. 支持原生组件包裹 React Native 子组件
 *
 * 三、原生视图管理器 (Native View Manager)
 * 1. 每个原生组件对应一个视图管理器
 * 2. 通过 UIManager 可以向原生组件发送命令
 * 3. 支持自定义属性（Props）和事件
 *
 * 四、Android 原生开发要点
 * 1. 原生模块需要用 @ReactModule 注解注册
 * 2. 原生组件需要继承 SimpleViewManager
 * 3. 使用 @ReactProp 注解定义可传递的 Props
 * 4. 需要在 MainApplication 中注册
 */
import {
  Button,
  StyleSheet,
  Text,
  Image,
  View,
  NativeModules,
} from 'react-native';
import MyNativeInfoView from './MyNativeInfoView';
import MyNativeInfoViewGroup from './MyNativeInfoViewGroup';
import {hearderUrl} from '../constants/Uri';

export default () => {
  return (
    <View style={styles.root}>
      <Text style={styles.titleTxt}>与原生桥接:</Text>
      <Button
        title="调用原生方法"
        onPress={() => {
          const {App} = NativeModules;
          App?.openGallery();

          App?.getVersionName().then((data: string) => {
            console.log(`versionName: ${data}`);
          });
        }}
      />
      <Text style={styles.titleTxt}>嵌入原生View:</Text>
      {/* <MyNativeInfoView/> */}
      <MyNativeInfoViewGroup>
        <View style={styles.content}>
          <Image style={styles.avatar} source={{uri: hearderUrl}} />
          <View style={styles.nameLayout}>
            <Text style={styles.nameTxt}>明股拉斯特</Text>
            <Text style={styles.descTxt}>我是写在NativeGroup中的React组件</Text>
          </View>
        </View>
      </MyNativeInfoViewGroup>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    flexDirection: 'column',
  },
  titleTxt: {
    fontSize: 26,
    marginVertical: 20,
    fontWeight: 'bold',
    textAlignVertical: 'center',
    textAlign: 'center',
    color: '#ee2233',
  },
  content: {
    width: '100%',
    height: 200,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  avatar: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  nameLayout: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: 16,
  },
  nameTxt: {
    fontSize: 20,
    color: '#333333',
    fontWeight: 'bold',
    marginTop: 4,
  },
  descTxt: {
    fontSize: 16,
    color: '#666666',
    marginTop: 3,
  },
});
