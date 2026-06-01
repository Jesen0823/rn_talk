/**
 * 【useLocalStorage - 本地存储 Hook】
 *
 * 知识点：
 * 1. useState + useEffect 组合
 * 2. 异步操作处理
 * 3. JSON 序列化/反序列化
 * 4. useCallback 优化
 *
 * 适用场景：
 * - 用户偏好设置
 * - 表单数据持久化
 * - 离线数据缓存
 *
 * 注意：由于 React Native 0.72+ AsyncStorage 需要单独安装，
 * 此处使用模拟实现展示原理。
 * 实际使用建议安装：npm install @react-native-async-storage/async-storage
 */
import {useState, useEffect, useCallback, useRef} from 'react';

/**
 * 模拟的存储对象
 * 实际项目中应使用 @react-native-async-storage/async-storage
 */
const mockStorage: Record<string, string> = {};

/**
 * 获取存储的值
 */
const getItem = async (key: string): Promise<string | null> => {
  return mockStorage[key] || null;
};

/**
 * 设置存储的值
 */
const setItem = async (key: string, value: string): Promise<void> => {
  mockStorage[key] = value;
};

/**
 * 删除存储的值
 */
const removeItem = async (key: string): Promise<void> => {
  delete mockStorage[key];
}

export default function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const initialValueRef = useRef(initialValue);

  // 初始化：从存储中读取
  useEffect(() => {
    const loadData = async () => {
      try {
        const item = await getItem(key);
        if (item !== null) {
          setStoredValue(JSON.parse(item));
        }
      } catch (error) {
        console.error(`Error loading ${key} from storage:`, error);
      }
    };

    loadData();
  }, [key]);

  // 保存值到存储
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        // 支持函数式更新
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);

        // 保存到存储
        setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error saving ${key} to storage:`, error);
      }
    },
    [key, storedValue],
  );

  // 删除值
  const removeValue = useCallback(() => {
    try {
      removeItem(key);
      setStoredValue(initialValueRef.current);
    } catch (error) {
      console.error(`Error removing ${key} from storage:`, error);
    }
  }, [key]);

  return [storedValue, setValue, removeValue];
}
