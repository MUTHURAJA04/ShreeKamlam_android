import React from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2; // Accounting for padding

const CategoryGrid = () => {
  const categories = [
    {
      id: 1,
      name: 'Sarees',
      image: 'https://images.unsplash.com/photo-1572825615246-d57ed6d5f31a?auto=format&fit=crop&w=400&q=80',
      color: '#8B1538',
    },
    {
      id: 2,
      name: 'Lehengas',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      color: '#8B1538',
    },
    {
      id: 3,
      name: 'Gowns',
      image: 'https://images.unsplash.com/photo-1595776613215-fe04b78deafd?auto=format&fit=crop&w=400&q=80',
      color: '#8B1538',
    },
    {
      id: 4,
      name: 'Kurtis & Suits',
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=400&q=80',
      color: '#8B1538',
    },
  ];

  const CategoryCard = ({ category }) => (
    <TouchableOpacity 
      className="rounded-2xl overflow-hidden shadow-md mb-4"
      style={{ width: cardWidth }}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: category.image }}
        className="w-full h-48"
        resizeMode="cover"
      />
      <View className="absolute bottom-0 left-0 right-0 bg-black/50 px-3 py-2">
        <Text className="text-white font-semibold text-base">
          {category.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="px-5 py-6 bg-cream-50">
      <View className="flex-row flex-wrap justify-between">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </View>

      {/* Explore All Collections Button */}
      <TouchableOpacity 
        className="bg-dark-red rounded-lg py-4 px-6 mt-2 shadow-md"
        activeOpacity={0.8}
      >
        <Text className="text-white font-semibold text-center text-base">
          Explore All Collections
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CategoryGrid;

