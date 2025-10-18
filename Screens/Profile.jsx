import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { logout } from "../services/apiClient";
import { useNavigation } from "@react-navigation/native";

const Profile = () => {
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      const response = await logout();
      Alert.alert("Success", "Logout successful!", [
        {
          text: "OK",
          onPress: () => navigation.navigate("Landing"),
        },
      ]);
    } catch (error) {
      console.error("Logout failed:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-5">
        {/* Profile Header */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-indigo-600 justify-center items-center mb-4">
            <Text className="text-white text-2xl font-bold">SK</Text>
          </View>
          <Text className="text-2xl font-bold text-gray-800 mb-1">
            Spiritual Seeker
          </Text>
          <Text className="text-base text-gray-500">
            seeker@shreekamlam.com
          </Text>
        </View>

        {/* Account Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3 px-1">
            Account
          </Text>

          {[
            "Personal Information",
            "Prayer Preferences",
            "Notifications",
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row justify-between items-center bg-white p-4 mb-1 rounded-xl shadow-sm"
            >
              <Text className="text-base text-gray-800">{item}</Text>
              <Text className="text-xl text-gray-400">›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Support Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3 px-1">
            Support
          </Text>

          {["Help & FAQ", "Contact Us"].map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row justify-between items-center bg-white p-4 mb-1 rounded-xl shadow-sm"
            >
              <Text className="text-base text-gray-800">{item}</Text>
              <Text className="text-xl text-gray-400">›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          className="bg-red-500 p-4 rounded-xl items-center mt-2 active:bg-red-600"
          onPress={handleLogout}
        >
          <Text className="text-white text-base font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Profile;
