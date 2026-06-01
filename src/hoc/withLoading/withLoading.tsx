/**
 * 【withLoading HOC - 加载状态管理】
 *
 * 一、HOC 概述
 * HOC（Higher-Order Component）高阶组件是 React 的高级设计模式：
 * - 接收一个组件作为参数
 * - 返回一个增强后的新组件
 * - 用于复用组件逻辑，实现横切关注点（Cross-Cutting Concerns）
 *
 * 二、withLoading 核心功能
 * 1. 自动管理加载状态
 * 2. 显示/隐藏加载指示器
 * 3. 统一的加载 UI 样式
 * 4. 处理加载超时
 *
 * 三、HOC 注意事项
 * 1. Props 透传：确保原始组件的 props 能正确传递
 *    - 使用 {...props} 展开运算符
 *    - 注意不要覆盖必要的 props
 *
 * 2. 静态属性拷贝
 *    - HOC 不会拷贝原始组件的静态方法
 *    - 需要手动拷贝：HoC.staticMethod = OriginComponent.staticMethod
 *
 * 3. Refs 不会被透传
 *    - 需要使用 React.forwardRef 配合
 *    - 或者在 HOC 内部处理 ref
 *
 * 4. 不要在 render 方法中使用 HOC
 *    - 每次渲染都会创建新的组件，导致子组件卸载和重新挂载
 *    - 应在组件外部定义 HOC
 */
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Animated,
} from 'react-native';

/**
 * withLoading HOC
 * @param WrappedComponent - 要包装的原始组件
 * @param loadingOptions - 加载配置选项
 */
export default function withLoading(
  WrappedComponent: React.ComponentType<any>,
  loadingOptions: {
    loadingText?: string;
    timeout?: number;
    loadingColor?: string;
  } = {},
) {
  const {
    loadingText = '加载中...',
    timeout = 10000,
    loadingColor = '#007AFF',
  } = loadingOptions;

  return function WithLoadingComponent(props: any) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fadeAnim = useState(new Animated.Value(1))[0];

    // 通过 props 注入加载控制方法
    const withLoadingProps = {
      ...props,
      // 开始加载
      startLoading: () => {
        setIsLoading(true);
        setError(null);
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 200,
          useNativeDriver: true,
        }).start();
      },
      // 结束加载
      endLoading: () => {
        setIsLoading(false);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      },
      // 设置错误
      setLoadingError: (message: string) => {
        setError(message);
        setIsLoading(false);
      },
    };

    // 加载超时处理
    useEffect(() => {
      let timeoutId: NodeJS.Timeout;
      if (isLoading) {
        timeoutId = setTimeout(() => {
          setError('加载超时，请重试');
          setIsLoading(false);
        }, timeout);
      }
      return () => {
        if (timeoutId) clearTimeout(timeoutId);
      };
    }, [isLoading, timeout]);

    return (
      <View style={styles.container}>
        <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
          {/* 
            重要：使用 {...withLoadingProps} 展开 props
            确保原始组件能接收到所有传入的 props
          */}
          <WrappedComponent {...withLoadingProps} />
        </Animated.View>

        {/* 加载指示器 */}
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={loadingColor} />
              <Text style={styles.loadingText}>{loadingText}</Text>
            </View>
          </View>
        )}

        {/* 错误提示 */}
        {error && (
          <View style={styles.errorOverlay}>
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
              <Text
                style={styles.retryButton}
                onPress={() => {
                  setError(null);
                }}>
                确定
              </Text>
            </View>
          </View>
        )}
      </View>
    );
  };
}

// 加载样式
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    minWidth: 150,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#333',
  },
  errorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    minWidth: 200,
  },
  errorText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
