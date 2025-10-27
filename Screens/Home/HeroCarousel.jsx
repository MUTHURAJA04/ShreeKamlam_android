import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const { width, height } = Dimensions.get('window');

const HeroCarousel = () => {
  const carouselData = [
    {
      id: 1,
      title: 'New Arrivals: The Summer Edit',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
      buttonText: 'Shop Now',
    },
    {
      id: 2,
      title: 'Festive Collection',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80',
      buttonText: 'Shop',
    },
    {
      id: 3,
      title: 'Traditional Elegance',
      image: 'https://images.unsplash.com/photo-1586790179083-740116a8db5d?auto=format&fit=crop&w=800&q=80',
      buttonText: 'Explore',
    },
  ];

  return (
    <View className="bg-black">
      <Carousel
        width={width}
        height={height * 0.4} // 40% of screen height
        data={carouselData}
        mode="normal" // no stacked spacing
        autoPlay
        autoPlayInterval={4000}
        pagingEnabled
        renderItem={({ item }) => (
          <View style={{ width, height: height * 0.4 }}>
            {/* Background Image */}
            <Image
              source={{ uri: item.image }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />

            {/* Gradient or dark overlay */}
            <View className="absolute inset-0 bg-black/25" />

            {/* Text and button overlay */}
            <View className="absolute bottom-0 left-0 right-0 p-6 pb-10">
              <Text
                className="text-2xl font-bold text-white mb-3"
                style={{
                  fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
                }}
              >
                {item.title}
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                className="bg-white/25 px-6 py-3 rounded-full border border-white/40 self-start"
              >
                <Text
                  className="text-white font-semibold text-base"
                  style={{
                    fontFamily: Platform.OS === 'android' ? 'Roboto' : 'serif',
                  }}
                >
                  {item.buttonText}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default HeroCarousel;
