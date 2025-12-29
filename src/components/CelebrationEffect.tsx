import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface CelebrationEffectProps {
  visible: boolean;
  duration?: number;
}

const CelebrationEffect: React.FC<CelebrationEffectProps> = ({
  visible,
  duration = 3000,
}) => {
  const particles = useRef(
    Array.from({ length: 50 }, () => ({
      x: new Animated.Value(Math.random() * width),
      y: new Animated.Value(-20),
      opacity: new Animated.Value(1),
      scale: new Animated.Value(1),
      rotation: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    if (visible) {
      particles.forEach((particle, index) => {
        const delay = index * 20;
        const animDuration = 2000 + Math.random() * 1000;
        const endX = Math.random() * width;
        const endY = height + 50;

        setTimeout(() => {
          Animated.parallel([
            Animated.timing(particle.x, {
              toValue: endX,
              duration: animDuration,
              useNativeDriver: true,
            }),
            Animated.timing(particle.y, {
              toValue: endY,
              duration: animDuration,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(particle.opacity, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
              }),
              Animated.timing(particle.opacity, {
                toValue: 0,
                duration: animDuration - 200,
                useNativeDriver: true,
              }),
            ]),
            Animated.timing(particle.scale, {
              toValue: 0.5,
              duration: animDuration,
              useNativeDriver: true,
            }),
            Animated.timing(particle.rotation, {
              toValue: Math.random() * 360,
              duration: animDuration,
              useNativeDriver: true,
            }),
          ]).start();
        }, delay);
      });

      setTimeout(() => {
        particles.forEach((particle) => {
          particle.x.setValue(Math.random() * width);
          particle.y.setValue(-20);
          particle.opacity.setValue(1);
          particle.scale.setValue(1);
          particle.rotation.setValue(0);
        });
      }, duration);
    }
  }, [visible, duration]);

  if (!visible) return null;

  const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#95E1D3', '#F38181', '#AA96DA'];

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((particle, index) => {
        const color = colors[index % colors.length];
        const rotation = particle.rotation.interpolate({
          inputRange: [0, 360],
          outputRange: ['0deg', '360deg'],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.particle,
              {
                backgroundColor: color,
                transform: [
                  { translateX: particle.x },
                  { translateY: particle.y },
                  { scale: particle.scale },
                  { rotate: rotation },
                ],
                opacity: particle.opacity,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
  },
  particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default CelebrationEffect;

