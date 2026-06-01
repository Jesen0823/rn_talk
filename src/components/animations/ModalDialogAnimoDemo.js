import {useRef, useState} from 'react';
import {
  Modal,
  StyleSheet,
  View,
  SectionList,
  Text,
  Button,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import {SectionData} from '../../constants/Data';
import icon_close_modal from '../../assets/images/icon_close.png';

const SectionHeader = ({section}) => {
  return <Text style={styles.sectionHeaderTxt}>{section.type}</Text>;
};

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

const {height: WINDOW_HEIGHT} = Dimensions.get('window');

export default () => {
  const [visible, setVisible] = useState(false);

  const showModal = () => {
    setVisible(true);
    Animated.timing(marginTopAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  const hideModal = () => {
    Animated.timing(marginTopAnim, {
      toValue: WINDOW_HEIGHT,
      duration: 500,
      useNativeDriver: false,
    }).start(() => {
      setVisible(false); // 动画结束的回调
    });
  };

  const myRenderItem = ({item, index, section}) => {
    return <Text style={styles.txt}>{item}</Text>;
  };

  const marginTopAnim = useRef(new Animated.Value(WINDOW_HEIGHT)).current;

  const ListHeader = (
    <View style={styles.header}>
      <Text style={styles.txt}>头部</Text>
      <TouchableOpacity style={styles.closeButton} onPress={() => hideModal()}>
        <Image style={styles.closeIcon} source={icon_close_modal} />
      </TouchableOpacity>
    </View>
  );

  const ListFoot = (
    <View style={[styles.header, styles.footer]}>
      <Text style={styles.txt}>尾部</Text>
    </View>
  );

  return (
    <View style={styles.root}>
      <Button title="按钮" onPress={() => showModal()} />
      <Modal
        visible={visible}
        onRequestClose={() => hideModal()}
        transparent={true}
        statusBarTranslucent={true}
        animationType="fade">
        <View style={styles.container}>
          <Animated.View
            style={[
              styles.contentView,
              {
                marginTop: marginTopAnim,
              },
            ]}>
            <SectionList
              style={styles.sectionStyle}
              sections={SectionData}
              renderItem={myRenderItem}
              keyExtractor={(item, index) => `${item}-${index}`}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.containerStyle}
              keyboardDismissMode="on-drag"
              keyboardShouldPersistTaps="handled"
              ListHeaderComponent={ListHeader}
              ListFooterComponent={ListFoot}
              renderSectionHeader={SectionHeader}
              ItemSeparatorComponent={ItemSeparator}
              stickySectionHeadersEnabled={true}
            />
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    paddingHorizontal: 16,
  },
  contentView: {
    width: '100%',
    height: '100%',
    paddingTop: '30%',
  },
  sectionStyle: {
    width: '100%',
    height: '80%',
  },
  txt: {
    width: '100%',
    height: 82,
    fontSize: 28,
    color: '#333333',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  containerStyle: {
    backgroundColor: '#E0E0E0',
  },
  header: {
    width: '100%',
    height: 120,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center',
  },
  footer: {
    backgroundColor: 'pink',
  },
  sectionHeaderTxt: {
    width: '100%',
    height: 56,
    backgroundColor: '#DDDDDD',
    textAlignVertical: 'center',
    fontSize: 24,
    paddingLeft: 16,
    color: '#333333',
  },
  separator: {
    width: '100%',
    height: 2,
    backgroundColor: '#d0d0d0',
  },
  closeIcon: {
    width: 30,
    height: 30,
  },
  closeButton: {
    width: 28,
    height: 28,
    position: 'absolute',
    right: 16,
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#00000099',
  },
});
