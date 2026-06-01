import { createContext } from 'react';
/** 在一个典型的React应用中，数据是通过props属性逐
层传递，这种做法对于某些数据而言是极其繁琐的(如:
登陆信息，UI主题)，这些数据应用中许多组件都需要;
而Context提供了一种在组件间共享值的方式，而不必显
式地通过组件树逐层传递。
 */
export const ThemeContext = createContext<string>('dark');
