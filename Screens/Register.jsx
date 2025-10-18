import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react-native';
import DecorativeBlob from '../components/DecorativeBlob';
import { Register as RegisterAPI } from '../services/apiClient';

const { height, width } = Dimensions.get('window');

const Register = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Form validation functions
  const validateFullName = (name) => {
    if (!name.trim()) {
      Alert.alert('Error', 'Full name is required.');
      return false;
    }
    // Check for numbers in name
    if (/\d/.test(name)) {
      Alert.alert('Error', 'Please enter a valid name.');
      return false;
    }
    // Check for special characters (except spaces, hyphens, apostrophes)
    if (!/^[a-zA-Z\s\-']+$/.test(name)) {
      Alert.alert('Error', 'Please enter a valid name.');
      return false;
    }
    return true;
  };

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
    // Check for valid email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) {
      Alert.alert('Error', 'Phone number is required.');
      return false;
    }
    // Remove any non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number.');
      return false;
    }
    // Check if phone contains only digits (after cleaning)
    if (!/^\d+$/.test(cleanPhone)) {
      Alert.alert('Error', 'Please enter a valid phone number.');
      return false;
    }
    return true;
  };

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

  const validateTermsAgreement = () => {
    if (!agreeToTerms) {
      Alert.alert('Error', 'Please agree to the Terms and Conditions.');
      return false;
    }
    return true;
  };

  // Main form validation
  const validateForm = () => {
    if (!validateFullName(fullName)) return false;
    if (!validateEmail(email)) return false;
    if (!validatePhone(mobile)) return false;
    if (!validatePassword(password)) return false;
    if (!validateConfirmPassword(password, confirmPassword)) return false;
    if (!validateTermsAgreement()) return false;
    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await RegisterAPI(fullName, email, mobile, password);
      
      // Registration successful
      Alert.alert(
        'Success', 
        'Registration successful! Please check your email/phone for OTP verification.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigate to OTP verification screen with email
              navigation.navigate('VerifyOtp', { email });
            }
          }
        ]
      );
      
    } catch (error) {
      // Handle API errors
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.';
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    // Handle Google register logic here
  };

  const handleLogin = () => {
    // Navigate to login screen
    navigation.navigate('Login');
  };

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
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
          <Text className="text-4xl font-bold text-black">
            Create an account
          </Text>
        </View>

        {/* Input Fields */}
        <View className="px-6 mb-6">
        {/* Full Name Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <User size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#9CA3AF"
            value={fullName}
            onChangeText={setFullName}
            className="flex-1 text-xl"
            autoCapitalize="words"
          />
        </View>

        {/* Email Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <Mail size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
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

        {/* Mobile Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <Phone size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#9CA3AF"
            value={mobile}
            onChangeText={(text) => {
              // Allow only digits and limit to 10 characters
              const cleaned = text.replace(/[^\d]/g, '').slice(0, 10);
              setMobile(cleaned);
            }}
            className="flex-1 text-xl"
            keyboardType="phone-pad"
            maxLength={10}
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

        {/* Confirm Password Field */}
        <View className="bg-gray-100 rounded-xl px-4 py-4 mb-4 flex-row items-center">
          <Lock size={20} color="#9CA3AF" style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#9CA3AF"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            className="flex-1 text-xl"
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

      {/* Terms and Conditions */}
      <View className="px-6 mb-8">
        <TouchableOpacity 
          className="flex-row items-center justify-center"
          onPress={() => setAgreeToTerms(!agreeToTerms)}
        >
          <View className={`w-5 h-5 border-2 rounded mr-3 ${agreeToTerms ? 'bg-pink-500 border-pink-500' : 'border-gray-400'}`}>
            {agreeToTerms && (
              <Text className="text-white text-xs text-center leading-4">✓</Text>
            )}
          </View>
          <Text className="text-gray-600 text-sm text-center flex-1">
            I agree to the{' '}
            <Text className="text-pink-500 font-medium">Terms and Conditions</Text>
          </Text>
        </TouchableOpacity>
      </View>

      {/* Create Account Button */}
      <View className="px-6 mb-8">
        <TouchableOpacity
          onPress={handleRegister}
          disabled={isLoading}
          className={`py-4 rounded-xl ${isLoading ? 'bg-pink-300' : 'bg-pink-600'}`}
        >
          {isLoading ? (
            <View className="flex-row items-center justify-center">
              <ActivityIndicator color="white" size="small" style={{ marginRight: 8 }} />
              <Text className="text-white text-lg font-bold">Creating Account...</Text>
            </View>
          ) : (
            <Text className="text-white text-lg font-bold text-center">
            Register
            </Text>
          )}
        </TouchableOpacity>
      </View>


      {/* Login Link */}
       <View className="flex-row justify-center pb-8">
        <Text className="text-black text-base"> Already have an account?{' '}</Text>
        <TouchableOpacity onPress={handleLogin}>
          <Text className="text-pink-500 underline font-medium">Login</Text>
        </TouchableOpacity>
      </View>


        {/* Decorative Wave Background */}
        <DecorativeBlob />
        <DecorativeBlob />
        
        {/* Add some bottom padding for better scrolling */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Register;