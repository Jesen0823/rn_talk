/**
 * 【useCallback 深入理解与实践】
 *
 * useCallback 是 React Native 性能优化的重要工具，本文件深入讲解其使用场景和最佳实践。
 *
 * 一、什么是 useCallback？
 * 1. useCallback 是一个 Hook，用于缓存函数引用
 * 2. 语法：const fn = useCallback(() => {...}, [deps])
 * 3. 返回一个记忆化的回调函数
 * 4. 只有当依赖项变化时，才会返回新的函数引用
 *
 * 二、为什么需要 useCallback？
 * 1. JavaScript 中函数每次调用都会创建新引用
 * 2. 即使函数内容相同，不同引用也会被 === 判定为不相等
 * 3. 这会导致：
 *    - 子组件不必要的重新渲染（当函数作为 props 传递时）
 *    - useEffect 意外触发（当函数作为依赖时）
 *    - useMemo 缓存失效（当函数作为依赖时）
 *
 * 三、useCallback vs 不用 useCallback
 *
 * 不使用 useCallback：
 * const handlePress = () => { doSomething(id); }
 * // 每次渲染都会创建新函数
 *
 * 使用 useCallback：
 * const handlePress = useCallback(() => { doSomething(id); }, [id]);
 * // 只有 id 变化时才创建新函数
 *
 * 四、useCallback 的本质
 * useCallback(fn, deps) === useMemo(() => fn, deps)
 * useCallback 是 useMemo 的语法糖，专门用于函数
 *
 * 五、使用场景
 * 1. 作为 React.memo 包装的子组件的 props
 * 2. 作为 useEffect 的依赖项
 * 3. 作为 useMemo 的依赖项
 * 4. 作为其他 Hooks 的依赖项
 * 5. 传递给需要稳定引用的第三方库
 *
 * 六、注意事项
 * 1. 不要过度使用：在简单组件中可能弊大于利
 * 2. 配合 React.memo 使用效果最佳
 * 3. 依赖项要完整，否则可能产生闭包陷阱
 * 4. 现代 React 中，编译器会自动优化（React Compiler）
 */

import {FlatList, StyleSheet} from 'react-native';
import FunctionReferenceDemo from './children/FunctionReferenceDemo';
import ParentWithMemo from './children/ParentWithMemo';
import EffectDependencyDemo from './children/EffectDependencyDemo';
import ListRenderingDemo from './children/ListRenderingDemo';
import DebounceThrottleDemo from './children/DebounceThrottleDemo';

export default () => {
  return (
    <FlatList
      style={styles.container}
      data={[
        {key: 'basic', component: <FunctionReferenceDemo />},
        {key: 'with_memo', component: <ParentWithMemo />},
        {key: 'effect', component: <EffectDependencyDemo />},
        {key: 'list', component: <ListRenderingDemo />},
        {key: 'debounce_throttle', component: <DebounceThrottleDemo />},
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