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
import { Mail } from 'lucide-react-native';
import DecorativeBlob from '../components/DecorativeBlob';
import { ForgotPassword } from '../services/apiClient';

const { height, width } = Dimensions.get('window');

const Forgetpassword = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form validation functions
  const validateEmail = (email) => {
    if (!email.trim()) {
      Alert.alert('Error', 'Email address is required.');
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

  const handleSendReset = async () => {
    if (!validateEmail(email)) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await ForgotPassword(email);
      
      Alert.alert(
        'Success', 
        'Password reset OTP has been sent to your email.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('VerifyOtp', { 
              email: email,
              context: 'forgot-password'
            })
          }
        ]
      );
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to send reset email. Please try again.';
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
          <Text className="text-3xl font-montserrat-bold ">
            Forgot password?
          </Text>
        </View>

        {/* Email Input Field */}
        <View className="mb-6">
          <View className="bg-gray-100 rounded-xl px-4 py-4 flex-row items-center">
            <Mail size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
            <TextInput
              placeholder="Enter your email address"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              className="flex-1 text-lg"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>
        </View>

        {/* Instructional Message */}
        <View className="mb-8">
          <Text className="text-gray-600 text-sm leading-5">
            <Text className="text-red-500">*</Text> We will send you a message to set or reset your new password.
          </Text>
        </View>

        {/* Send Button */}
        <View className="mb-8">
          <TouchableOpacity
            onPress={handleSendReset}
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
                <Text className="text-white text-lg font-bold">Sending...</Text>
              </View>
            ) : (
              <Text className="text-white text-lg font-bold text-center">
                Send
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Back to Login Link */}
        <View className="items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-pink-500 font-medium text-base">
              Back to Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Decorative Wave Background */}
      <DecorativeBlob />
    </View>
  );
};

export default Forgetpassword;