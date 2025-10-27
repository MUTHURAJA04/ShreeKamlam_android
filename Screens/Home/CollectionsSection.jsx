import React from "react";
import { View, Text, Image, TouchableOpacity, Platform } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const CollectionsSection = () => {
  return (
    <LinearGradient
      colors={["#2c003e", "#3d0072", "#1a0026"]}
      className="relative px-6 pt-14 pb-24"
    >
      {/* Glowing Orbs Background */}
      <View className="absolute inset-0">
        <View className="absolute top-10 left-5 w-32 h-32 bg-pink-400/20 rounded-full blur-3xl" />
        <View className="absolute bottom-10 right-5 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl" />
      </View>

      {/* Header Section */}
      <View className="items-center mb-12">
        <Text
          className="text-pink-200 uppercase text-xs tracking-[0.4em] mb-2"
          style={{
            fontFamily: Platform.OS === "android" ? "sans-serif-medium" : "Arial",
          }}
        >
          Crafted With Elegance
        </Text>
        <Text
          className="text-4xl font-extrabold text-white text-center leading-snug"
          style={{
            fontFamily: Platform.OS === "android" ? "serif" : "Georgia",
          }}
        >
          Smriti & Pavitra Collections
        </Text>
        <View className="w-16 h-1 bg-pink-400 mt-3 rounded-full" />
      </View>

      {/* Smriti Card */}
      <View className="mb-14">
        <View className="bg-white/10 border border-pink-300/30 rounded-3xl overflow-hidden shadow-lg">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1606813907299-1ef9a03d9d5a?auto=format&fit=crop&w=900&q=80",
            }}
            className="w-full h-56"
            resizeMode="cover"
          />

          <View className="p-6">
            <Text
              className="text-2xl text-pink-200 font-bold mb-2"
              style={{
                fontFamily: Platform.OS === "android" ? "serif" : "Georgia",
              }}
            >
              Smriti — Gifting Memories
            </Text>
            <Text
              className="text-white/90 text-base leading-6 mb-5"
              style={{
                fontFamily: Platform.OS === "android" ? "sans-serif" : "Helvetica",
              }}
            >
              Discover a symphony of handcrafted gifts that speak emotion.
              Celebrate moments that stay forever — pure, personal, and precious.
            </Text>
            <TouchableOpacity className="bg-pink-500 rounded-full px-6 py-3 self-start flex-row items-center">
              <Text
                className="text-white font-semibold text-base mr-2"
                style={{
                  fontFamily:
                    Platform.OS === "android" ? "sans-serif-medium" : "Arial",
                }}
              >
                Explore Smriti
              </Text>
              <Text className="text-white text-lg font-bold">→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Pavitra Card */}
      <View>
        <View className="bg-white/10 border border-purple-300/30 rounded-3xl overflow-hidden shadow-lg">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1587049352851-8d4a3d5f5b7a?auto=format&fit=crop&w=900&q=80",
            }}
            className="w-full h-56"
            resizeMode="cover"
          />

          <View className="p-6">
            <Text
              className="text-2xl text-purple-200 font-bold mb-2"
              style={{
                fontFamily: Platform.OS === "android" ? "serif" : "Georgia",
              }}
            >
              Pavitra — Timeless Devotion
            </Text>
            <Text
              className="text-white/90 text-base leading-6 mb-5"
              style={{
                fontFamily: Platform.OS === "android" ? "sans-serif" : "Helvetica",
              }}
            >
              Pavitra brings spiritual elegance to your home — where devotion
              meets design. Inspired by the purity of culture and divine
              aesthetics.
            </Text>
            <TouchableOpacity className="bg-purple-600 rounded-full px-6 py-3 self-start flex-row items-center">
              <Text
                className="text-white font-semibold text-base mr-2"
                style={{
                  fontFamily:
                    Platform.OS === "android" ? "sans-serif-medium" : "Arial",
                }}
              >
                Explore Pavitra
              </Text>
              <Text className="text-white text-lg font-bold">→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

export default CollectionsSection;
