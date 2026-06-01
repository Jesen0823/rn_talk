/**
 * 【Hooks 核心基础 Hooks 演示】
 *
 * React Native 中最常用的四个基础 Hooks：
 *
 * 一、useState - 状态管理
 * 1. 语法：const [state, setState] = useState(initialValue)
 * 2. setState 可以是值或函数：setState(newValue) 或 setState(prev => newValue)
 * 3. 特点：状态更新触发组件重新渲染
 * 4. 最佳实践：对于引用类型，使用 useRef 或 useReducer 管理
 *
 * 二、useEffect - 副作用处理
 * 1. 语法：useEffect(() => { effect; return cleanup; }, [deps])
 * 2. 执行时机：组件渲染后执行
 * 3. cleanup 函数：组件卸载前或下次 effect 执行前执行
 * 4. 依赖数组：控制 effect 执行时机
 *    - []: 只执行一次（类似 componentDidMount）
 *    - 无依赖：每次渲染都执行（慎用）
 *    - [dep1, dep2]: 依赖变化时执行
 *
 * 三、useRef - 引用管理
 * 1. 语法：const ref = useRef(initialValue)
 * 2. ref.current 可变，修改不触发重新渲染
 * 3. 用途：存储不需要触发渲染的值（如 timer ID）
 * 4. 也可用于访问 DOM 元素（Web）或原生组件
 *
 * 四、useContext - 跨组件通信
 * 1. 语法：const value = useContext(Context)
 * 2. 配合 React.createContext 创建上下文
 * 3. Provider 改变时，所有使用该 Context 的组件都会更新
 * 4. 适用场景：主题、语言、用户信息等全局状态
 *
 * 五、Hooks 使用规则
 * 1. 只能在函数组件或自定义 Hook 中调用
 * 2. 不能在循环、条件语句、嵌套函数中调用
 * 3. Hook 的调用顺序必须稳定
 */

import {FlatList, StyleSheet} from 'react-native';
import CounterExample from './children/CounterExample';
import EffectExample from './children/EffectExample';
import RefExample from './children/RefExample';
import ContextExample from './children/ContextExample';

export default () => {
  return (
    <FlatList
      style={styles.container}
      data={[
        {key: 'counter', component: <CounterExample />},
        {key: 'effect', component: <EffectExample />},
        {key: 'ref', component: <RefExample />},
        {key: 'context', component: <ContextExample />},
      ]}
      keyExtractor={item => item.key}
      renderItem={({item}) => item.component}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
