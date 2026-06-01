#!/bin/bash
set -e  # 出错时立即退出

# 安全确认
read -p "确认要清理React Native项目的中间产物吗？(y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "清理已取消"
    exit 1
fi

# 通用核心删除项
CORE_DELETE=(
  "node_modules"
  "node_modules/.cache"
  ".eslintcache"
  ".rncache"
  ".expo/cache"
  "yarn-error.log"
  "npm-debug.log"
  "pnpm-debug.log"
  "expo-error.log"
  "*.log"
)

# Android 构建产物
ANDROID_DELETE=(
  "android/build"
  "android/app/build"
  "android/.gradle"
  "android/*.iml"
  ".buckd"
)

# iOS 构建产物
IOS_DELETE=(
  "ios/build"
  "ios/DerivedData"
  "ios/Pods"
  "ios/Pods/Local Podspecs"
)

# 可选删除项
OPTIONAL_DELETE=(
  ".idea"
  ".vscode"
  ".DS_Store"
  "Thumbs.db"
  "coverage"
  "fastlane/report.xml"
)

# 删除通用核心项
echo "===== 开始删除通用核心产物 ====="
for item in "${CORE_DELETE[@]}"; do
  if [ -e "$item" ]; then
    echo "删除: $item"
    rm -rf "$item"
  else
    echo "未找到: $item (跳过)"
  fi
done

# 删除Android产物
echo -e "\n===== 开始删除Android构建产物 ====="
for item in "${ANDROID_DELETE[@]}"; do
  if [ -e "$item" ]; then
    echo "删除: $item"
    rm -rf "$item"
  else
    echo "未找到: $item (跳过)"
  fi
done

# 删除iOS产物
echo -e "\n===== 开始删除iOS构建产物 ====="
for item in "${IOS_DELETE[@]}"; do
  if [ -e "$item" ]; then
    echo "删除: $item"
    rm -rf "$item"
  else
    echo "未找到: $item (跳过)"
  fi
done

# 可选删除项
read -p "是否删除可选文件（编辑器配置/系统文件等）？(y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  echo -e "\n===== 开始删除可选文件 ====="
  for item in "${OPTIONAL_DELETE[@]}"; do
    if [ -e "$item" ]; then
      echo "删除: $item"
      rm -rf "$item"
    else
      echo "未找到: $item (跳过)"
    fi
  done
fi

echo -e "\n✅ React Native项目清理完成！"
echo "恢复项目需执行："
echo "1. npm install / yarn install / pnpm install"
echo "2. cd ios && pod install (iOS端)"
echo "3. 重新构建Android/iOS项目"