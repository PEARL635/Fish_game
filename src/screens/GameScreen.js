import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Text, Animated, Dimensions } from 'react-native';
import Svg, { LinearGradient, Rect, Defs, Stop, Circle } from 'react-native-svg';
import ConfettiCannon from 'react-native-confetti-cannon';

import { useGameLoop } from '../hooks/useGameLoop';
import { Fish } from '../components/Fish';
import { Food } from '../components/Food';
import { Controller } from '../components/Controller';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/*
  ARDUINO BLUETOOTH INTEGRATION (future step):
  1. Install: expo-modules-core + react-native-ble-plx
  2. Arduino sends serial commands over BLE: "UP", "DOWN", "EAT", "STOP"
  3. Subscribe to BLE characteristic -> call setDirection() / attemptEat()
  4. Joystick: ATC06 VRy -> A1 (< 400 = UP, > 600 = DOWN)
  5. Push button: D2 with INPUT_PULLUP -> sends "EAT" on press
  6. Speaker: D9 -> 100Ω resistor -> piezo (beep on EAT confirmation) */

const Background = () => {
  // Simple floating bubbles
  const bubbleY1 = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const bubbleY2 = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    const createBubbleLoop = (animValue, duration, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(animValue, {
            toValue: -50,
            duration: duration,
            delay: delay,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: SCREEN_HEIGHT,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    createBubbleLoop(bubbleY1, 6000, 0);
    createBubbleLoop(bubbleY2, 8000, 2000);
  }, []);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg height="100%" width="100%">
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#01579B" stopOpacity="1" />
            <Stop offset="1" stopColor="#0097A7" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#grad)" />
      </Svg>

      {/* Floating background bubbles */}
      <Animated.View style={[styles.bgBubble, { left: '20%', transform: [{ translateY: bubbleY1 }] }]} />
      <Animated.View style={[styles.bgBubble, { left: '50%', transform: [{ translateY: bubbleY2 }] }]} />
      <Animated.View style={[styles.bgBubble, { left: '80%', transform: [{ translateY: bubbleY1 }] }]} />
      
      {/* Seaweed */}
      <View style={[styles.seaweed, { left: 50, height: 100 }]} />
      <View style={[styles.seaweed, { left: 80, height: 150 }]} />
      <View style={[styles.seaweed, { right: 100, height: 120 }]} />
    </View>
  );
};

export const GameScreen = () => {
  const { fishX, fishY, foodItems, eatenFoods, score, isEating, setDirection, attemptEat } = useGameLoop();
  
  const showConfetti = score > 0 && score % 5 === 0;

  return (
    <View style={styles.container}>
      <Background />

      {/* Score */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>
          {Array(score).fill('⭐').join(' ')}
        </Text>
      </View>

      {/* Active Food Items */}
      {foodItems.map(food => (
        <Food key={food.id} type={food.type} x={food.x} y={food.y} size={food.size} />
      ))}

      {/* Eaten Food Items (sparkle animation) */}
      {eatenFoods.map(food => (
        <Food key={food.id} type={food.type} x={food.x} y={food.y} size={food.size} isEaten={true} />
      ))}

      {/* Fish */}
      <Fish x={fishX} y={fishY} isEating={isEating} />

      {/* Controller UI */}
      <Controller setDirection={setDirection} attemptEat={attemptEat} />

      {/* Confetti Animation */}
      {showConfetti && (
        <ConfettiCannon
          count={50}
          origin={{ x: SCREEN_WIDTH / 2, y: 0 }}
          autoStart={true}
          fadeOut={true}
          fallSpeed={3000}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scoreContainer: {
    position: 'absolute',
    top: 20,
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
  },
  scoreText: {
    fontSize: 40,
    letterSpacing: 4,
  },
  bgBubble: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    opacity: 0.2,
  },
  seaweed: {
    position: 'absolute',
    bottom: 0,
    width: 20,
    backgroundColor: '#2E7D32',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
});
