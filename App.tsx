/**
 * App — root component.
 *
 * Provider order (outer → inner):
 *   GestureHandlerRootView  — required by react-native-gesture-handler v3+
 *     ThemeProvider         — Context API: light / dark theme
 *       Provider (Redux)    — global cart store
 *         RootNavigator     — navigation tree
 */
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { StyleSheet } from 'react-native';

import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/context/ThemeContext';
import { store } from './src/store/store';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <ThemeProvider>
        <Provider store={store}>
          <RootNavigator />
        </Provider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
