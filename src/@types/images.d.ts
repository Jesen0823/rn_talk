/**
 * 【图片/资源模块声明】
 *
 * 声明项目中使用的图片、SVG 等资源文件的模块类型
 * 使 TypeScript 能够正确识别 .svg, .png, .jpg 等文件的导入
 */

/**
 * SVG 模块声明
 * 允许导入 .svg 文件作为模块
 */
declare module '*.svg' {
  const content: any;
  export default content;
}

/**
 * PNG 图片模块声明
 */
declare module '*.png' {
  const content: any;
  export default content;
}

/**
 * JPG 图片模块声明
 */
declare module '*.jpg' {
  const content: any;
  export default content;
}

/**
 * JPEG 图片模块声明
 */
declare module '*.jpeg' {
  const content: any;
  export default content;
}

/**
 * GIF 图片模块声明
 */
declare module '*.gif' {
  const content: any;
  export default content;
}

/**
 * BMP 图片模块声明
 */
declare module '*.bmp' {
  const content: any;
  export default content;
}

/**
 * TIFF 图片模块声明
 */
declare module '*.tiff' {
  const content: any;
  export default content;
}

/**
 * JSON 文件模块声明
 */
declare module '*.json' {
  const value: any;
  export default value;
}