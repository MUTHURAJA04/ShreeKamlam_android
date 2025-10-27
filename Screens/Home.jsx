import React from 'react';
import { ScrollView, View } from 'react-native';

// Import components from Home folder
import HeroCarousel from './Home/HeroCarousel';
import CategoryGrid from './Home/CategoryGrid';
import EditorsPick from './Home/EditorsPick';
import HastakalaSection from './Home/HastakalaSection';
import CollectionsSection from './Home/CollectionsSection';
import ShuddhaSection from './Home/ShuddhaSection';

const Home = ({ navigation }) => {
  return (
    <View className="flex-1 bg-cream-50">
      {/* Scrollable Content */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Hero Carousel */}
        <HeroCarousel />

        {/* Hastakala Section */}
        <HastakalaSection />

        {/* Category Grid */}
        <CategoryGrid />

        {/* Collections Section (Smriti & Pavitra) */}
        <CollectionsSection />
        
        {/* Editor's Pick Section */}
        <EditorsPick />

        {/* Shuddha Section */}
        <ShuddhaSection />

        {/* Bottom spacing */}
        <View className="h-10" />
      </ScrollView>
    </View>
  );
};

export default Home;
