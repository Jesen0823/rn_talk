import React from 'react';
import {StatusBar} from 'react-native';
import AppNavigator from './src/router';

const App = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <AppNavigator />
    </>
  );
};

export default App;