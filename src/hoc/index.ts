/**
 * 【React Native HOC 高阶组件案例索引】
 *
 * 本文件夹包含 React Native 中 HOC（Higher-Order Component）高阶组件的学习案例。
 * HOC 是 React 中用于复用组件逻辑的高级模式。
 *
 * ========== 案例目录 ==========
 *
 * 1. withLoading - 加载状态管理 HOC
 *    - 自动管理加载状态
 *    - 统一的加载指示器
 *    - Props 透传注意事项
 *
 * 2. withAuth - 权限验证 HOC
 *    - 用户登录状态验证
 *    - 权限角色检查
 *    - React Context 集成
 *
 * 3. withLogger - 日志记录 HOC
 *    - 组件生命周期日志
 *    - Props 变化监控
 *    - ref 传递与 displayName
 *
 * 4. withErrorBoundary - 错误边界 HOC
 *    - 错误捕获与降级 UI
 *    - 错误恢复机制
 *    - 嵌套错误边界
 *
 * ========== HOC 核心知识点 ==========
 *
 * 一、HOC 定义
 * HOC 是一个函数，接收一个组件，返回一个增强后的新组件
 *
 * 二、HOC 特点
 * 1. 不修改原始组件，而是包装
 * 2. 增强组件的功能
 * 3. 实现横切关注点（Cross-Cutting Concerns）
 *
 * 三、HOC 注意事项
 * 1. Props 透传：使用 {...props} 展开
 * 2. Refs 不透传：需要使用 forwardRef
 * 3. 静态属性：需要手动拷贝
 * 4. displayName：用于调试
 * 5. 不要在 render 中使用：会导致重新挂载
 *
 * 四、HOC vs Hooks
 * - HOC：复用组件逻辑
 * - Hooks：复用状态逻辑
 * - 现代 React 倾向使用 Hooks
 * - HOC 仍有其独特价值
 *
 * ========== 学习路径 ==========
 *
 * 1. 先理解 withLoading：基础的 Props 注入
 * 2. 再学习 withAuth：多个 HOC 组合使用
 * 3. 理解 withLogger：HOC 的 ref 和 displayName 处理
 * 4. 掌握 withErrorBoundary：Error Boundary 特殊用法
 */

// 导出各 HOC 案例
export {default as withLoading} from './withLoading/withLoading';
export {default as LoadingDemo} from './withLoading/LoadingDemo';

export {default as withAuth, AuthProvider, useAuth} from './withAuth/withAuth';
export {default as AuthDemo} from './withAuth/AuthDemo';

export {default as withLogger, LoggerDebugPanel} from './withLogger/withLogger';
export {default as LoggerDemo} from './withLogger/LoggerDemo';

export {
  default as withErrorBoundary,
  ErrorBoundaryClass,
} from './withErrorBoundary/withErrorBoundary';
export {default as ErrorBoundaryDemo} from './withErrorBoundary/ErrorBoundaryDemo';
