import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';

/*
  Replace these with real audio files in /assets/sounds/
  For example:
  const eatSoundAsset = require('../../assets/sounds/eat.mp3');
*/
const SOUND_URLS = {
  eat: 'https://www.soundjay.com/buttons/button-09.mp3', // Ascending 3-note chime placeholder
  splash: 'https://www.soundjay.com/nature/water-splash-1.mp3', // Splash placeholder
  yay: 'https://www.soundjay.com/misc/magic-chime-01.mp3', // Celebration fanfare placeholder
};

export const useSound = () => {
  const sounds = useRef({});

  useEffect(() => {
    // Pre-load sounds
    const loadSounds = async () => {
      try {
        const { sound: eat } = await Audio.Sound.createAsync({ uri: SOUND_URLS.eat });
        const { sound: splash } = await Audio.Sound.createAsync({ uri: SOUND_URLS.splash });
        const { sound: yay } = await Audio.Sound.createAsync({ uri: SOUND_URLS.yay });

        sounds.current = { eat, splash, yay };
      } catch (error) {
        console.warn('Failed to load placeholder sounds', error);
      }
    };

    loadSounds();

    return () => {
      // Unload sounds on unmount
      Object.values(sounds.current).forEach((sound) => {
        if (sound) {
          sound.unloadAsync();
        }
      });
    };
  }, []);

  const playSound = async (type) => {
    try {
      const sound = sounds.current[type];
      if (sound) {
        // Replay from start if already playing
        await sound.replayAsync();
      } else {
        console.log(`Sound not loaded yet: ${type}`);
      }
    } catch (error) {
      console.warn(`Error playing sound ${type}`, error);
    }
  };

  return { playSound };
};
