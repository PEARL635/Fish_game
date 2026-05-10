import { useState, useEffect, useRef, useCallback } from 'react';
import { Dimensions } from 'react-native';
import { checkCollision } from '../utils/collision';
import { useSound } from './useSound';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Game constants
const FISH_X = 100;
const FISH_SPEED = 5;
const FOOD_SPEED = 2.5;
const SPAWN_INTERVAL_MS = 2500;
const MIN_Y = 50;
const MAX_Y = SCREEN_HEIGHT - 200; // Leave space for controller

export const useGameLoop = () => {
  const { playSound } = useSound();
  
  // React state for UI rendering
  const [gameState, setGameState] = useState({
    fishY: SCREEN_HEIGHT / 2 - 100,
    foodItems: [],
    score: 0,
    isEating: false,
    eatenFoods: [], // Array of food ids recently eaten for sparkle animation
  });

  // Mutable state for the game loop (avoids stale closures and too many re-renders)
  const stateRef = useRef({
    fishY: SCREEN_HEIGHT / 2 - 100,
    foodItems: [],
    score: 0,
    direction: null, // 'UP', 'DOWN', or null
    lastSpawnTime: 0,
    isEating: false,
    eatenFoods: [],
    frameId: null,
  });

  const setDirection = useCallback((dir) => {
    stateRef.current.direction = dir;
  }, []);

  const spawnFood = (timestamp) => {
    if (timestamp - stateRef.current.lastSpawnTime > SPAWN_INTERVAL_MS) {
      const randomType = 'star';
      const randomY = Math.random() * (MAX_Y - MIN_Y) + MIN_Y;
      
      stateRef.current.foodItems.push({
        id: Math.random().toString(),
        type: randomType,
        x: SCREEN_WIDTH + 50,
        y: randomY,
        size: 48,
      });
      stateRef.current.lastSpawnTime = timestamp;
    }
  };

  const attemptEat = useCallback(() => {
    let ateSomething = false;
    const fishBox = { x: FISH_X, y: stateRef.current.fishY };
    
    stateRef.current.foodItems = stateRef.current.foodItems.filter(food => {
      if (checkCollision(fishBox, food)) {
        ateSomething = true;
        // Move to eatenFoods array to show sparkle
        stateRef.current.eatenFoods.push({ ...food });
        return false; // Remove from active food
      }
      return true;
    });

    if (ateSomething) {
      playSound('eat');
      stateRef.current.score += 1;
      stateRef.current.isEating = true;
      
      if (stateRef.current.score % 5 === 0) {
        playSound('yay');
      }

      // Reset isEating flash after 200ms
      setTimeout(() => {
        stateRef.current.isEating = false;
      }, 200);

      // Remove sparkle after animation (approx 500ms)
      setTimeout(() => {
        stateRef.current.eatenFoods.shift();
      }, 500);
    } else {
      playSound('splash');
    }
  }, [playSound]);

  const updateLoop = useCallback((timestamp) => {
    const s = stateRef.current;

    // 1. Move fish
    if (s.direction === 'UP') {
      s.fishY = Math.max(MIN_Y, s.fishY - FISH_SPEED);
    } else if (s.direction === 'DOWN') {
      s.fishY = Math.min(MAX_Y, s.fishY + FISH_SPEED);
    }

    // 2. Move food
    for (let i = 0; i < s.foodItems.length; i++) {
      s.foodItems[i].x -= FOOD_SPEED;
    }

    // 3. Remove off-screen food
    s.foodItems = s.foodItems.filter(f => f.x > -100);

    // 4. Spawn new food
    spawnFood(timestamp);

    // 5. Flush to React state
    setGameState({
      fishY: s.fishY,
      foodItems: [...s.foodItems],
      score: s.score,
      isEating: s.isEating,
      eatenFoods: [...s.eatenFoods],
    });

    s.frameId = requestAnimationFrame(updateLoop);
  }, []);

  useEffect(() => {
    stateRef.current.frameId = requestAnimationFrame(updateLoop);
    return () => cancelAnimationFrame(stateRef.current.frameId);
  }, [updateLoop]);

  return {
    ...gameState,
    fishX: FISH_X, // Constant X position
    setDirection,
    attemptEat,
  };
};
