import { Button, View } from 'react-native';
//import NoMemoInfoView from './NoMemoInfoView';
import MemoInfoView from './MemoInfoView';
import { useState } from 'react';
import {avatorUrl} from '../../../constants/Uri.js';
//import InfoViewClass from './InfoViewClass';

export default () => {

    const [info, setInfo] = useState<UserInfo>({
        avatar:'',
        name:'点击按钮加载',
        desc:'点击按钮加载',
    });

    return (
        <View style={ {width:'100%'} }>
            <Button
                title="按钮"
                onPress={()=>{
                    setInfo({
                        avatar:avatorUrl,
                        name:'吉克拉州·黑刀',
                        desc:'我是一名职业刺客兼商人，曾经是一名刺客。现经营跨国商业，业务涵盖葡萄酒行业，金矿，石油',
                    });
                }}
            />
            {/* <NoMemoInfoView info={info}/> */}
            <MemoInfoView info={info} />
            {/* <InfoViewClass info={info} /> */}
        </View>
    );
};

