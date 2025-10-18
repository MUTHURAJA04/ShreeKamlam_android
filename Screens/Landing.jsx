import { View, Image, StatusBar, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Landing = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const userToken = await AsyncStorage.getItem('userToken')
      const userData = await AsyncStorage.getItem('userData')
      
      console.log('🔍 Checking auth status:', { 
        hasToken: !!userToken, 
        hasUserData: !!userData 
      })

      if (userToken && userData) {
        // User is authenticated, go to Home
        console.log('✅ User authenticated, navigating to Home')
        navigation.navigate('Home')
      } else {
        // User not authenticated, go to Getstarted after delay
        console.log('❌ User not authenticated, navigating to Getstarted')
        const timer = setTimeout(() => {
          navigation.navigate('Getstarted')
        }, 2000) // 2 seconds delay to show loading

        return () => clearTimeout(timer)
      }
    } catch (error) {
      console.error('❌ Error checking auth status:', error)
      // On error, go to Getstarted
      const timer = setTimeout(() => {
        navigation.navigate('Getstarted')
      }, 2000)

      return () => clearTimeout(timer)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Logo Section */}
      <View className="flex-1 justify-center items-center">
        <Image 
          source={require("../assets/logo.png")} 
          className="w-64 h-64"
          resizeMode="contain"
        />
        
        {/* Loading Indicator below logo */}
        {isLoading && (
          <View className="mt-8">
            <ActivityIndicator size="large" color="#ec4899" />
          </View>
        )}
      </View>
    </View>
  )
}

export default Landing