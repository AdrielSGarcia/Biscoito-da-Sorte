import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import BiscoitoDaSorte from './src/components/BiscoitoDaSorte';
import { styles } from './src/styles/biscoitoStyles';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <BiscoitoDaSorte />
    </SafeAreaView>
  );
}