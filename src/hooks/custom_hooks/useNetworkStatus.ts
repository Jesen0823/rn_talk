/**
 * 【useNetworkStatus - 网络状态 Hook】
 *
 * 知识点：
 * 1. 事件监听
 * 2. cleanup 清理监听
 * 3. useState + useEffect 组合
 *
 * 适用场景：
 * - 网络状态提示
 * - 离线模式处理
 * - API 请求重试
 *
 * 注意：由于 @react-native-community/netinfo 需要单独安装，
 * 此处使用模拟实现展示原理。
 * 实际使用建议安装：npm install @react-native-community/netinfo
 */
import {useState, useEffect} from 'react';

interface NetworkStatus {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  type: string | null;
  details: {
    isConnectionExpensive?: boolean;
    strength?: number;
    ipAddress?: string;
  } | null;
}

/**
 * 模拟获取网络状态
 * 实际项目中应使用 @react-native-community/netinfo
 */
const fetchNetworkStatus = (): Promise<NetworkStatus> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        isConnected: true,
        isInternetReachable: true,
        type: 'wifi',
        details: {
          isConnectionExpensive: false,
          strength: 4,
          ipAddress: '192.168.1.100',
        },
      });
    }, 100);
  });
};

export default function useNetworkStatus(): NetworkStatus {
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isConnected: null,
    isInternetReachable: null,
    type: null,
    details: null,
  });

  useEffect(() => {
    // 初始检查
    const fetchCurrentStatus = async () => {
      try {
        const status = await fetchNetworkStatus();
        setNetworkStatus(status);
      } catch (error) {
        console.error('Error fetching network status:', error);
      }
    };

    fetchCurrentStatus();

    // 模拟定期检查（实际项目中应使用 NetInfo.addEventListener）
    const interval = setInterval(fetchCurrentStatus, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return networkStatus;
}
