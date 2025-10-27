import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = width * 0.45;

const EditorsPick = () => {
  const products = [
    {
      id: 1,
      name: 'Crimson Bloom Anarkali',
      price: '₹12,999',
      image: 'https://images.unsplash.com/photo-1617137968427-85924c600a01?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      name: 'Midnight Sapphire Lehenga',
      price: '₹18,499',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      name: 'Golden Elegance Anarkali',
      price: '₹15,999',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      name: 'Royal Blue Lehenga',
      price: '₹9,999',
      image: 'https://images.unsplash.com/photo-1586790179083-740116a8db5d?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const ProductCard = ({ product }) => (
    <TouchableOpacity 
      className="rounded-xl overflow-hidden shadow-md mr-4"
      style={{ width: cardWidth }}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: product.image }}
        className="w-full h-56"
        resizeMode="cover"
      />
      <View className="p-3 bg-white">
        <Text className="text-gray-800 font-semibold text-sm mb-1" numberOfLines={1}>
          {product.name}
        </Text>
        <Text className="text-dark-red font-bold text-base">
          {product.price}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="py-6 bg-cream-50">
      <View className="px-5 mb-4">
        <Text 
          className="text-2xl font-bold text-dark-red"
          style={{ fontFamily: 'serif', color: '#8B1538' }}
        >
          Editor's Pick: The Festive Collection
        </Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ScrollView>
    </View>
  );
};

export default EditorsPick;

