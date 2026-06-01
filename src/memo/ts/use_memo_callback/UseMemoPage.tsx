/**
 * 【useMemo 与 useCallback 进阶使用演示】
 *
 * 知识点详解：
 *
 * 一、useMemo - 值缓存
 * 1. 作用：缓存计算结果，只有依赖项变化时才重新计算
 * 2. 语法：const value = useMemo(() => compute(), [deps])
 * 3. 使用场景：
 *    - 复杂计算（如排序、筛选、大数据处理）
 *    - 避免子组件不必要的重新渲染
 *    - 保持引用相等性（如传递给 useCallback 依赖的函数）
 *
 * 二、useCallback - 函数缓存
 * 1. 作用：缓存函数引用，避免函数被重新创建
 * 2. 语法：const fn = useCallback(() => {}, [deps])
 * 3. 本质：useMemo(() => fn, [deps]) 的语法糖
 * 4. 使用场景：
 *    - 作为子组件的 Props（避免子组件不必要的重渲染）
 *    - 作为其他 Hooks 的依赖项
 *    - 在 useEffect 依赖函数时确保引用稳定
 *
 * 三、性能优化原则
 * 1. 不要过早优化：先实现功能，有性能问题时再优化
 * 2. 使用 React DevTools 分析渲染性能
 * 3. 配合 React.memo 实现完整优化链
 *
 * 四、本案例演示
 * - useMemo：计算消费清单总金额，避免重复计算
 * - useMemo：整体缓存组件结构
 * - useCallback：缓存点击回调函数
 */
import {View} from 'react-native';
import ConsumeList from './ConsumeList';

export default () => {
  return (
    <View style={{width: '100%'}}>
      <ConsumeList />
    </View>
  );
};
