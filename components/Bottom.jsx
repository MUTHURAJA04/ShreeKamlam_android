import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Home, Search, Grid3x3, ShoppingCart, User } from 'lucide-react-native'

const Bottom = ({ navigation, activeTab = 'Home' }) => {
  const navigateToScreen = (screenName) => {
    if (navigation) {
      navigation.navigate(screenName)
    }
  }

  const getIconProps = (tabName) => {
    const isActive = activeTab === tabName
    return {
      size: 24,
      color: isActive ? '#FF4081' : 'white',
      fill: isActive ? '#FF4081' : 'none'
    }
  }

  const getTextColor = (tabName) => {
    return activeTab === tabName ? '#FF4081' : 'white'
  }

  return (
    <View style={{ backgroundColor: '#F8A5C2' }} className="flex-row py-4 px-6 items-end justify-between relative rounded-t-3xl">
      {/* Home */}
      <TouchableOpacity
        className="items-center"
        onPress={() => navigateToScreen('Home')}
      >
        <Home {...getIconProps('Home')} />
        <Text style={{ color: getTextColor('Home') }} className="text-xs mt-1 font-medium">Home</Text>
      </TouchableOpacity>

      {/* Search */}
      <TouchableOpacity
        className="items-center"
        onPress={() => navigateToScreen('Search')}
      >
        <Search {...getIconProps('Search')} />
        <Text style={{ color: getTextColor('Search') }} className="text-xs mt-1 font-medium">Search</Text>
      </TouchableOpacity>

      {/* Center Button - Categories */}
      <TouchableOpacity
        className="items-center -mt-6"
        onPress={() => navigateToScreen('Categories')}
        style={{ marginBottom: 8 }}
      >
        <View style={{
          backgroundColor: activeTab === 'Categories' ? '#E91E63' : '#FF4081',
          width: 64,
          height: 64,
          borderRadius: 32,
          borderWidth: 4,
          borderColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8
        }}>
          <Grid3x3 
            size={28} 
            color="white" 
            fill={activeTab === 'Categories' ? 'white' : 'none'} 
          />
        </View>
      </TouchableOpacity>

      {/* Cart */}
      <TouchableOpacity
        className="items-center"
        onPress={() => navigateToScreen('Cart')}
      >
        <ShoppingCart {...getIconProps('Cart')} />
        <Text style={{ color: getTextColor('Cart') }} className="text-xs mt-1 font-medium">Cart</Text>
      </TouchableOpacity>

      {/* Account */}
      <TouchableOpacity
        className="items-center"
        onPress={() => navigateToScreen('Profile')}
      >
        <User {...getIconProps('Profile')} />
        <Text style={{ color: getTextColor('Profile') }} className="text-xs mt-1 font-medium">Account</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Bottom
