/**
 * 【withErrorBoundary 使用示例 - 错误处理演示】
 *
 * 本文件演示如何使用 withErrorBoundary HOC 进行错误处理
 */
import React, {useState} from 'react';
import {View, Text, Button, StyleSheet, ScrollView} from 'react-native';
import withErrorBoundary, {ErrorBoundaryClass} from './withErrorBoundary';

/**
 * 正常工作的组件
 */
const WorkingComponent = () => {
  return (
    <View style={styles.componentContainer}>
      <Text style={styles.successIcon}>✅</Text>
      <Text style={styles.componentTitle}>正常运行</Text>
      <Text style={styles.componentDesc}>这个组件工作正常，没有错误</Text>
    </View>
  );
};

/**
 * 会抛出错误的组件
 */
const ErrorComponent = ({shouldThrow}: {shouldThrow: boolean}) => {
  if (shouldThrow) {
    throw new Error('这是一个故意抛出的错误！');
  }
  return (
    <View style={styles.componentContainer}>
      <Text style={styles.successIcon}>✅</Text>
      <Text style={styles.componentTitle}>准备抛出错误</Text>
      <Text style={styles.componentDesc}>点击"触发错误"按钮后会抛出错误</Text>
    </View>
  );
};

/**
 * 带错误边界的 ErrorComponent
 */
const SafeErrorComponent = withErrorBoundary(ErrorComponent, {
  onError: (error, info) => {
    console.log('错误被捕获:', error.message);
    console.log('组件堆栈:', info.componentStack);
  },
  recoveryDelay: 500,
});

/**
 * 异步错误组件 - 演示 try-catch 处理
 */
const AsyncErrorComponent = ({shouldFail}: {shouldFail: boolean}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleAsyncAction = async () => {
    setStatus('loading');
    try {
      // 模拟异步操作
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (shouldFail) {
            reject(new Error('异步操作失败了！'));
          } else {
            resolve('成功');
          }
        }, 1000);
      });
      setStatus('idle');
    } catch (error) {
      setStatus('error');
      setErrorMsg((error as Error).message);
    }
  };

  return (
    <View style={styles.componentContainer}>
      <Text style={styles.componentTitle}>异步错误处理</Text>
      <Text style={styles.componentDesc}>状态: {status}</Text>
      {status === 'error' && (
        <Text style={styles.errorText}>错误: {errorMsg}</Text>
      )}
      <Button
        title="执行异步操作"
        onPress={handleAsyncAction}
        disabled={status === 'loading'}
      />
    </View>
  );
};

/**
 * 嵌套错误边界演示
 */
const NestedErrorDemo = () => {
  const [error1, setError1] = useState(false);
  const [error2, setError2] = useState(false);

  const Component1 = withErrorBoundary(
    ({shouldError}: {shouldError: boolean}) => {
      if (shouldError) {
        throw new Error('组件1的错误');
      }
      return (
        <View style={styles.nestedComponent}>
          <Text>组件1（外层）</Text>
          <Button title="触发组件1错误" onPress={() => setError1(true)} />
        </View>
      );
    },
    {recoveryDelay: 500},
  );

  const Component2 = withErrorBoundary(
    ({shouldError}: {shouldError: boolean}) => {
      if (shouldError) {
        throw new Error('组件2的错误');
      }
      return (
        <View style={styles.nestedComponent}>
          <Text>组件2（内层）</Text>
          <Button title="触发组件2错误" onPress={() => setError2(true)} />
        </View>
      );
    },
    {recoveryDelay: 500},
  );

  return (
    <View style={styles.componentContainer}>
      <Text style={styles.componentTitle}>嵌套错误边界</Text>
      <Text style={styles.componentDesc}>
        每个组件有自己的错误边界，一个错误不会影响另一个
      </Text>
      <Component1 shouldError={error1} />
      <View style={{height: 10}} />
      <Component2 shouldError={error2} />
    </View>
  );
};

/**
 * 主演示页面
 */
const ErrorBoundaryDemo = () => {
  const [renderKey, setRenderKey] = useState(0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>错误边界演示</Text>
        <Button title="重置所有" onPress={() => setRenderKey(k => k + 1)} />
      </View>

      {/* 正常组件 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. 正常组件</Text>
        <WorkingComponent />
      </View>

      {/* 带错误边界的组件 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. 带错误边界的组件</Text>
        <SafeErrorComponent shouldThrow={renderKey % 2 === 0} />
        <Button title="重新挂载" onPress={() => setRenderKey(k => k + 1)} />
      </View>

      {/* 异步错误处理 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. 异步错误处理</Text>
        <Text style={styles.warningText}>
          注意：异步错误需要在 try-catch 中处理，Error Boundary 无法捕获
        </Text>
        <AsyncErrorComponent shouldFail={false} />
      </View>

      {/* 嵌套错误边界 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. 嵌套错误边界</Text>
        <NestedErrorDemo />
      </View>

      {/* 注意事项 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚠️ 注意事项</Text>
        <View style={styles.noteContainer}>
          <Text style={styles.noteText}>
            1. Error Boundary 只捕获渲染过程中的错误{'\n'}
            2. 事件处理器中的错误需要 try-catch{'\n'}
            3. 异步代码中的错误需要 try-catch{'\n'}
            4. 可以嵌套使用，每个边界负责自己的区域{'\n'}
            5. 生产环境应关闭错误详情显示
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ErrorBoundaryDemo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  componentContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  successIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  componentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  componentDesc: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 12,
  },
  errorText: {
    color: '#ff3b30',
    marginVertical: 8,
  },
  warningText: {
    fontSize: 12,
    color: '#ff9500',
    backgroundColor: '#fff5e6',
    padding: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  nestedComponent: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
  noteContainer: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  noteText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 22,
  },
});
