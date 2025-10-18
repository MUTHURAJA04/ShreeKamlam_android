import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import LayoutNavigator from './components/LayoutNavigator';
import "./global.css";
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: '832286081721-fimp86fmnjhome5vbifuguhrsg1jbk9s.apps.googleusercontent.com', 
  offlineAccess: true,
});

export default function App() {
  return (
    <NavigationContainer>
      <LayoutNavigator />
    </NavigationContainer>
  );
}