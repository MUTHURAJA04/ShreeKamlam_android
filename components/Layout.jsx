import React from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Header from './Header';
import Bottom from './Bottom';

const Layout = ({ children, showHeader = true, showBottom = true, navigation }) => {
  const route = useRoute();
  const currentRouteName = route.name;

  return (
    <View style={{ flex: 1 }}>
      {showHeader && <Header />}
      <View className="flex-1">{children}</View>
      {showBottom && <Bottom navigation={navigation} activeTab={currentRouteName} />}
    </View>
  );
};

export default Layout;
