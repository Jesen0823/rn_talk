/**
 * 【React Native 类型扩展】
 *
 * 为 React Native 核心组件和 API 提供类型扩展
 * 解决 TypeScript 无法识别部分 React Native 类型的问题
 */

/**
 * React Native ViewProps 扩展
 * 用于自定义原生组件时扩展 Props 类型
 */
export interface NativeViewProps {
  avatar?: string;
  desc?: string;
  onShapeChange?: (event: any) => void;
}

/**
 * 导航参数类型定义
 * 定义应用中所有屏幕的导航参数
 */

/**
 * 通用屏幕参数
 * 大部分屏幕使用的默认参数类型
 */
export interface ScreenParams {
  title?: string;
}

/**
 * 主屏幕参数
 * 包含初始路由配置
 */
export interface MainScreenParams {
  initialRoute?: string;
}

/**
 * 路由配置项
 * 用于定义路由列表中的单个路由
 */
export interface RouteConfig {
  id: string;
  title: string;
  router: string;
  icon?: string;
  category?: string;
}

/**
 * 列表项数据类型
 * 用于 FlatList、SectionList 等列表组件
 */
export interface ListItemData {
  id: string;
  title: string;
  router: string;
  category: string;
  icon?: string;
}

/**
 * 分组列表项数据类型
 */
export interface SectionListItem {
  id: string;
  title: string;
  router: string;
}

/**
 * 分组数据类组
 */
export interface SectionData {
  title: string;
  data: SectionListItem[];
}

/**
 * 主题上下文类型
 */
export interface ThemeContextType {
  theme: string;
  toggleTheme?: () => void;
}

/**
 * API 响应类型
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data?: T;
}

/**
 * HOC 高阶组件包装类型
 */
export interface HOCProps {
  children?: React.ReactNode;
}

/**
 * 自定义 Hook 返回值类型
 */
export interface UseStateResult<T> {
  value: T;
  setValue: (value: T | ((prev: T) => T)) => void;
}

/**
 * 防抖/HTTP请求配置类型
 */
export interface DebounceOptions {
  wait: number;
  immediate?: boolean;
}

export interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
}