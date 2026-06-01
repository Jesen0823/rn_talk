const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
// 引入node内置的path模块，自动处理路径分隔符
const path = require('path');

const config = getDefaultConfig(__dirname);
// 核心修正：用path.join拼接路径，避免硬编码转义错误
config.cacheDir = path.join(
  'F:', // 磁盘根目录
  'custom_cache',
  'rn_metro_cache',
  'rn_talk', // 项目专属缓存目录
);

// 可选：开启Metro日志，便于排查缓存问题
config.logger = {
  debug: msg => console.log('[Metro Debug]', msg),
  info: msg => console.log('[Metro Info]', msg),
  warn: msg => console.warn('[Metro Warn]', msg),
  error: msg => console.error('[Metro Error]', msg),
};

module.exports = config;
