/**
 * 【Hooks 高级进阶 Hooks 演示】
 *
 * 本文件演示 React Native 中更高级的 Hooks：
 *
 * 一、useReducer - 复杂状态管理
 * 1. useState 的替代方案，适合复杂的状态逻辑
 * 2. 语法：const [state, dispatch] = useReducer(reducer, initialState)
 * 3. reducer 函数：(state, action) => newState
 * 4. 优势：状态更新逻辑集中，便于测试和调试
 * 5. 与 Redux 的区别：
 *    - useReducer 是组件级别的，不需要额外库
 *    - 没有 middleware，需要时可配合 useEffect 实现
 *
 * 二、useCallback - 函数缓存
 * 1. 语法：const fn = useCallback(() => {...}, [deps])
 * 2. 作用：缓存函数引用，避免不必要的重新创建
 * 3. 主要用途：
 *    - 作为子组件的 props 时，避免子组件不必要渲染
 *    - 作为 useEffect 的依赖时，确保函数引用稳定
 *    - 作为其他 Hooks 的依赖
 * 4. 注意事项：不要过度使用，只有在必要时使用
 *
 * 三、useMemo - 值缓存
 * 1. 语法：const value = useMemo(() => compute(), [deps])
 * 2. 作用：缓存计算结果，避免重复计算
 * 3. 主要用途：
 *    - 复杂计算（如排序、筛选）
 *    - 保持对象/数组引用稳定
 *    - 传递给 useCallback 使用的值
 * 4. 本质：useMemo(() => fn, [deps]) === useCallback(fn, [deps])
 *
 * 四、自定义 Hooks
 * 1. 将可复用的逻辑提取到自定义 Hook 中
 * 2. 命名规范：以 'use' 开头
 * 3. 内部可以使用其他 Hooks
 * 4. 实现逻辑复用，减少代码重复
 *
 * 五、性能优化原则
 * 1. 不要过早优化，先实现功能
 * 2. 使用 React DevTools Profiler 分析性能
 * 3. 优先优化造成性能瓶颈的代码
 * 4. useCallback 和 useMemo 配合 React.memo 使用效果最佳
 */

import {View, FlatList, StyleSheet} from 'react-native';
import ReducerCounterExample from './children/ReducerCounterExample';
import FormExample from './children/FormExample';
import CallbackMemoExample from './children/CallbackMemoExample';
import CustomHooksExample from './children/CustomHooksExample';

const Separator = () => <View style={styles.separator} />;

export default () => {
  return (
    <FlatList
      style={styles.container}
      data={[
        {key: 'reducer_counter', component: <ReducerCounterExample />},
        {key: 'reducer_form', component: <FormExample />},
        {key: 'callback_memo', component: <CallbackMemoExample />},
        {key: 'custom_hooks', component: <CustomHooksExample />},
      ]}
      keyExtractor={item => item.key}
      renderItem={({item}) => item.component}
      ItemSeparatorComponent={Separator}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  separator: {
    width: '100%',
    height: 2,
    backgroundColor: '#e82a2a',
  },
});
