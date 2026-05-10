import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';

export const Controller = ({ setDirection, attemptEat }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View style={styles.container}>
      {/* Left Zone: Movement */}
      <View style={styles.leftZone}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPressIn={() => setDirection('UP')}
          onPressOut={() => setDirection(null)}
          style={[styles.joystickBtn, { marginBottom: 20 }]}
        >
          <Text style={styles.arrowText}>↑</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          activeOpacity={0.7}
          onPressIn={() => setDirection('DOWN')}
          onPressOut={() => setDirection(null)}
          style={styles.joystickBtn}
        >
          <Text style={styles.arrowText}>↓</Text>
        </TouchableOpacity>
      </View>

      {/* Right Zone: Eat */}
      <View style={styles.rightZone}>
        <TouchableOpacity activeOpacity={0.7} onPress={attemptEat}>
          <Animated.View style={[styles.eatBtn, { transform: [{ scale: pulseAnim }] }]}>
            <Text style={styles.eatEmoji}>🐟</Text>
            <Text style={styles.eatText}>EAT</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '40%', // Bottom portion of the screen
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 20,
    pointerEvents: 'box-none', // Let touches pass through empty areas
  },
  leftZone: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  rightZone: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  joystickBtn: {
    width: 100, // Slightly smaller than 120 so they fit vertically, or 120 if space allows
    height: 100,
    borderRadius: 60,
    backgroundColor: '#4FC3F7',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  arrowText: {
    fontSize: 50,
    color: '#FFF',
    fontWeight: 'bold',
  },
  eatBtn: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FF6F00',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    borderWidth: 4,
    borderColor: '#FFA000',
  },
  eatEmoji: {
    fontSize: 40,
  },
  eatText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
