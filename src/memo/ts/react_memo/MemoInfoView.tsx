/**
 * 【React.memo 组件 - 带自定义比较函数】
 *
 * 核心代码解析：
 * React.memo(Component, arePropsEqual?)
 *
 * 第二个参数 arePropsEqual：
 * - 是一个函数，接收 (preProps, nextProps)
 * - 返回 true：表示 Props 相等，使用缓存，不重新渲染
 * - 返回 false：表示 Props 不相等，需要重新渲染
 *
 * 本案例中使用 JSON.stringify 进行深度比较：
 * - 当 info 对象的引用变化但内容相同时，仍能正确使用缓存
 * - 避免因父组件状态更新导致子组件不必要重新渲染
 *
 * 性能优化场景：
 * 1. 组件渲染成本较高（如复杂布局、图片处理）
 * 2. 组件接收的 Props 更新频繁但实际数据变化少
 * 3. 列表项组件，需要避免重复渲染
 */
import {StyleSheet, View, Image, Text} from 'react-native';
import React from 'react';

type Props = {
  info: UserInfo;
};

export default React.memo(
  (props: Props) => {
    const styles = darkStyles;

    const {info} = props;

    // React.memo包裹，在回调函数确定是否需要使用缓存，使用缓存避免不必要的重绘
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
  },
  (preProps: Props, nextProps: Props) => {
    // return true; // 需要用缓存
    return JSON.stringify(preProps.info) === JSON.stringify(nextProps.info);
  },
);

const darkStyles = StyleSheet.create({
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

/* const lightStyles = StyleSheet.create({
    content:{
        width:'100%',
        height:'100%',
        flexDirection:'column',
        justifyContent:'flex-start',
        alignItems:'center',
        backgroundColor:'#fafafa',
        paddingHorizontal:16,
        paddingTop:64,
    },
    img:{
        width:96,
        height:96,
        borderRadius:48,
        borderWidth:4,
        borderColor:'#00000080',
        resizeMode:'contain',
    },
    txt:{
        fontSize:26,
        fontWeight:'bold',
        color:'#000',
        textAlign:'center',
        marginTop:24,
    },
    infoLayout:{
        width:'90%',
        backgroundColor:'#e4e4e466',
        borderRadius:12,
        marginTop:28,
        padding:16,
    },
    infoTxt:{
        fontSize:16,
        fontStyle:'normal',
        color:'#000000',
        textAlign:'auto',
        textAlignVertical:'center',
    },
}); */
