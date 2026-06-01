import { Button, View } from 'react-native';
import PageView from './PageView';
import {ThemeContext} from './ThemeContext';
import { useState } from 'react';

export default () =>{

    const [theme, setTheme] = useState('dark');
    return(
        <ThemeContext.Provider value={theme}>
            <View
                // eslint-disable-next-line react-native/no-inline-styles
                style={{width:'100%'}}
            >
                <Button
                    title="切换主题"
                    // eslint-disable-next-line react-native/no-inline-styles
                    style={{height:80}}
                    onPress={() => {
                        setTheme(state =>{
                            if(state === 'dark'){
                                return 'light';
                            }else{
                                return 'dark';
                            }
                        });
                    }}
                />
                <PageView/>
            </View>
        </ThemeContext.Provider>
    );
};
