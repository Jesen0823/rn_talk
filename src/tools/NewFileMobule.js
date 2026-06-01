import {
    StyleSheet,
    Text,
    View ,
} from 'react-native';

const NewFileMobule = () => {
    return(
        <View style={styles.root}>
            <Text>模版</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    root:{
        width:'100%',
        height:'100%',
        backgroundColor:'#F0F0F0',
    },
});

export default NewFileMobule;
