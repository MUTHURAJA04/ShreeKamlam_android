import Svg, { Path } from 'react-native-svg';
import { Dimensions, View, Animated } from 'react-native';
import { useEffect, useRef, useState } from 'react';

const { width, height } = Dimensions.get('window');

const DecorativeBlob = () => {
  const translateX = useRef(new Animated.Value(width * 0.5)).current;
  const translateY = useRef(new Animated.Value(height * 0.5)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  
  const [currentShape, setCurrentShape] = useState(0);

  // Different organic blob shapes
  const shapes = [
    "M47.1,-65.4C54.2,-50.2,48.4,-28.9,52.3,-8.9C56.2,11.1,69.8,29.6,65.7,38.9C61.5,48.2,39.5,48.2,23.3,46.6C7,45,-3.5,41.7,-16.5,39.5C-29.5,37.3,-44.9,36.1,-57.7,27C-70.5,17.9,-80.7,1,-78.2,-13.9C-75.7,-28.8,-60.6,-41.5,-45.5,-55.2C-30.3,-69,-15.2,-83.7,2.4,-86.6C20,-89.5,40,-80.5,47.1,-65.4Z",
    "M35.2,-48.7C46.8,-40.1,58.4,-25.3,61.2,-8.9C64,7.5,58,26.5,46.4,35.1C34.8,43.7,17.6,41.9,2.4,39.5C-12.8,37.1,-25.6,34.1,-35.2,25.5C-44.8,16.9,-51.2,2.7,-48.4,-11.7C-45.6,-26.1,-33.6,-38.5,-23,-47.1C-12.4,-55.7,-3.2,-60.5,15.6,-57.3C34.4,-54.1,73.6,-42.9,35.2,-48.7Z",
    "M42.3,-58.9C56.4,-49.2,70.5,-32.1,73.8,-12.5C77.1,7.1,69.6,29.3,55.5,39C41.4,48.7,20.7,45.9,1.2,44.7C-18.3,43.5,-35.4,44.9,-49.5,35.2C-63.6,25.5,-74.7,4.7,-72.4,-16.9C-70.1,-38.5,-54.4,-62.7,-40.3,-72.4C-26.2,-82.1,-13.6,-77.4,8.7,-68.6C31,-59.8,66,-46.9,42.3,-58.9Z",
    "M38.7,-52.1C51.2,-43.8,63.7,-28.9,66.5,-11.7C69.3,5.5,62.4,24.7,49.9,34C37.4,43.3,18.3,42.7,0.8,41.9C-16.7,41.1,-31.8,40.1,-44.3,30.8C-56.8,21.5,-66.7,3.9,-64.9,-14.3C-63.1,-32.5,-49.7,-52.3,-37.2,-61.6C-24.7,-70.9,-13.1,-69.6,9.3,-60.3C31.7,-51,66.7,-33.7,38.7,-52.1Z",
    "M45.6,-62.3C60.8,-51.4,76,-33.1,79.5,-12.9C83,7.3,74.8,29.1,59.6,40C44.4,50.9,22.2,50.9,2.1,49.8C-18,48.7,-36.1,46.5,-51.3,35.6C-66.5,24.7,-78.8,5.1,-76.3,-15.1C-73.8,-35.3,-56.4,-57.1,-41.2,-68C-26,-78.9,-13,-78.9,8.1,-68.8C29.2,-58.7,62.4,-39.6,45.6,-62.3Z"
  ];

  useEffect(() => {
    const animateBlob = () => {
      // Random movement anywhere on screen
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: Math.random() * width * 0.8 - width * 0.4, // Random X position
          duration: 4000 + Math.random() * 3000, // Random duration between 4-7 seconds
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: Math.random() * height * 0.8 - height * 0.4, // Random Y position
          duration: 4000 + Math.random() * 3000, // Random duration between 4-7 seconds
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.6 + Math.random() * 0.8, // Random scale between 0.6 and 1.4
          duration: 3000 + Math.random() * 2000, // Random duration between 3-5 seconds
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: Math.random() * 360, // Random rotation 0-360 degrees
          duration: 5000 + Math.random() * 3000, // Random duration between 5-8 seconds
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Change shape randomly
        setCurrentShape(Math.floor(Math.random() * shapes.length));
        // Loop the animation
        animateBlob();
      });
    };

    animateBlob();
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        pointerEvents: 'none', // This makes it purely decorative - no touch interactions
        zIndex: 1, // Make it visible but still behind interactive elements
        transform: [
          { translateX },
          { translateY },
          { scale },
          { rotate: rotate.interpolate({
            inputRange: [0, 360],
            outputRange: ['0deg', '360deg']
          })},
        ],
      }}
    >
      <Svg
        width={width * 0.8}
        height={width * 0.8}
        viewBox="0 0 200 200"
      >
        <Path
          fill="#FF0066"
          opacity={0.4}
          d={shapes[currentShape]}
          transform="translate(100 100) scale(1.2)"
        />
      </Svg>
    </Animated.View>
  );
};

export default DecorativeBlob;
