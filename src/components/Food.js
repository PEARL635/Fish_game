import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

export const Food = ({ type, x, y, size = 48, isEaten = false }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isEaten) {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 2,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isEaten, scaleAnim, opacityAnim]);

  const renderShape = () => {
    return (
      <Polygon
        points="24,2 31,16 46,18 35,29 38,44 24,36 10,44 13,29 2,18 17,16"
        fill="#FFD54F"
      />
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 48 48">
        {renderShape()}
      </Svg>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
