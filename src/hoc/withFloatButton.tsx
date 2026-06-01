import React, { useEffect } from 'react';
import { Image, TouchableOpacity,StyleSheet } from 'react-native';
import icon_mark_b from '../assets/images/mark_b.png';

/**使用HOC高阶组件解决横切关注点问题，使得组件功能更加单一，
 * 组件逻辑服务组件ui，从而降低耦合性，增强组件的复用性。
 */

type IReactComponent =
    React.ClassicComponentClass
    | React.ComponentClass
    | React.FunctionComponent
    | React.ForwardRefExoticComponent<any>;

export default <T extends IReactComponent>(OriginView:T):T =>{
    const HOCView = (props:any)=>{

        useEffect(()=>{
            console.log('高阶组件加载完成');
            reportDeviceInfo();
        },[]);

        const reportDeviceInfo = () => {
            console.log('上报数据');
        };

        return(
            <>
                <OriginView {...props}/>
                <TouchableOpacity
                    style={styles.button}
                    onPress={()=>{
                        console.log('click it.');
                    }}
                >
                    <Image style={styles.img} source={icon_mark_b}/>
                </TouchableOpacity>
            </>
        );
    };
    return HOCView as T;
};

const styles = StyleSheet.create({
    button:{
        position:'absolute',
        bottom:64,
        right:32,
    },
    img:{
        width:54,
        height:54,
        resizeMode:'contain',
    },
});


