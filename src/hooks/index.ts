/**
 * 【React Native Hooks 案例导航页】
 *
 * 本文件夹包含 React Native Hooks 的完整学习案例，面向有 Android 开发背景的开发者。
 *
 * ========== 目录结构 ==========
 *
 * 1. basic_hooks/ - 基础 Hooks
 *    - useState、useEffect、useRef、useContext
 *
 * 2. advanced_hooks/ - 进阶 Hooks
 *    - useReducer、useCallback、useMemo、自定义 Hooks
 *
 * 3. use_callback/ - useCallback 专题
 *    - 函数缓存、性能优化、配合 React.memo
 *
 * 4. use_memo/ - useMemo 专题
 *    - 值缓存、派生状态、引用稳定性
 *
 * 5. custom_hooks/ - 自定义 Hooks
 *    - 常用自定义 Hooks 封装
 *
 * ========== 学习路径 ==========
 *
 * 第一阶段：基础（basic_hooks）
 * - useState → 状态管理
 * - useEffect → 副作用处理
 * - useRef → 引用管理
 * - useContext → 跨组件通信
 *
 * 第二阶段：进阶（advanced_hooks）
 * - useReducer → 复杂状态
 * - 自定义 Hooks → 逻辑复用
 *
 * 第三阶段：性能优化
 * - useCallback → 函数缓存
 * - useMemo → 值缓存
 *
 * 第四阶段：实战
 * - custom_hooks → 实际项目封装
 *
 * ========== Android 开发者对照 ==========
 *
 * useState → ViewModel + LiveData
 * useEffect → lifecycle observer
 * useRef → var 可变变量
 * useContext → Application 单例
 * useReducer → StateFlow + Reducer
 * useCallback → 稳定的方法引用
 * useMemo → 缓存的计算结果
 */

// 基础 Hooks
export {default as BasicHooksPage} from './basic_hooks';

// 进阶 Hooks
export {default as AdvancedHooksPage} from './advanced_hooks';

// useCallback 专题
export {default as UseCallbackPage} from './use_callback';

// useMemo 专题
export {default as UseMemoPage} from './use_memo';

// 自定义 Hooks
export * from './custom_hooks';
