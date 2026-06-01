/**
 * Modal 组件演示 - 模态对话框
 * 组件属性：visible(显示状态)、transparent(透明背景)、statusBarTranslucent(状态栏透明)、
 *          animationType(动画类型: slide/fade/none)、onShow(显示回调)、onDismiss(关闭回调)
 * 平台特性：iOS支持slide动画，Android默认fade
 * 适用场景：弹窗提示、选择器、操作菜单、详情弹窗等
 */
import {useState} from 'react';
import {
  Modal,
  StyleSheet,
  View,
  SectionList,
  Text,
  Button,
  TouchableOpacity,
  Image,
} from 'react-native';
import {SectionData} from '../constants/Data';
import icon_close_modal from '../assets/images/icon_close.png';

const SectionHeader = ({section}) => {
  return <Text style={styles.sectionHeaderTxt}>{section.type}</Text>;
};

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

export default () => {
  const [visible, setVisible] = useState(false);

  const showModal = () => {
    setVisible(true);
  };

  const hideModal = () => {
    setVisible(false);
  };

  const myRenderItem = ({item, index, section}) => {
    return <Text style={styles.txt}>{item}</Text>;
  };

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
        animationType="slide"
        onShow={() => {
          console.log('onShow');
        }}
        onDismiss={() => {
          console.log('onDismiss');
        }}>
        <View style={styles.blank} />
        <View style={styles.content}>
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
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 16,
  },
  content: {
    width: '100%',
    height: '90%',
    backgroundColor: '#FF000034',
  },
  sectionStyle: {
    width: '100%',
    height: '100%',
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
  blank: {
    width: '100%',
    height: '10%',
    backgroundColor: '#00000030',
  },
});
