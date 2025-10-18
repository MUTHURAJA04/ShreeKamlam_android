import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react-native';
import DecorativeBlob from '../components/DecorativeBlob';
import { Login as LoginAPI , googleSSOLogin } from '../services/apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

const { height, width } = Dimensions.get('window');

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [googleloading, setGoogleloading] = useState(false)
  // Form validation functions
  const validateEmail = (email) => {
    if (!email.trim()) {
      Alert.alert('Error', 'Email is required.');
      return false;
    }
    // Check for @ symbol
    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return false;
    }
    // Check for spaces in email
    if (email.includes(' ')) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return false;
    }
    // Check for valid email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const validatePassword = (password) => {
    if (!password.trim()) {
      Alert.alert('Error', 'Password is required.');
      return false;
    }
    return true;
  };

  // Main form validation
  const validateForm = () => {
    if (!validateEmail(email)) return false;
    if (!validatePassword(password)) return false;
    return true;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await LoginAPI(email, password);
      
      // Store user data in AsyncStorage
      if (response.token && response.user) {
        await AsyncStorage.setItem('userToken', response.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.user));
        console.log('✅ Login data stored in AsyncStorage');
      }
      
      // Login successful
      Alert.alert(
        'Success', 
        'Login successful!',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Home')
          }
        ]
      );
      
    } catch (error) {
      // Handle API errors
      const errorMessage = error.response?.data?.message || error.message || 'Login failed. Please try again.';
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  /** ✅ Handle Google Login */
  const handleGoogleLogin = async () => {
    try {
      setGoogleloading(true)
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

      const idToken = userInfo.data.idToken;
      const result = await googleSSOLogin(idToken);

      if (result?.token) {
        Alert.alert('Welcome!', `Logged in as ${result.user.name}`);
        navigation.navigate('Home');
      } else {
        console.warn('⚠️ Google login failed:', result?.message);
        Alert.alert('Login Failed', result?.message || 'Unknown error');
      }
    } catch (error) {
      console.error('❌ Google Sign-In Error:', error);

      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('Login cancelled');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Login already in progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Google Play Services not available');
      } else {
        Alert.alert('Something went wrong', error.message || 'Unknown error');
      }
    } finally {
      setGoogleloading(false)
    }
  };

  const handleSignUp = () => {
    console.log('Sign up pressed');
    navigation.navigate('Register');
    
  };


  return (
    <View className="flex-1 bg-white">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#F8A5C2"
        translucent={false}
      />

      {/* Header Section */}
      <View className="items-center pt-16 pb-6">
        {/* Logo */}
        <Image
          source={require('../assets/logo.png')}
          className="w-40 h-40 mb-4"
          resizeMode="contain"
        />
      </View>

      {/* Welcome Message */}
      <View className="px-10 mb-8">
        <Text className="text-4xl font-montserrat-bold ">
          Welcome{'\n'}Back!
        </Text>
      </View>

      {/* Input Fields */}
      <View className="px-6 mb-6">
        {/* Username/Email Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <User size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            className="flex-1 text-xl"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <Lock size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            className="flex-1 text-xl"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <EyeOff size={20} color="#9CA3AF" />
            ) : (
              <Eye size={20} color="#9CA3AF" />
            )}
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity
          className="self-end mb-6"
          onPress={()=>navigation.navigate('Forgetpassword')}
        >
          <Text className="text-pink-500 font-medium">Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <View className="px-6 mb-8">
        <TouchableOpacity
          onPress={handleLogin}
          disabled={isLoading}
          className={`py-4 rounded-xl ${isLoading ? 'bg-pink-300' : 'bg-pink-500'}`}
        >
          {isLoading ? (
            <View className="flex-row items-center justify-center">
              <ActivityIndicator color="white" size="small" style={{ marginRight: 8 }} />
              <Text className="text-white text-lg font-bold">Logging in...</Text>
            </View>
          ) : (
            <Text className="text-white text-lg font-bold text-center">
              Login
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* OR Divider */}
      <View className="items-center mb-6">
        <Text className="text-gray-600 text-base">- OR Continue with -</Text>
      </View>

      {/* Google Login Button */}
      <View className="px-6 mb-8">
        <TouchableOpacity
          onPress={handleGoogleLogin}
          disabled={googleloading}
          className="bg-white border border-gray-300 rounded-xl py-4 flex-row items-center justify-center shadow-sm"
          style={{
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
          }}
        >
          {googleloading ? (
            <ActivityIndicator color="#4285F4" size="small" style={{ marginRight: 12 }} />
          ) : (
            <Image
              source={require('../assets/google.png')}
              style={{ width: 20, height: 20, marginRight: 12 }}
              resizeMode="contain"
            />
          )}
          <Text className="text-gray-700 text-lg font-medium">
            {googleloading ? 'Signing in...' : 'Continue with Google'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sign Up Link */}
  <View className="flex-row justify-center pb-8">
  <Text className="text-black text-base">Create An Account </Text>
  <TouchableOpacity onPress={handleSignUp}>
    <Text className="text-pink-500 underline font-medium">Sign Up</Text>
  </TouchableOpacity>
</View>


      {/* Decorative Wave Background */}
      <DecorativeBlob />
      <DecorativeBlob />
    </View>
  );
};

export default Login;
