import { View, Text, Image, TouchableOpacity, StatusBar, ScrollView, Dimensions } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'

const { width: screenWidth } = Dimensions.get('window')

const Getstarted = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollViewRef = useRef(null)

  // Array of all getstarted images
  const images = [
    require("../assets/Getstarted.jpg"),
    require("../assets/getstatded (1).jpg"),
    require("../assets/getstatded (2).jpg"),
    require("../assets/getstatded (3).jpg"),
    require("../assets/getstatded (4).jpg"),
    require("../assets/getstatded (5).jpg"),
    require("../assets/getstatded (6).jpg"),
  ]

  const handleGetStarted = () => {
    navigation.navigate('Login')
  }

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length
        scrollViewRef.current?.scrollTo({
          x: nextIndex * screenWidth,
          animated: true,
        })
        return nextIndex
      })
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <View className="flex-1">
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Image Carousel Background */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        className="flex-1"
      >
        {images.map((imageSource, index) => (
          <Image
            key={index}
            source={imageSource}
            className="w-full h-full"
            style={{ width: screenWidth }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Get Started Button Overlay */}
      <View className="absolute bottom-8 left-6 right-6">
        <TouchableOpacity
          onPress={handleGetStarted}
          className="bg-pink-700 py-4 px-8 rounded-lg"
        >
          <Text className="text-white text-lg font-semibold text-center">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Getstarted