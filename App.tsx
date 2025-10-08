import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import Navigation from './src/navigation';
import { View } from 'react-native';

export default function App() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1 }}>
        <Navigation />
        <StatusBar style="auto" />
      </View>
    </NavigationContainer>
  );
}