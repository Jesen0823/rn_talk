/**
 * 【withErrorBoundary HOC - 错误边界与异常处理】
 *
 * 一、Error Boundary 概述
 *
 * React 16 引入了 Error Boundary（错误边界）的概念：
 * - 用于捕获子组件树中的 JavaScript 错误
 * - 展示降级 UI，而不是整个应用崩溃
 * - 只能在类组件中实现（componentDidCatch）
 *
 * 二、HOC 包装 Error Boundary
 *
 * 由于 Error Boundary 必须是类组件，我们通过 HOC 包装：
 * - HOC 本身可以是函数组件
 * - 内部包含一个类组件作为 Error Boundary
 * - 提供统一的错误处理逻辑
 *
 * 三、错误边界能捕获什么？
 *
 * ✅ 能捕获：
 * - 渲染过程中的错误
 * - 生命周期方法中的错误
 * - 构造函数中的错误
 *
 * ❌ 不能捕获：
 * - 事件处理器中的错误（需用 try-catch）
 * - 异步代码中的错误（需用 try-catch）
 * - 错误边界自身的错误
 * - 错误边界外部的错误
 *
 * 四、错误恢复 (Recovery)
 *
 * componentDidCatch 可以用于：
 * 1. 记录错误日志
 * 2. 展示降级 UI
 * 3. 尝试恢复错误状态
 *
 * 使用 setState 的第二个参数（回调）可以在捕获错误后更新状态
 */
import React from 'react';
import {View, Text, Button, StyleSheet, TouchableOpacity} from 'react-native';

// 错误信息类型
interface ErrorInfo {
  componentStack?: string;
}

// 错误边界配置
interface ErrorBoundaryConfig {
  /** 错误回调 */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  /** 自定义降级 UI */
  fallback?: (error: Error, resetError: () => void) => React.ReactNode;
  /** 是否显示错误详情（生产环境应关闭） */
  showErrorDetails?: boolean;
  /** 错误恢复延迟（毫秒） */
  recoveryDelay?: number;
}

// 默认错误降级 UI
const DefaultErrorFallback: React.FC<{
  error: Error;
  resetError: () => void;
  showDetails?: boolean;
}> = ({error, resetError, showDetails = false}) => {
  return (
    <View style={styles.errorContainer}>
      <Text style={styles.errorIcon}>⚠️</Text>
      <Text style={styles.errorTitle}>出错了</Text>
      <Text style={styles.errorMessage}>
        {error.message || '发生了未知错误'}
      </Text>
      {showDetails && (
        <View style={styles.errorDetails}>
          <Text style={styles.errorStack}>{error.stack}</Text>
        </View>
      )}
      <TouchableOpacity style={styles.retryButton} onPress={resetError}>
        <Text style={styles.retryText}>重新加载</Text>
      </TouchableOpacity>
    </View>
  );
};

/**
 * ErrorBoundary 类组件
 * 用于捕获子组件中的错误
 */
class ErrorBoundaryClass extends React.Component<
  {children: React.ReactNode; config?: ErrorBoundaryConfig},
  {hasError: boolean; error: Error | null}
> {
  constructor(props: any) {
    super(props);
    this.state = {hasError: false, error: null};
  }

  // 捕获错误
  static getDerivedStateFromError(error: Error) {
    return {hasError: true, error};
  }

  // 记录错误
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    const {config} = this.props;

    // 调用错误回调
    if (config?.onError) {
      config.onError(error, {componentStack: errorInfo.componentStack || undefined});
    }

    // 上报错误到服务器
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  // 重置错误状态
  resetError = () => {
    const {config} = this.props;

    // 可选的恢复延迟
    if (config?.recoveryDelay) {
      setTimeout(() => {
        this.setState({hasError: false, error: null});
      }, config.recoveryDelay);
    } else {
      this.setState({hasError: false, error: null});
    }
  };

  render() {
    const {hasError, error} = this.state;
    const {children, config} = this.props;

    if (hasError && error) {
      // 显示降级 UI
      if (config?.fallback) {
        return config.fallback(error, this.resetError);
      }
      return (
        <DefaultErrorFallback
          error={error}
          resetError={this.resetError}
          showDetails={config?.showErrorDetails}
        />
      );
    }

    return children;
  }
}

/**
 * withErrorBoundary HOC
 * 用于包装任何组件，提供错误边界功能
 */
export default function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  config: ErrorBoundaryConfig = {},
) {
  const {
    onError,
    fallback,
    showErrorDetails = __DEV__,
    recoveryDelay = 0,
  } = config;

  return function WithErrorBoundaryComponent(props: P) {
    return (
      <ErrorBoundaryClass
        config={{
          onError,
          fallback,
          showErrorDetails,
          recoveryDelay,
        }}>
        <WrappedComponent {...props} />
      </ErrorBoundaryClass>
    );
  };
}

// 导出 ErrorBoundaryClass 供直接使用
export {ErrorBoundaryClass};

// 错误样式
const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  errorDetails: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    maxHeight: 200,
  },
  errorStack: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: '#999',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
