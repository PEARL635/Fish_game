import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import Svg, { Ellipse, Polygon, Circle, Path } from 'react-native-svg';

const FISH_COLOR = '#FF8C00';

export const Fish = ({ x, y, isEating }) => {
  const bobAnim = useRef(new Animated.Value(0)).current;
  const flashAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bobAnim, { toValue: -6, duration: 800, useNativeDriver: true }),
        Animated.timing(bobAnim, { toValue: 6, duration: 800, useNativeDriver: true }),
        Animated.timing(bobAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, [bobAnim]);

  useEffect(() => {
    if (isEating) {
      flashAnim.setValue(1);
      Animated.timing(flashAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isEating, flashAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          left: x - 60,
          top: y - 40,
          transform: [{ translateY: bobAnim }],
        },
      ]}
    >
      {/* Base Fish */}
      <Svg height="80" width="120" viewBox="0 0 120 80">
        {/* Tail */}
        <Polygon points="10,40 35,20 35,60" fill={FISH_COLOR} />
        {/* Top Fin */}
        <Path d="M 60 15 Q 70 0 80 15 Z" fill="#E65100" />
        {/* Bottom Fin */}
        <Path d="M 60 65 Q 70 80 80 65 Z" fill="#E65100" />
        {/* Body */}
        <Ellipse cx="70" cy="40" rx="40" ry="25" fill={FISH_COLOR} />
        {/* Eye */}
        <Circle cx="90" cy="30" r="6" fill="#FFF" />
        <Circle cx="92" cy="30" r="3" fill="#000" />
        {/* Smile */}
        <Path d="M 95 45 Q 100 50 105 45" fill="none" stroke="#E65100" strokeWidth="2" strokeLinecap="round" />
      </Svg>

      {/* Eating Flash Overlay */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: flashAnim }]}>
        <Svg height="80" width="120" viewBox="0 0 120 80">
          <Polygon points="10,40 35,20 35,60" fill="#FFFFFF" />
          <Path d="M 60 15 Q 70 0 80 15 Z" fill="#FFFFFF" />
          <Path d="M 60 65 Q 70 80 80 65 Z" fill="#FFFFFF" />
          <Ellipse cx="70" cy="40" rx="40" ry="25" fill="#FFFFFF" />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: 120,
    height: 80,
  },
});
