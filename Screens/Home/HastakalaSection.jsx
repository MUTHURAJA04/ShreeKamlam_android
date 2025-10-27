import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const HastakalaSection = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-white flex-1"
      contentContainerStyle={{ paddingBottom: 10 }}
    >
      {/* About Section */}
      <View className="px-6 py-10">
        <Text
          className="text-2xl font-semibold text-amber-900 mb-4"
          style={{ fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif' }}
        >
          The Essence of Hasthakala
        </Text>
        <Text
          className="text-base text-amber-800 leading-6"
          style={{ fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif' }}
        >
          At Hasthakala, every piece tells a story — woven, carved, and crafted
          by the hands of artisans who pour generations of tradition into their
          creations. Our mission is to bring soulful craftsmanship into modern
          living spaces, preserving the essence of heritage with a sustainable
          heart.
        </Text>
      </View>

      {/* Highlights Section */}
      <View className="px-6">
        {[
          {
            title: '🧵 Heritage in Every Thread',
            desc: 'Each piece carries the legacy of skilled artisans — timeless craftsmanship brought to life.',
            bg: 'from-rose-100 to-rose-200',
          },
          {
            title: '🌿 Sustainable by Nature',
            desc: 'We partner with local creators to ensure eco-friendly materials and ethical processes.',
            bg: 'from-green-100 to-green-200',
          },
          {
            title: '🎨 The Artisan’s Touch',
            desc: 'Every brushstroke and weave is an expression of cultural identity and devotion.',
            bg: 'from-pink-100 to-pink-200',
          },
        ].map((item, i) => (
          <LinearGradient
            key={i}
            colors={
              item.bg.includes('rose')
                ? ['#ffe4e6', '#fecdd3']
                : item.bg.includes('green')
                  ? ['#dcfce7', '#bbf7d0']
                  : ['#fce7f3', '#fbcfe8']
            }
            className="rounded-3xl p-6 mb-6 shadow-md"
          >
            <Text
              className="text-xl font-semibold text-amber-900 mb-2"
              style={{
                fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
              }}
            >
              {item.title}
            </Text>
            <Text
              className="text-base text-amber-800 leading-6"
              style={{
                fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
              }}
            >
              {item.desc}
            </Text>
          </LinearGradient>
        ))}
      </View>

      {/* Hero Image with Overlay */}
      <View className="relative">
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
          }}
          className="w-full h-72"
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
          className="absolute inset-0 justify-end p-6"
        >
          <Text
            className="text-4xl font-bold text-white mb-3"
            style={{
              fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
            }}
          >
            Hasthakala
          </Text>
          <Text
            className="text-lg text-white/90 italic"
            style={{
              fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
            }}
          >
            Crafted by Hands, Carved by Heritage
          </Text>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

export default HastakalaSection;
