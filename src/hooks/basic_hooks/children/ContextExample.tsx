import React, {useState, useContext, createContext} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const ThemeContext = createContext({
  theme: 'light' as 'light' | 'dark',
  toggleTheme: () => {},
});

const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemeDisplay = () => {
  const {theme, toggleTheme} = useContext(ThemeContext);

  return (
    <View
      style={[
        styles.themeBox,
        {backgroundColor: theme === 'dark' ? '#333' : '#fff'},
      ]}>
      <Text
        style={[styles.themeText, {color: theme === 'dark' ? '#fff' : '#333'}]}>
        当前主题: {theme}
      </Text>
      <Button title="切换主题" onPress={toggleTheme} />
    </View>
  );
};

const ContextExample = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>useContext 跨组件通信</Text>
      <ThemeProvider>
        <ThemeDisplay />
        <ThemeDisplay />
      </ThemeProvider>
      <Text style={styles.note}>
        注意：Context 变化时，所有消费该 Context 的组件都会更新
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  themeBox: {
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
  },
  themeText: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default ContextExample;