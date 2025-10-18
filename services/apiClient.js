// services/apiClient.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://dev-api.shreekamalam.com';

// Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🐞 Debug Interceptors
apiClient.interceptors.request.use(request => {
  console.log(
    '📡 Request:',
    request.method?.toUpperCase(),
    request.url,
    request.data,
  );
  return request;
});

apiClient.interceptors.response.use(
  response => {
    console.log('✅ Response:', response.data);
    return response;
  },
  error => {
    console.error('❌ API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  },
);

/** ✅ Sign Up / Register */
export const Register = async (name, email, phone, password) => {
  console.log(' [API] signupUser called:', { name, email, phone, password });

  try {
    const response = await apiClient.post('/api/auth/register', {
      name,
      email,
      phone,
      password,
    });

    console.log(' [API] Signup Success:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      ' [API] Signup Failed:',
      error.response?.data || error.message
    );
    throw error;
  }
};

/** ✅ Verify OTP */
export const VerifyOtp = async (otp, email) => {
  console.log(' [API] verifyOtp called:', { otp, email });

  try {
    const response = await apiClient.post('/api/auth/verify-otp', {
      otp,
      email,
    });

    console.log(' [API] OTP Verification Success:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      ' [API] OTP Verification Failed:',
      error.response?.data || error.message
    );
    throw error;
  }
};

/** ✅ Resend OTP */
export const ResendOtp = async (email) => {
  console.log(' [API] resendOtp called:', { email });

  try {
    const response = await apiClient.post('/api/auth/resend-otp', {
      email,
    });

    console.log(' [API] Resend OTP Success:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      ' [API] Resend OTP Failed:',
      error.response?.data || error.message
    );
    throw error;
  }
};

/** ✅ Login */
export const Login = async (email, password) => {
  console.log(' [API] login called:', { email, password: '***' });

  try {
    const response = await apiClient.post('/api/auth/login', {
      email,
      password,
    });

    console.log(' [API] Login Success:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      ' [API] Login Failed:',
      error.response?.data || error.message
    );
    throw error;
  }
};

/** ✅ Forgot Password */
export const ForgotPassword = async (email) => {
  console.log(' [API] forgotPassword called:', { email });

  try {
    const response = await apiClient.post('/api/auth/forgot-password', {
      email,
    });

    console.log(' [API] Forgot Password Success:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Forgot Password API call failed:', {
      message: error.message,
      response: error.response?.data,
    });
    throw error;
  }
};

/** ✅ Google SSO Login */
export const googleSSOLogin = async (idToken) => {
  console.log('📡 googleSSOLogin() called with ID Token:', idToken);

  try {
    const response = await apiClient.post('/api/auth/google-signin', {
      credential: idToken,
    });

    console.log('✅ Google SSO Success Response:', response.data);

    const { token, user } = response.data;

    // ✅ Save to AsyncStorage
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userData', JSON.stringify(user));

    console.log('✅ Token and user data stored in AsyncStorage');

    const userToken = await AsyncStorage.getItem('userToken');
    const userData = await AsyncStorage.getItem('userData');

    console.log('🔑 Token:', userToken);
    console.log('👤 User Data:', userData);

    return response.data;
  } catch (error) {
    console.error('❌ Google SSO API call failed:', {
      message: error.message,
      response: error.response?.data,
    });
    throw error;
  }
};

/** ✅ Logout */
export const logout = async () => {
  console.log('🚪 Logout called');

  try {
    // Clear AsyncStorage
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
await AsyncStorage.clear();

    console.log('✅ User data cleared from AsyncStorage');
    
    return { success: true, message: 'Logged out successfully' };
  } catch (error) {
    console.error('❌ Logout failed:', error);
    throw error;
  }
};

export const VerifyForgotPasswordOtp = async (otp, email) => {
  console.log(' [API] verifyForgotPasswordOtp called:', { otp, email });
  try {
    const response = await apiClient.post('/api/auth/verifyforgotpassword-otp', {
      otp,
      email,
    });
    console.log(' [API] Verify Forgot Password OTP Success:', response.data);
  } catch (error) {
    console.error('❌ Verify Forgot Password OTP API call failed:', {
      message: error.message,
      response: error.response?.data,
    });
    throw error;
  }
};
