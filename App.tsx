/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, ViewBase } from 'react-native';

import HomeScreen from './src/components/HomeScreen';
function App() {

  return (
   <View>
     <HomeScreen />
   </View>
  );
}


const styles = StyleSheet.create({});

export default App;
