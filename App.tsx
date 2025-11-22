import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootNavigator } from './src/navigation';
import { useUserStore } from './src/store';

export default function App() {
  const { setUser } = useUserStore();

  useEffect(() => {
    // Set default user for demo
    setUser({
      id: 'demo-user',
      name: 'Aziz',
      email: 'demo@kidsbrain.uz',
      age: 7,
      createdAt: new Date(),
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
