/**
 * 【类型声明入口文件】
 *
 * 本目录统一管理项目中所有自定义类型声明
 *
 * 目录结构：
 * - src/@types/index.d.ts          - 主入口，导出所有类型
 * - src/@types/images.d.ts         - 图片/资源模块声明
 * - src/@types/react-native.d.ts   - React Native 类型扩展
 *
 * 使用方式：
 * 在 tsconfig.json 中配置 typeRoots 指向本目录
 *
 * 注意事项：
 * - 所有声明文件都需要在此入口文件中导入/导出
 * - 第三方库类型应放在 node_modules/@types 中
 */

export * from './images.d';
export * from './react-native.d';
export * from './route.d';
export * from './custom.d';
