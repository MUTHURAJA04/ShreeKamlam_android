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
import { Lock, Eye, EyeOff } from 'lucide-react-native';
import DecorativeBlob from '../components/DecorativeBlob';

const { height, width } = Dimensions.get('window');

const Resetpassword = ({ navigation, route }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Get email and OTP from route params (passed from VerifyOtp)
  const email = route?.params?.email || '';
  const otp = route?.params?.otp || '';

  // Form validation functions
  const validatePassword = (password) => {
    if (!password.trim()) {
      Alert.alert('Error', 'Password is required.');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
      return false;
    }
    return true;
  };

  const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword.trim()) {
      Alert.alert('Error', 'Please confirm your password.');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleResetPassword = async () => {
    if (!validatePassword(password)) return;
    if (!validateConfirmPassword(password, confirmPassword)) return;

    if (!email || !otp) {
      Alert.alert('Error', 'Missing verification data. Please try the forgot password process again.');
      return;
    }

    setIsLoading(true);
    
    try {
      // TODO: Implement actual password reset API call
      // const response = await resetPasswordAPI(password, email, otp);
      
      Alert.alert(
        'Success', 
        'Your password has been reset successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login')
          }
        ]
      );
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to reset password. Please try again.';
      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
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

      {/* Main Content */}
      <View className="px-6 flex-1">
        {/* Title */}
        <View className="mb-8">
          <Text className="text-4xl font-montserrat-bold text-gray-800">
            Reset Password
          </Text>
        </View>

        {/* Password Field */}
        <View className="mb-4">
          <View className="bg-gray-50 rounded-xl px-4 py-4 flex-row items-center border border-gray-200">
            <Lock size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              className="flex-1 text-lg"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeOff size={20} color="#9CA3AF" />
              ) : (
                <Eye size={20} color="#9CA3AF" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirm Password Field */}
        <View className="mb-8">
          <View className="bg-gray-50 rounded-xl px-4 py-4 flex-row items-center border border-gray-200">
            <Lock size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
            <TextInput
              placeholder="ConfirmPassword"
              placeholderTextColor="#9CA3AF"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              className="flex-1 text-lg"
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              autoComplete="password"
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? (
                <EyeOff size={20} color="#9CA3AF" />
              ) : (
                <Eye size={20} color="#9CA3AF" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Button */}
        <View className="mb-8">
          <TouchableOpacity
            onPress={handleResetPassword}
            disabled={isLoading}
            className={`py-4 rounded-xl ${isLoading ? 'bg-pink-300' : 'bg-pink-500'}`}
            style={{
              elevation: 3,
              shadowColor: '#EC4899',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.3,
              shadowRadius: 6,
            }}
          >
            {isLoading ? (
              <View className="flex-row items-center justify-center">
                <ActivityIndicator color="white" size="small" style={{ marginRight: 8 }} />
                <Text className="text-white text-lg font-bold">Resetting...</Text>
              </View>
            ) : (
              <Text className="text-white text-lg font-bold text-center">
                Login
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Back to Login Link */}
        {/* <View className="items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-pink-500 font-medium text-base">
              Back to Login
            </Text>
          </TouchableOpacity>
        </View> */}

        
      </View>

      {/* Decorative Wave Background */}
      <DecorativeBlob />
    </View>
  );
};

export default Resetpassword;