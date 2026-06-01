/**
 * 【普通函数组件 - 无优化版本】
 *
 * 对比说明：
 * 此组件没有使用 React.memo，每次父组件状态更新都会重新渲染
 *
 * 问题演示：
 * 1. 当父组件 MemoPage 调用 setInfo() 时，无论数据是否真正变化
 * 2. 此组件都会被重新渲染
 * 3. 即使组件的 Props（info）内容完全相同
 *
 * 适用场景：
 * - 组件简单，渲染成本低
 * - Props 变化频率不高
 * - 不需要性能优化
 *
 * 性能影响：
 * - 列表中大量使用会导致整体渲染性能下降
 * - 复杂子组件会拖慢整体页面响应速度
 */
import {StyleSheet, View, Image, Text} from 'react-native';

type Props = {
  info: UserInfo;
};

export default (props: Props) => {
  const styles = darkStyles;

  const {info} = props;

  // 每点击一次按钮，也就是setInfo()每调用一次，即使数据没有变化，仍然更新一次
  // 所以说，引起了不必要的更新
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
};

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
