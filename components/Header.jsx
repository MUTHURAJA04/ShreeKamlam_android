import { View, Text, StatusBar, Platform } from 'react-native'
import React from 'react'

const Header = ({ title = 'Shree Kamlam' }) => {
  return (
    <>
      <StatusBar backgroundColor="#F8A5C2" barStyle="light-content" translucent={false} />
      <View className="bg-pink-300 py-4 px-5 shadow-md">
        <Text className="text-white text-lg font-bold text-center">
          {title}
        </Text>
      </View>
    </>
  )
}

export default Header
