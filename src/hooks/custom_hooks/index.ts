/**
 * 【自定义 Hooks - Custom Hooks】
 *
 * 自定义 Hooks 是 React Native 开发中实现逻辑复用的重要方式。
 *
 * ========== 什么是自定义 Hook？ ==========
 *
 * 自定义 Hook 是一个以 "use" 开头的函数，
 * 内部可以使用其他 Hooks，用于封装可复用的逻辑。
 *
 * ========== 自定义 Hook 规范 ==========
 *
 * 1. 命名规范：必须以 "use" 开头
 *    ✅ useWindowSize
 *    ❌ windowSize
 *
 * 2. 复用逻辑：封装状态逻辑，不涉及 UI
 *
 * 3. 单一职责：每个 Hook 只做一件事
 *
 * ========== 本文件夹案例 ==========
 *
 * 1. useWindowSize - 窗口尺寸监听
 * 2. useAsyncData - 异步数据获取
 * 3. useDebounce - 防抖（值和回调）
 * 4. useThrottle - 节流（函数和值）
 * 5. usePrevious - 上一个值
 * 6. useToggle - 开关切换
 * 7. useLocalStorage - 本地存储
 * 8. useNetworkStatus - 网络状态
 *
 * ========== 实际应用场景 ==========
 *
 * - 设备信息获取
 * - 网络状态监听
 * - 异步数据管理
 * - 表单输入处理
 * - 动画与交互
 * - 持久化存储
 */

// 默认导出
export {default as useWindowSize} from './useWindowSize';
export {default as useAsyncData} from './useAsyncData';
export {default as useLocalStorage} from './useLocalStorage';
export {default as useNetworkStatus} from './useNetworkStatus';
export {default as usePrevious} from './usePrevious';
export {default as useToggle} from './useToggle';
export {default as useThrottle, useThrottledValue} from './useThrottle';
export {useDebounce, useDebouncedCallback} from './useDebounce';

// 演示组件
export {default as CustomHooksDemo} from './CustomHooksDemo';
