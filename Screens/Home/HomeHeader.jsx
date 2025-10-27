import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';

const HomeHeader = ({ onMenuPress, onSearchPress }) => {
  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-cream-50 border-b border-gray-100">
      {/* Hamburger Menu */}
      <TouchableOpacity onPress={onMenuPress} className="p-2">
        <View className="w-6">
          <View className="w-6 h-0.5 bg-gray-800 mb-1.5" />
          <View className="w-6 h-0.5 bg-gray-800 mb-1.5" />
          <View className="w-6 h-0.5 bg-gray-800" />
        </View>
      </TouchableOpacity>

      {/* App Title */}
      <View className="flex-1 items-center">
        <Text 
          className="text-2xl font-bold text-dark-red tracking-wide"
          style={{ 
            fontFamily: 'serif',
            color: '#8B1538'
          }}
        >
          Shree Kamalam
        </Text>
      </View>

      {/* Search Icon */}
      <TouchableOpacity onPress={onSearchPress} className="p-2">
        <View className="w-5 h-5 border border-gray-800 rounded-full items-center justify-center">
          <View className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default HomeHeader;

