/**
 * 【Custom Hooks 综合演示】
 *
 * 本文件展示所有自定义 Hooks 的实际使用效果
 */
import React, {useState} from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';
import useWindowSize from './useWindowSize';
import {useDebounce, useDebouncedCallback} from './useDebounce';
import useThrottle, {useThrottledValue} from './useThrottle';
import usePrevious from './usePrevious';
import useToggle from './useToggle';
import useLocalStorage from './useLocalStorage';
import useNetworkStatus from './useNetworkStatus';
import useAsyncData from './useAsyncData';

const CustomHooksDemo = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>自定义 Hooks 综合演示</Text>

      {/* useWindowSize 演示 */}
      <WindowSizeDemo />

      {/* useDebounce 演示 */}
      <DebounceDemo />

      {/* useDebouncedCallback 演示 */}
      <DebouncedCallbackDemo />

      {/* useThrottle 演示 */}
      <ThrottleDemo />

      {/* useThrottle 回调演示 */}
      <ThrottleCallbackDemo />

      {/* usePrevious 演示 */}
      <PreviousDemo />

      {/* useToggle 演示 */}
      <ToggleDemo />

      {/* useLocalStorage 演示 */}
      <LocalStorageDemo />

      {/* useNetworkStatus 演示 */}
      <NetworkStatusDemo />

      {/* useAsyncData 演示 */}
      <AsyncDataDemo />
    </ScrollView>
  );
};

/** useWindowSize 演示 */
const WindowSizeDemo = () => {
  const {width, height, scale} = useWindowSize();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useWindowSize 窗口尺寸</Text>
      <Text>窗口宽度: {width}</Text>
      <Text>窗口高度: {height}</Text>
      <Text>缩放比例: {scale}</Text>
      <Text style={styles.tip}>旋转屏幕查看数值变化</Text>
    </View>
  );
};

/** useDebounce 演示 - 防抖值 */
const DebounceDemo = () => {
  const [input, setInput] = useState('');
  const debouncedValue = useDebounce(input, 500);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useDebounce 防抖（值）</Text>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="输入文字..."
      />
      <Text>原始值: {input}</Text>
      <Text>防抖值: {debouncedValue}</Text>
      <Text style={styles.tip}>停止输入 500ms 后，防抖值才会更新</Text>
    </View>
  );
};

/** useDebouncedCallback 演示 - 防抖回调 */
const DebouncedCallbackDemo = () => {
  const [count, setCount] = useState(0);

  const debouncedLog = useDebouncedCallback(() => {
    setCount(c => c + 1);
    console.log('防抖回调执行！');
  }, 1000);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useDebouncedCallback 防抖（回调）</Text>
      <Button title="快速点击多次" onPress={debouncedLog} />
      <Text>回调执行次数: {count}</Text>
      <Text style={styles.tip}>1秒内多次点击只执行一次</Text>
    </View>
  );
};

/** useThrottle 演示 - 值版本 */
const ThrottleDemo = () => {
  const [value, setValue] = useState(0);
  const throttledValue = useThrottledValue(value, 1000);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useThrottledValue 节流（值）</Text>
      <Button title="快速点击" onPress={() => setValue(v => v + 1)} />
      <Text>原始值: {value}</Text>
      <Text>节流值: {throttledValue}</Text>
      <Text style={styles.tip}>每秒最多更新一次节流值</Text>
    </View>
  );
};

/** useThrottle 演示 - 回调版本 */
const ThrottleCallbackDemo = () => {
  const [count, setCount] = useState(0);
  const [lastExecute, setLastExecute] = useState<string>('无');

  const handleClick = useThrottle(() => {
    setCount(c => c + 1);
    setLastExecute(new Date().toLocaleTimeString());
  }, 2000);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useThrottle 节流（回调）</Text>
      <Button title="快速点击（2秒内只执行一次）" onPress={handleClick} />
      <Text>执行次数: {count}</Text>
      <Text>上次执行: {lastExecute}</Text>
      <Text style={styles.tip}>2秒内快速点击多次，函数只会执行一次</Text>
    </View>
  );
};

/** usePrevious 演示 */
const PreviousDemo = () => {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>usePrevious 上一个值</Text>
      <Button title="增加" onPress={() => setCount(c => c + 1)} />
      <Text>当前值: {count}</Text>
      <Text>上一个值: {previousCount ?? '无'}</Text>
    </View>
  );
};

/** useToggle 演示 */
const ToggleDemo = () => {
  const [isOn, toggle, setOn] = useToggle(false);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useToggle 开关</Text>
      <View style={[styles.toggleBox, isOn && styles.toggleOn]}>
        <Text style={styles.toggleText}>{isOn ? 'ON' : 'OFF'}</Text>
      </View>
      <View style={styles.buttonRow}>
        <Button title="切换" onPress={toggle} />
        <Button title="打开" onPress={() => setOn(true)} />
        <Button title="关闭" onPress={() => setOn(false)} />
      </View>
    </View>
  );
};

/** useLocalStorage 演示 */
const LocalStorageDemo = () => {
  const [name, setName, clearName] = useLocalStorage('userName', '');
  const [savedName, setSavedName] = useState('');

  const handleSave = () => {
    setName(savedName);
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useLocalStorage 本地存储</Text>
      <TextInput
        style={styles.input}
        value={savedName}
        onChangeText={setSavedName}
        placeholder="输入名字..."
      />
      <View style={styles.buttonRow}>
        <Button title="保存" onPress={handleSave} />
        <Button title="清除" onPress={clearName} />
      </View>
      <Text>保存的名字: {name || '(空)'}</Text>
      <Text style={styles.tip}>关闭应用后重新打开，保存的名字仍会保留</Text>
    </View>
  );
};

/** useNetworkStatus 演示 */
const NetworkStatusDemo = () => {
  const networkStatus = useNetworkStatus();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useNetworkStatus 网络状态</Text>
      <Text>是否联网: {networkStatus.isConnected ? '是' : '否'}</Text>
      <Text>网络类型: {networkStatus.type || '未知'}</Text>
      <Text>
        是否可访问:{' '}
        {networkStatus.isInternetReachable === true
          ? '是'
          : networkStatus.isInternetReachable === false
          ? '否'
          : '未知'}
      </Text>
      <Text style={styles.tip}>尝试切换飞行模式查看变化</Text>
    </View>
  );
};

/** useAsyncData 演示 */
const AsyncDataDemo = () => {
  const fetchData = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      message: '数据加载成功',
      timestamp: Date.now(),
    };
  };

  const {data, loading, error, execute, reset} = useAsyncData(fetchData, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>useAsyncData 异步数据</Text>
      {loading ? (
        <Text>加载中...</Text>
      ) : error ? (
        <Text style={styles.errorText}>错误: {error.message}</Text>
      ) : data ? (
        <Text>{JSON.stringify(data)}</Text>
      ) : (
        <Text>点击按钮加载数据</Text>
      )}
      <View style={styles.buttonRow}>
        <Button
          title={loading ? '加载中...' : '加载数据'}
          onPress={execute}
          disabled={loading}
        />
        <Button title="重置" onPress={reset} />
      </View>
      <Text style={styles.tip}>自动加载 + 手动执行 + 错误处理</Text>
    </View>
  );
};

export default CustomHooksDemo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
    textAlign: 'center',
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
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  tip: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
  },
  toggleBox: {
    width: 100,
    height: 60,
    backgroundColor: '#ddd',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 12,
  },
  toggleOn: {
    backgroundColor: '#34c759',
  },
  toggleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
});
