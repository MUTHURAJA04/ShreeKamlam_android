import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../Screens/Home';
import Profile from '../Screens/Profile';
import Layout from './Layout';
import Landing from '../Screens/Landing';
import Getstarted from '../Screens/Getstarted';
import Login from '../Screens/Login';
import Register from '../Screens/Register';
import VerifyOtp from '../Screens/VerifyOtp';
import Forgetpassword from '../Screens/Forgetpassword';
import Resetpassword from '../Screens/Resetpassword';




const Stack = createNativeStackNavigator();

// Higher-order component to wrap screens with Layout
const withLayout = (Component, options = {}) => {
  return (props) => (
    <Layout navigation={props.navigation} {...options}>
      <Component {...props} />
    </Layout>
  );
};

// Create placeholder screens for missing tabs
const Search = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Search Screen</Text>
  </View>
);

const Categories = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Categories Screen</Text>
  </View>
);

const Cart = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Cart Screen</Text>
  </View>
);

const LayoutNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Landing">
      <Stack.Screen name="Landing" component={Landing} />
      <Stack.Screen name="Getstarted" component={Getstarted} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="VerifyOtp" component={VerifyOtp} />
      <Stack.Screen name="Forgetpassword" component={Forgetpassword} />
      <Stack.Screen name="Resetpassword" component={Resetpassword} />
      <Stack.Screen name="Home" component={withLayout(Home)} />
      <Stack.Screen name="Search" component={withLayout(Search)} />
      <Stack.Screen name="Categories" component={withLayout(Categories)} />
      <Stack.Screen name="Cart" component={withLayout(Cart)} />
      <Stack.Screen name="Profile" component={withLayout(Profile)} />
    </Stack.Navigator>
  );
};

export default LayoutNavigator;
