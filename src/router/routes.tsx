import React from 'react';
import type {RootStackParamList} from './index';

export interface RouteConfig {
  id: string;
  title: string;
  router: keyof RootStackParamList;
  icon?: string;
  category?: string;
}

const importComponent = (componentName: string): React.ComponentType<any> => {
  const components: {[key: string]: React.ComponentType<any>} = {
    TextDemo: require('../components/TextDemo').default,
    ImageDemo: require('../components/ImageDemo').default,
    ImageBackgroundDemo: require('../components/ImageBackgroundDemo').default,
    TextInputDemo: require('../components/TextInputDemo').default,
    TouchableOpacityDemo: require('../components/TouchableOpacityDemo').default,
    TouchableHilightDemo: require('../components/TouchableHilightDemo').default,
    ButtonDemo: require('../components/ButtonDemo').default,
    ScrollViewDemo: require('../components/ScrollViewDemo').default,
    ScrollViewDemo2: require('../components/ScrollViewDemo2').default,
    FlatListDemo: require('../components/FlatListDemo').default,
    FlatListDemo2: require('../components/FlatListDemo2').default,
    SectionListDemo: require('../components/SectionListDemo').default,
    RefreshControlDemo: require('../components/RefreshControlDemo').default,
    ModalDialogDemo: require('../components/ModalDialogDemo').default,
    SwitchDemo: require('../components/SwitchDemo').default,
    TestApiDemo: require('../components/TestApiDemo').default,
    BasicHooksPage: require('../hooks/basic_hooks/BasicHooksPage').default,
    AdvancedHooksPage: require('../hooks/advanced_hooks/AdvancedHooksPage').default,
    MemoPage: require('../memo/ts/react_memo/MemoPage').default,
    UseMemoPage: require('../memo/ts/use_memo_callback/UseMemoPage').default,
    RefDemo: require('../ref/RefDemo').default,
    NativePage: require('../native/NativePage').default,
    TSDemo: require('../ts/TSDemo').default,
    ContextRootView: require('../context/ContextRootView').default,
    InfoView: require('../hoc/InfoView').default,
  };

  return components[componentName] || (() => null);
};

export const routeMap: {[key: string]: React.ComponentType<any>} = {
  TextDemo: importComponent('TextDemo'),
  ImageDemo: importComponent('ImageDemo'),
  ImageBackgroundDemo: importComponent('ImageBackgroundDemo'),
  TextInputDemo: importComponent('TextInputDemo'),
  TouchableOpacityDemo: importComponent('TouchableOpacityDemo'),
  TouchableHilightDemo: importComponent('TouchableHilightDemo'),
  ButtonDemo: importComponent('ButtonDemo'),
  ScrollViewDemo: importComponent('ScrollViewDemo'),
  ScrollViewDemo2: importComponent('ScrollViewDemo2'),
  FlatListDemo: importComponent('FlatListDemo'),
  FlatListDemo2: importComponent('FlatListDemo2'),
  SectionListDemo: importComponent('SectionListDemo'),
  RefreshControlDemo: importComponent('RefreshControlDemo'),
  ModalDialogDemo: importComponent('ModalDialogDemo'),
  SwitchDemo: importComponent('SwitchDemo'),
  TestApiDemo: importComponent('TestApiDemo'),
  BasicHooksPage: importComponent('BasicHooksPage'),
  AdvancedHooksPage: importComponent('AdvancedHooksPage'),
  MemoPage: importComponent('MemoPage'),
  UseMemoPage: importComponent('UseMemoPage'),
  RefDemo: importComponent('RefDemo'),
  NativePage: importComponent('NativePage'),
  TSDemo: importComponent('TSDemo'),
  ContextRootView: importComponent('ContextRootView'),
  InfoView: importComponent('InfoView'),
};

export const defaultRoutes: RouteConfig[] = [
  {id: '1', title: 'Text组件', router: 'TextDemo', category: '基础组件'},
  {id: '2', title: 'Image组件', router: 'ImageDemo', category: '基础组件'},
  {id: '3', title: 'ImageBackground组件', router: 'ImageBackgroundDemo', category: '基础组件'},
  {id: '4', title: 'TextInput组件', router: 'TextInputDemo', category: '基础组件'},
  {id: '5', title: 'TouchableOpacity组件', router: 'TouchableOpacityDemo', category: '基础组件'},
  {id: '6', title: 'TouchableHilight组件', router: 'TouchableHilightDemo', category: '基础组件'},
  {id: '7', title: 'Button组件', router: 'ButtonDemo', category: '基础组件'},
  {id: '8', title: 'ScrollView组件', router: 'ScrollViewDemo', category: '滚动组件'},
  {id: '9', title: 'ScrollView高级', router: 'ScrollViewDemo2', category: '滚动组件'},
  {id: '10', title: 'FlatList组件', router: 'FlatListDemo', category: '滚动组件'},
  {id: '11', title: 'FlatList高级', router: 'FlatListDemo2', category: '滚动组件'},
  {id: '12', title: 'SectionList组件', router: 'SectionListDemo', category: '滚动组件'},
  {id: '13', title: 'RefreshControl组件', router: 'RefreshControlDemo', category: '滚动组件'},
  {id: '14', title: 'Modal弹窗', router: 'ModalDialogDemo', category: 'UI组件'},
  {id: '15', title: 'Switch组件', router: 'SwitchDemo', category: 'UI组件'},
  {id: '16', title: 'API测试', router: 'TestApiDemo', category: 'API'},
  {id: '17', title: '基础Hooks', router: 'BasicHooksPage', category: 'Hooks'},
  {id: '18', title: '高级Hooks', router: 'AdvancedHooksPage', category: 'Hooks'},
  {id: '19', title: 'React.memo', router: 'MemoPage', category: '性能优化'},
  {id: '20', title: 'useMemo/useCallback', router: 'UseMemoPage', category: '性能优化'},
  {id: '21', title: 'Ref引用', router: 'RefDemo', category: '引用'},
  {id: '22', title: 'Native交互', router: 'NativePage', category: '原生'},
  {id: '23', title: 'TypeScript', router: 'TSDemo', category: 'TS'},
  {id: '24', title: 'Context', router: 'ContextRootView', category: '状态管理'},
  {id: '25', title: 'HOC', router: 'InfoView', category: '模式'},
];

export default routeMap;