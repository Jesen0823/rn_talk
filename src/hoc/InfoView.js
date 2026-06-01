import { StyleSheet, View,Image, Text } from 'react-native';
import img_logo from '../assets/images/test_logo.png';
import { useEffect } from 'react';
import withFloatButton from './withFloatButton';

export default withFloatButton(() =>{

    useEffect(()=>{
        console.log('原始组件加载完成');
    },[]);

    const styles = darkStyles;

    return(
        <View style={styles.content}>
            <Image style={styles.img} source={img_logo}/>
            <Text style={styles.txt}>个人信息介绍</Text>
            <View style={styles.infoLayout}>
                <Text style={styles.infoTxt}>
                    各位老板大家好，各位股东大家好，我是说各位都是垃圾
                </Text>
            </View>
        </View>
    );
});

const darkStyles = StyleSheet.create({
    content:{
        width:'100%',
        height:'100%',
        flexDirection:'column',
        justifyContent:'flex-start',
        alignItems:'center',
        backgroundColor:'#353535',
        paddingHorizontal:16,
        paddingTop:64,
    },
    img:{
        width:96,
        height:96,
        borderRadius:48,
        borderWidth:4,
        borderColor:'#ffffff50',
        resizeMode:'contain',
    },
    txt:{
        fontSize:26,
        fontWeight:'bold',
        color:'#fff',
        textAlign:'center',
        marginTop:24,
    },
    infoLayout:{
        width:'100%',
        backgroundColor:'#ffffff44',
        borderRadius:12,
        marginTop:28,
        padding:8,
    },
    infoTxt:{
        fontSize:16,
        fontStyle:'normal',
        color:'#ffffff',
        textAlign:'auto',
        textAlignVertical:'center',
    },
});

const lightStyles = StyleSheet.create({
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
});


