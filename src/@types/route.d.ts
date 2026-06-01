/**
 * 【路由类型定义】
 *
 * 集中管理项目中所有与路由相关的类型定义
 * 确保类型一致性，便于维护和扩展
 */

/**
 * 路由参数类型 - 定义所有屏幕的导航参数
 * 每个键对应一个屏幕，值为该屏幕需要的参数类型
 */
export interface RootStackParamList {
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
}

/**
 * 通用屏幕参数
 */
export interface ScreenParams {
  title?: string;
}

/**
 * 主屏幕参数
 */
export interface MainScreenParams {
  initialRoute?: keyof RootStackParamList;
}

/**
 * 路由配置项
 */
export interface RouteConfig {
  id: string;
  title: string;
  router: keyof RootStackParamList;
  icon?: string;
  category?: string;
}

/**
 * 导航选项类型
 */
export interface NavigationScreenOptions {
  headerStyle?: {
    backgroundColor?: string;
  };
  headerTintColor?: string;
  headerTitleStyle?: {
    fontWeight?: 'bold' | 'normal' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  };
}

/**
 * 路由名称联合类型
 * 从 RootStackParamList 中提取所有路由名称
 */
export type RouteNames = keyof RootStackParamList;

/**
 * 路由映射类型
 * 将路由名称映射到对应的组件类型
 */
export type RouteComponentMap = {
  [K in RouteNames]: React.ComponentType<any>;
};