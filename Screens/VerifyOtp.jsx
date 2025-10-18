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
import React, { useState, useRef, useEffect } from 'react';
import DecorativeBlob from '../components/DecorativeBlob';
import { VerifyOtp as VerifyOtpAPI, ResendOtp as ResendOtpAPI, VerifyForgotPasswordOtp, ForgotPassword } from '../services/apiClient';

const { height, width } = Dimensions.get('window');

const VerifyOtp = ({ navigation, route }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const inputRefs = useRef([]);
  
  // Get email and context from route params
  const email = route?.params?.email || '';
  const context = route?.params?.context || 'registration'; // 'registration' or 'forgot-password'

  // Timer for resend OTP
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 4 digits are entered
    if (value && index === 3) {
      const otpString = newOtp.join('');
      if (otpString.length === 4) {
        // Small delay to ensure the last digit is visible
        setTimeout(() => {
          handleSubmitWithOtp(otpString);
        }, 100);
      }
    }
  };

    const handleOtpKeyPress = (key, index) => {
        // Handle backspace
        if (key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

  const handleSubmitWithOtp = async (otpString) => {
    if (!email) {
      Alert.alert('Error', 'Email not found. Please try again.');
      return;
    }

    setIsLoading(true);
    
    try {
      let response;
      
      // Use different API based on context
      if (context === 'forgot-password') {
        response = await VerifyForgotPasswordOtp(otpString, email);
      } else {
        response = await VerifyOtpAPI(otpString, email);
      }
      
      // OTP verification successful
      if (context === 'forgot-password') {
        Alert.alert(
          'Success',
          'OTP verified successfully! You can now reset your password.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Resetpassword', { 
                email: email,
                otp: otpString 
              })
            }
          ]
        );
      } else {
        Alert.alert(
          'Success',
          'OTP verified successfully! You can now login.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Login')
            }
          ]
        );
      }
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Invalid OTP. Please try again.';
      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    const otpString = otp.join('');
    
    if (otpString.length !== 4) {
      Alert.alert('Error', 'Please enter all 4 digits of the OTP');
      return;
    }

    await handleSubmitWithOtp(otpString);
  };

  const handleResendOtp = async () => {
    if (!email) {
      Alert.alert('Error', 'Email not found. Please try again.');
      return;
    }

    setIsResending(true);
    
    try {
      if (context === 'forgot-password') {
        // For forgot password, use the ForgotPassword API to resend OTP
        await ForgotPassword(email);
        Alert.alert('Success', 'Password reset OTP has been resent to your email.');
      } else {
        // For registration, use the ResendOtp API
        await ResendOtpAPI(email);
        Alert.alert('Success', 'OTP has been resent to your email/phone.');
      }
      setResendTimer(60); // 60 seconds cooldown
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to resend OTP. Please try again.';
      Alert.alert('Error', errorMessage);
    } finally {
      setIsResending(false);
    }
  };

    return (
        <View className="flex-1 bg-white">
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Header Section with Logo */}
            <View className="items-center pt-16 pb-6">
                <Image
                    source={require('../assets/logo.png')}
                    className="w-40 h-40 mb-4"
                    resizeMode="contain"
                />
            </View>

            {/* Title */}
            <View className="px-10 mb-12">
                <Text className="text-4xl font-montserrat-bold text-black">
                    Otp{'\n'}Verification 
                </Text>
            </View>

      {/* OTP Input Fields */}
      <View className="px-6 mb-8">
        <View className="flex-row justify-center">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              value={digit}
              onChangeText={value => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) => handleOtpKeyPress(nativeEvent.key, index)}
              className="bg-pink-400 rounded-xl w-16 h-16 text-center text-2xl font-bold text-black mx-2"
              keyboardType="numeric"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>
      </View>

      {/* Submit Button */}
      <View className="px-6 mb-6">
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isLoading}
          className={`py-4 rounded-xl ${isLoading ? 'bg-pink-300' : 'bg-pink-500'}`}
        >
          {isLoading ? (
            <View className="flex-row items-center justify-center">
              <ActivityIndicator color="white" size="small" style={{ marginRight: 8 }} />
              <Text className="text-white text-lg font-bold">Verifying...</Text>
            </View>
          ) : (
            <Text className="text-white text-lg font-bold text-center">
              Submit
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Resend OTP Button */}
      <View className="px-6 mb-8">
        <TouchableOpacity
          onPress={handleResendOtp}
          disabled={isResending || resendTimer > 0}
          className={`py-3 rounded-xl border-2 ${resendTimer > 0 || isResending ? 'border-gray-300' : 'border-pink-500'}`}
        >
          {isResending ? (
            <View className="flex-row items-center justify-center">
              <ActivityIndicator color="#EC4899" size="small" style={{ marginRight: 8 }} />
              <Text className="text-pink-500 text-lg font-bold">Resending...</Text>
            </View>
          ) : resendTimer > 0 ? (
            <Text className="text-gray-500 text-lg font-bold text-center">
              Resend OTP in {resendTimer}s
            </Text>
          ) : (
            <Text className="text-pink-500 text-lg font-bold text-center">
              Resend OTP
            </Text>
          )}
        </TouchableOpacity>
      </View>

            {/* Decorative Wave Background */}
            <DecorativeBlob />
        </View>
    );
};

export default VerifyOtp;