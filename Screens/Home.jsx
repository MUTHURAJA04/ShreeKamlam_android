import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Home = ({ navigation }) => {
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      console.log("✅ User logged out, storage cleared");

      // Redirect to Login (if using navigation)
      navigation.replace("Login"); 
    } catch (error) {
      console.error("❌ Error clearing storage:", error);
    }
  };

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-lg">Home</Text>
      
      <TouchableOpacity 
        onPress={handleLogout} 
        className="mt-4 bg-red-500 px-4 py-2 rounded"
      >
        <Text className="text-white">Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
