/**
 * 【useMemo 深入理解与实践】
 *
 * useMemo 是 React Native 中用于性能优化的重要 Hook，本文件深入讲解其使用场景和最佳实践。
 *
 * 一、什么是 useMemo？
 * 1. useMemo 是一个 Hook，用于缓存计算结果
 * 2. 语法：const value = useMemo(() => compute(), [deps])
 * 3. 只有当依赖项变化时，才会重新计算
 * 4. 用于避免重复执行昂贵的计算操作
 *
 * 二、为什么需要 useMemo？
 * 1. 每次渲染都会重新执行组件函数
 * 2. 复杂的计算逻辑会每次都执行，消耗性能
 * 3. 不相关的数据变化也会触发无关计算
 * 4. useMemo 可以跳过不必要的计算
 *
 * 三、useMemo vs useCallback
 * 1. useMemo：缓存计算结果（值）
 * 2. useCallback：缓存函数引用
 * 3. 本质关系：useCallback(fn, deps) === useMemo(() => fn, deps)
 * 4. 选择原则：
 *    - 需要函数引用稳定性 -> useCallback
 *    - 需要计算结果缓存 -> useMemo
 *
 * 四、useMemo 的使用场景
 * 1. 复杂计算：排序、筛选、统计、大数据处理
 * 2. 保持引用稳定：对象、数组作为其他 Hooks 的依赖
 * 3. 组件缓存：整个 JSX 结构作为返回值
 * 4. 派生状态：从现有状态计算得出的新状态
 *
 * 五、性能优化注意事项
 * 1. 不要过度优化：先 profiling，再优化
 * 2. 依赖项要完整：避免使用过时的闭包值
 * 3. 计算成本 vs 缓存成本：简单的计算可能缓存成本更高
 * 4. 配合 React.memo：useMemo 保持引用，React.memo 检查引用
 *
 * 六、常见错误
 * 1. 依赖项为空数组 []：可能导致使用过时的值
 * 2. 依赖项过多：可能导致缓存失效频繁
 * 3. 计算逻辑过于简单：缓存检查成本可能更高
 */

import {FlatList, StyleSheet} from 'react-native';
import BasicMemoDemo from './children/BasicMemoDemo';
import ListProcessingDemo from './children/ListProcessingDemo';
import DerivedStateDemo from './children/DerivedStateDemo';
import ReferenceStabilityDemo from './children/ReferenceStabilityDemo';
import CombinedDemo from './children/CombinedDemo';

export default () => {
  return (
    <FlatList
      style={styles.container}
      data={[
        {key: 'basic', component: <BasicMemoDemo />},
        {key: 'list', component: <ListProcessingDemo />},
        {key: 'derived', component: <DerivedStateDemo />},
        {key: 'reference', component: <ReferenceStabilityDemo />},
        {key: 'combined', component: <CombinedDemo />},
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