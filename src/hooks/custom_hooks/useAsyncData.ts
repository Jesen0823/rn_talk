/**
 * 【useAsyncData - 异步数据获取】
 *
 * 知识点：
 * 1. useState 管理多种状态
 * 2. useEffect 处理异步操作
 * 3. cleanup 防止内存泄漏
 * 4. 错误处理
 *
 * 适用场景：
 * - API 数据请求
 * - 文件读取
 * - 数据库查询
 */
import {useState, useEffect, useCallback, useRef} from 'react';

interface UseAsyncDataState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface UseAsyncDataReturn<T> extends UseAsyncDataState<T> {
  execute: () => Promise<void>;
  reset: () => void;
}

export default function useAsyncData<T>(
  asyncFn: () => Promise<T>,
  dependencies: any[] = [],
): UseAsyncDataReturn<T> {
  const [state, setState] = useState<UseAsyncDataState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  // 使用 ref 缓存 asyncFn，避免依赖变化时丢失最新引用
  const asyncFnRef = useRef(asyncFn);
  asyncFnRef.current = asyncFn;

  // 手动触发执行的函数
  const execute = useCallback(async () => {
    setState(prev => ({...prev, loading: true, error: null}));

    try {
      const result = await asyncFnRef.current();
      setState({
        data: result,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error as Error,
      });
    }
  }, []);

  // 重置状态
  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
    });
  }, []);

  // 自动执行：依赖变化时重新获取数据
  useEffect(() => {
    let mounted = true;

    setState(prev => ({...prev, loading: true}));

    asyncFnRef
      .current()
      .then(result => {
        if (mounted) {
          setState({
            data: result,
            loading: false,
            error: null,
          });
        }
      })
      .catch(error => {
        if (mounted) {
          setState({
            data: null,
            loading: false,
            error: error as Error,
          });
        }
      });

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return {
    ...state,
    execute,
    reset,
  };
}
