/**
 * 【withAuth HOC - 权限验证与访问控制】
 *
 * 一、withAuth 核心功能
 * 1. 用户登录状态验证
 * 2. 权限检查
 * 3. 访问控制（未登录跳转登录页）
 * 4. 权限不足显示无权限页面
 *
 * 二、HOC 高级特性
 *
 * 1. 装饰器模式 vs HOC
 *    - 装饰器：@withAuth 等同于 withAuth(Component)
 *    - HOC：withAuth(Component) 直接调用
 *
 * 2. 组合多个 HOC
 *    - 链式调用：withAuth(withLoading(Component))
 *    - 推荐顺序：权限 -> 加载 -> 日志
 *
 * 3. HOC 与 Hooks 的选择
 *    - HOC：复用组件逻辑，跨组件共享
 *    - Hooks：复用状态逻辑，单组件内共享
 *    - 趋势：Hooks 为主，HOC 用于特殊场景
 *
 * 三、注意事项
 *
 * 1. HOC 参数类型处理
 *    - 泛型约束：确保类型安全
 *    - Props 合并：原始 props + HOC 添加的 props
 *
 * 2. 显示层级控制
 *    - 权限验证通常在最外层
 *    - 避免组件重复渲染
 *
 * 3. 路由集成
 *    - 配合 React Navigation
 *    - 使用 navigation.navigate 进行跳转
 */
import React, {createContext, useContext} from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';

// 用户信息类型
interface User {
  id: string;
  name: string;
  role: 'admin' | 'vip' | 'normal';
}

// 权限上下文
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

// Auth Provider
export const AuthProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [user, setUser] = React.useState<User | null>(null);

  const login = (newUser: User) => {
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

// 使用 hook 获取 auth context
export const useAuth = () => useContext(AuthContext);

/**
 * withAuth HOC 配置选项
 */
interface WithAuthOptions {
  /** 需要的权限角色 */
  requiredRole?: 'admin' | 'vip' | 'normal';
  /** 权限不足时显示的提示 */
  unauthorizedMessage?: string;
  /** 自定义登录页面 */
  loginComponent?: React.ComponentType<any>;
  /** 是否在权限不足时显示无权限页面，false 则跳转到登录 */
  showUnauthorized?: boolean;
}

/**
 * 权限等级映射
 * 数字越大，权限越高
 */
const roleHierarchy: Record<string, number> = {
  normal: 1,
  vip: 2,
  admin: 3,
};

/**
 * withAuth HOC
 * 用于权限验证和访问控制
 */
export default function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions = {},
) {
  const {
    requiredRole,
    unauthorizedMessage = '您没有权限访问此页面',
    showUnauthorized = true,
  } = options;

  return function WithAuthComponent(
    props: Omit<P, 'user' | 'isAuthenticated'>,
  ) {
    const {user, isAuthenticated, login, logout} = useAuth();

    // 检查权限
    const hasPermission = () => {
      if (!requiredRole) return true;
      if (!user) return false;

      const userLevel = roleHierarchy[user.role] || 0;
      const requiredLevel = roleHierarchy[requiredRole] || 0;

      return userLevel >= requiredLevel;
    };

    // 未登录：显示登录提示
    if (!isAuthenticated) {
      return (
        <View style={styles.container}>
          <View style={styles.centerContent}>
            <Text style={styles.title}>需要登录</Text>
            <Text style={styles.message}>请先登录后再访问此页面</Text>
            <View style={styles.buttonGroup}>
              <Button
                title="普通用户登录"
                onPress={() => login({id: '1', name: '张三', role: 'normal'})}
              />
              <Button
                title="VIP用户登录"
                onPress={() => login({id: '2', name: '李四', role: 'vip'})}
              />
              <Button
                title="管理员登录"
                onPress={() => login({id: '3', name: '王五', role: 'admin'})}
              />
            </View>
          </View>
        </View>
      );
    }

    // 权限不足
    if (!hasPermission()) {
      if (showUnauthorized) {
        return (
          <View style={styles.container}>
            <View style={styles.centerContent}>
              <Text style={styles.unauthorizedIcon}>🔒</Text>
              <Text style={styles.title}>权限不足</Text>
              <Text style={styles.message}>{unauthorizedMessage}</Text>
              <Text style={styles.roleInfo}>
                当前用户：{user?.name || '未知'} ({user?.role || '未登录'})
              </Text>
              <Text style={styles.roleInfo}>
                需要权限：{requiredRole || '任意用户'}
              </Text>
              <Button title="退出登录" onPress={logout} />
            </View>
          </View>
        );
      } else {
        // 可以在这里添加跳转到登录页的逻辑
        return null;
      }
    }

    // 权限通过，渲染组件
    return (
      <WrappedComponent
        {...(props as P)}
        user={user}
        isAuthenticated={isAuthenticated}
      />
    );
  };
}

// 无权限页面样式
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  unauthorizedIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  roleInfo: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
