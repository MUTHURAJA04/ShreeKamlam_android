import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Platform,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

const floatingImages = [
  "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=200&q=60",
  "https://images.unsplash.com/photo-1565958011705-44e21152a9bf?auto=format&fit=crop&w=200&q=60",
  "https://images.unsplash.com/photo-1615485299474-0e1b168ce8f6?auto=format&fit=crop&w=200&q=60",
  "https://images.unsplash.com/photo-1590080875831-4a3b6b9a0b63?auto=format&fit=crop&w=200&q=60",
  "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=200&q=60",
];

const ShuddhaSection = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const floatAnims = floatingImages.map(() => ({
    x: new Animated.Value(Math.random() * width * 0.8),
    y: new Animated.Value(Math.random() * height * 0.4),
  }));

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Floating animations
    floatAnims.forEach(({ x, y }) => {
      const loopMove = () => {
        Animated.sequence([
          Animated.timing(x, {
            toValue: Math.random() * width * 0.8,
            duration: 5000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
          Animated.timing(y, {
            toValue: Math.random() * height * 0.5,
            duration: 5000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
        ]).start(() => loopMove());
      };
      loopMove();
    });
  }, []);

  return (
    <Animated.View
      className="relative overflow-hidden"
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      {/* Background Image */}
      <View className="absolute inset-0">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1606788075761-18dc1f2f7a69?auto=format&fit=crop&w=1200&q=80",
          }}
          className="w-full h-[500px]"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
      </View>

      {/* Floating Image Elements */}
      {floatAnims.map((anim, i) => (
        <Animated.View
          key={i}
          style={{
            position: "absolute",
            transform: [{ translateX: anim.x }, { translateY: anim.y }],
          }}
        >
          <Image
            source={{ uri: floatingImages[i] }}
            className="w-16 h-16 rounded-xl border-2 border-green-400/70 shadow-md"
            resizeMode="cover"
          />
        </Animated.View>
      ))}

      {/* Content */}
      <View className="relative z-10 px-6 py-17">
        <Animated.View
          className="items-center mb-8"
          style={{
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
          }}
        >
          <Text
            className="text-gray-700 text-xs font-light tracking-[0.3em] mb-2"
            style={{
              fontFamily: Platform.OS === "android" ? "Roboto" : "Arial",
            }}
          >
            PURE BY NATURE
          </Text>
          <Text
            className="text-4xl font-extrabold text-green-500 text-center leading-tight"
            style={{
              fontFamily: Platform.OS === "android" ? "serif" : "Georgia",
            }}
          >
            Shuddha — Fresh. Honest. Wholesome.
          </Text>
          <View className="w-16 h-1 bg-green-400 mt-3 rounded-full" />
        </Animated.View>

        <Animated.View
          className="px-2"
          style={{
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [40, 0],
                }),
              },
            ],
          }}
        >
          <Text
            className="text-gray-700 text-lg leading-7 mb-6 font-light text-center"
            style={{
              fontFamily: Platform.OS === "android" ? "Roboto" : "Arial",
            }}
          >
            Grown with care, harvested with purity. Shuddha brings the taste of
            nature to your table — fresh, real, and beautifully simple.
          </Text>

          {/* Key Points */}
          <View className="space-y-4 mb-10">
            {[
              "100% Organic — zero chemicals, just nature.",
              "Sourced locally from trusted farmers.",
              "Packed with care for freshness & nutrition.",
              "Supports sustainable earth-friendly farming.",
            ].map((text, index) => (
              <View key={index} className="flex-row items-start">
                <View className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3" />
                <Text
                  className="text-gray-800 text-base leading-6 flex-1"
                  style={{
                    fontFamily: Platform.OS === "android" ? "Roboto" : "Arial",
                  }}
                >
                  {text}
                </Text>
              </View>
            ))}
          </View>

          {/* Button */}
          <TouchableOpacity className="bg-green-500/90 rounded-full px-8 py-4 self-center flex-row items-center shadow-lg border border-green-300/40">
            <Text
              className="text-white font-bold text-lg mr-2 tracking-wide"
              style={{
                fontFamily:
                  Platform.OS === "android" ? "sans-serif-medium" : "Helvetica",
              }}
            >
              Explore Shuddha
            </Text>
            <Text className="text-white text-xl font-bold">→</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

export default ShuddhaSection;
