/**
 * 【自定义类型定义】
 *
 * 项目中使用的业务类型、自定义组件类型等
 * 这些类型是从原分散的 .d.ts 文件迁移而来
 */

/**
 * 学生类型 - 示例类型
 */
export type Student = {
  name: string;
  age: number;
  hobby?: string[];
};

/**
 * 工人类型 - 示例类型
 */
export type Worker = {
  name: string;
  age: number;
  height: number;
  hobby?: string[];
};

/**
 * 用户信息类型
 */
export type UserInfo = {
  avatar: string;
  name: string;
  desc: string;
};

/**
 * Info 命名空间 - 示例命名空间
 */
export namespace Info {
  /**
   * 狗类型
   */
  export type Dog = {
    name: string;
    color: string;
  };
}

/**
 * 计数器状态类型
 */
export interface CounterState {
  count: number;
}

/**
 * 计数器动作类型
 */
export type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' }
  | { type: 'set'; payload: number };

/**
 * 表单状态类型
 */
export interface FormState<T = any> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
}

/**
 * 加载状态类型
 */
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

/**
 * 分页参数类型
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/**
 * 分页响应类型
 */
export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 主题类型
 */
export type ThemeType = 'light' | 'dark' | 'auto';

/**
 * 图标类型映射
 */
export type IconType =
  | 'text'
  | 'image'
  | 'input'
  | 'touch'
  | 'button'
  | 'scroll'
  | 'list'
  | 'refresh'
  | 'modal'
  | 'toggle'
  | 'api'
  | 'hook'
  | 'memo'
  | 'ref'
  | 'native'
  | 'ts'
  | 'context'
  | 'hoc';