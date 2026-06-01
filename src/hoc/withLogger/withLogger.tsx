/**
 * 【withLogger HOC - 日志记录与调试】
 *
 * 一、withLogger 核心功能
 * 1. 组件生命周期日志
 * 2. Props 变化监控
 * 3. 性能追踪
 * 4. 用户行为记录
 *
 * 二、HOC 的 ref 处理
 *
 * 重点：HOC 默认不会传递 ref
 *
 * 错误做法：
 * jsx
 * const EnhancedComponent = withLogger(MyComponent);
 * <EnhancedComponent ref={myRef} /> // ref 不生效！
 *
 *
 * 正确做法 - 使用 forwardRef：
 * jsx
 * function withLogger(WrappedComponent) {
 *   return React.forwardRef((props, ref) => {
 *     return <WrappedComponent {...props} ref={ref} />;
 *   });
 * }
 *
 *
 * 三、displayName 调试
 *
 * HOC 会改变组件的 displayName，导致在 React DevTools 中难以识别
 *
 * 推荐做法：
 * jsx
 * withLogger.Component.displayName = `withLogger(${getDisplayName(WrappedComponent)})`;
 *
 *
 * 四、静态属性处理
 *
 * HOC 不会自动拷贝原始组件的静态属性
 *
 * 需要手动处理：
 * jsx
 * EnhancedComponent.staticMethod = WrappedComponent.staticMethod;
 * EnhancedComponent.defaultProps = WrappedComponent.defaultProps;
 *
 */
import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet} from 'react-native';

// 日志配置
interface LoggerConfig {
  /** 是否启用日志 */
  enabled?: boolean;
  /** 是否记录组件挂载/卸载 */
  logLifecycle?: boolean;
  /** 是否记录 props 变化 */
  logPropsChange?: boolean;
  /** 是否记录渲染性能 */
  logRenderTime?: boolean;
  /** 自定义日志前缀 */
  prefix?: string;
}

// 性能记录类型
interface PerformanceRecord {
  mountTime: number;
  renderTimes: number[];
  lastRenderTime: number;
}

// 默认配置
const defaultConfig: Required<LoggerConfig> = {
  enabled: __DEV__, // 仅在开发环境启用
  logLifecycle: true,
  logPropsChange: true,
  logRenderTime: true,
  prefix: '🔍',
};

// 获取组件显示名称
function getDisplayName(WrappedComponent: React.ComponentType<any>): string {
  return WrappedComponent.displayName || WrappedComponent.name || 'Component';
}

/**
 * withLogger HOC
 * 用于日志记录和性能监控
 */
export default function withLogger<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  config: LoggerConfig = {},
) {
  const finalConfig = {...defaultConfig, ...config};
  const performanceMap = new Map<string, PerformanceRecord>();

  // 创建或获取性能记录
  function getPerformanceRecord(componentName: string): PerformanceRecord {
    if (!performanceMap.has(componentName)) {
      performanceMap.set(componentName, {
        mountTime: 0,
        renderTimes: [],
        lastRenderTime: 0,
      });
    }
    return performanceMap.get(componentName)!;
  }

  // 格式化日志时间戳
  function formatTimestamp(): string {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now
      .getMilliseconds()
      .toString()
      .padStart(3, '0')}`;
  }

  // 打印日志
  function log(...args: any[]) {
    if (!finalConfig.enabled) return;
    const timestamp = formatTimestamp();
    console.log(`${finalConfig.prefix} [${timestamp}]`, ...args);
  }

  // 创建增强组件（不支持 ref 传递）
  const EnhancedComponent: React.FC<P> = props => {
    const componentName = getDisplayName(WrappedComponent);
    const performance = getPerformanceRecord(componentName);
    const previousProps = useRef(props);

    // 组件挂载
    useEffect(() => {
      const mountTime = Date.now();
      performance.mountTime = mountTime;

      if (finalConfig.logLifecycle) {
        log(`${componentName} 组件已挂载`);
        log(`  - 初始 Props:`, JSON.stringify(props, null, 2));
      }

      return () => {
        if (finalConfig.logLifecycle) {
          log(`${componentName} 组件已卸载`);
          log(`  - 渲染次数: ${performance.renderTimes.length}`);
          if (performance.renderTimes.length > 0) {
            const avgTime =
              performance.renderTimes.reduce((a, b) => a + b, 0) /
              performance.renderTimes.length;
            log(`  - 平均渲染时间: ${avgTime.toFixed(2)}ms`);
          }
        }
        performanceMap.delete(componentName);
      };
    }, []);

    // Props 变化监控
    if (finalConfig.logPropsChange) {
      const changedProps: string[] = [];
      const prevProps = previousProps.current as any;
      const currProps = props as any;

      Object.keys(currProps).forEach(key => {
        if (JSON.stringify(prevProps[key]) !== JSON.stringify(currProps[key])) {
          changedProps.push(key);
        }
      });

      if (changedProps.length > 0) {
        log(`${componentName} Props 变化:`, changedProps.join(', '));
      }

      previousProps.current = props;
    }

    // 渲染性能追踪
    if (finalConfig.logRenderTime) {
      const renderStartTime = Date.now();

      // 在下一次渲染时记录上次渲染的耗时
      requestAnimationFrame(() => {
        const renderTime = Date.now() - renderStartTime;
        performance.renderTimes.push(renderTime);
        performance.lastRenderTime = renderTime;

        if (renderTime > 16) {
          // 超过一帧（16.67ms）
          log(`⚠️ ${componentName} 渲染时间较长: ${renderTime.toFixed(2)}ms`);
        }
      });
    }

    return <WrappedComponent {...props} />;
  };

  return EnhancedComponent;
}

// 调试信息展示组件
export const LoggerDebugPanel: React.FC<{visible?: boolean}> = ({
  visible = false,
}) => {
  const [logs, setLogs] = React.useState<string[]>([]);

  React.useEffect(() => {
    const originalLog = console.log;

    console.log = (...args) => {
      const logString = args
        .map(arg =>
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg,
        )
        .join(' ');
      setLogs(prev => [...prev.slice(-49), logString]);
      originalLog.apply(console, args);
    };

    return () => {
      console.log = originalLog;
    };
  }, []);

  if (!visible) return null;

  return (
    <View style={styles.debugPanel}>
      <Text style={styles.panelTitle}>调试日志</Text>
      <View style={styles.logContainer}>
        {logs.map((log, index) => (
          <Text key={index} style={styles.logItem}>
            {log}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  debugPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a1a1a',
    maxHeight: 300,
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -5},
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  panelTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 16,
  },
  logContainer: {
    maxHeight: 250,
    overflow: 'scroll',
  },
  logItem: {
    color: '#ccc',
    fontSize: 12,
    marginVertical: 2,
    fontFamily: 'Courier New',
  },
});
