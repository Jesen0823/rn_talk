import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import type {StackNavigationOptions} from '@react-navigation/stack';
import MainPage from '../MainPage';
import {routeMap} from './routes';

const Stack = createStackNavigator();

export type RootStackParamList = {
  Main: MainScreenParams;
  TextDemo: ScreenParams;
  ImageDemo: ScreenParams;
  ImageBackgroundDemo: ScreenParams;
  TextInputDemo: ScreenParams;
  TouchableOpacityDemo: ScreenParams;
  TouchableHilightDemo: ScreenParams;
  ButtonDemo: ScreenParams;
  ScrollViewDemo: ScreenParams;
  ScrollViewDemo2: ScreenParams;
  FlatListDemo: ScreenParams;
  FlatListDemo2: ScreenParams;
  SectionListDemo: ScreenParams;
  RefreshControlDemo: ScreenParams;
  ModalDialogDemo: ScreenParams;
  SwitchDemo: ScreenParams;
  TestApiDemo: ScreenParams;
  BasicHooksPage: ScreenParams;
  AdvancedHooksPage: ScreenParams;
  MemoPage: ScreenParams;
  UseMemoPage: ScreenParams;
  RefDemo: ScreenParams;
  NativePage: ScreenParams;
  TSDemo: ScreenParams;
  ContextRootView: ScreenParams;
  InfoView: ScreenParams;
};

export interface ScreenParams {
  title?: string;
}

export interface MainScreenParams {
  initialRoute?: keyof RootStackParamList;
}

const defaultScreenOptions: StackNavigationOptions = {
  headerStyle: {
    backgroundColor: '#6200EE',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold',
  },
};

const screenConfig: {name: keyof RootStackParamList; title: string}[] = [
  {name: 'TextDemo', title: 'Text组件'},
  {name: 'ImageDemo', title: 'Image组件'},
  {name: 'ImageBackgroundDemo', title: 'ImageBackground组件'},
  {name: 'TextInputDemo', title: 'TextInput组件'},
  {name: 'TouchableOpacityDemo', title: 'TouchableOpacity组件'},
  {name: 'TouchableHilightDemo', title: 'TouchableHilight组件'},
  {name: 'ButtonDemo', title: 'Button组件'},
  {name: 'ScrollViewDemo', title: 'ScrollView组件'},
  {name: 'ScrollViewDemo2', title: 'ScrollView高级'},
  {name: 'FlatListDemo', title: 'FlatList组件'},
  {name: 'FlatListDemo2', title: 'FlatList高级'},
  {name: 'SectionListDemo', title: 'SectionList组件'},
  {name: 'RefreshControlDemo', title: 'RefreshControl组件'},
  {name: 'ModalDialogDemo', title: 'Modal弹窗'},
  {name: 'SwitchDemo', title: 'Switch组件'},
  {name: 'TestApiDemo', title: 'API测试'},
  {name: 'BasicHooksPage', title: '基础Hooks'},
  {name: 'AdvancedHooksPage', title: '高级Hooks'},
  {name: 'MemoPage', title: 'React.memo'},
  {name: 'UseMemoPage', title: 'useMemo/useCallback'},
  {name: 'RefDemo', title: 'Ref引用'},
  {name: 'NativePage', title: 'Native交互'},
  {name: 'TSDemo', title: 'TypeScript'},
  {name: 'ContextRootView', title: 'Context'},
  {name: 'InfoView', title: 'HOC'},
];

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={defaultScreenOptions}>
        <Stack.Screen
          name="Main"
          component={MainPage}
          options={{title: 'React Native 学习Demo'}}
        />

        {screenConfig.map(({name, title}) => (
          <Stack.Screen
            key={name}
            name={name}
            component={routeMap[name]}
            options={{title}}
          />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
