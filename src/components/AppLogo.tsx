import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AppLogoProps {
  size?: 'extraSmall' | 'small' | 'medium' | 'large';
  showTagline?: boolean;
  showAppName?: boolean;
}

const AppLogo: React.FC<AppLogoProps> = ({
  size = 'medium',
  showTagline = false,
  showAppName = true,
}) => {
  const sizeStyles = {
    extraSmall: { container: 30, circle: 25, text: 14, title: 10 },
    small: { container: 60, circle: 50, text: 20, title: 16 },
    medium: { container: 80, circle: 70, text: 28, title: 24 },
    large: { container: 120, circle: 100, text: 40, title: 32 },
  };

  const currentSize = sizeStyles[size];

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.logoContainer,
          { width: currentSize.container, height: currentSize.container },
        ]}
      >
        {/* Main Logo Circle */}
        <View
          style={[
            styles.logoCircle,
            { width: currentSize.circle, height: currentSize.circle },
          ]}
        >
          {/* Question Mark */}
          <Text style={[styles.logoText, { fontSize: currentSize.text }]}>
            ?
          </Text>
        </View>

        {/* Decorative Elements */}
        <View
          style={[
            styles.decorativeCircle1,
            {
              width: currentSize.circle * 0.3,
              height: currentSize.circle * 0.3,
            },
          ]}
        />
        <View
          style={[
            styles.decorativeCircle2,
            {
              width: currentSize.circle * 0.25,
              height: currentSize.circle * 0.25,
            },
          ]}
        />
      </View>

      {/* App Name */}
      {showAppName && (
        <Text style={[styles.appName, { fontSize: currentSize.title }]}>
          QuizMaster
        </Text>
      )}

      {/* Tagline */}
      {showTagline && <Text style={styles.tagline}>Test Your Knowledge</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  logoCircle: {
    backgroundColor: '#262626',
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    color: '#fff',
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#4CAF50',
    borderRadius: 1000,
    opacity: 0.8,
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -3,
    left: -3,
    backgroundColor: '#FF6B6B',
    borderRadius: 1000,
    opacity: 0.8,
  },
  appName: {
    fontWeight: 'bold',
    color: '#262626',
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 14,
    color: '#9A9A9A',
    marginTop: 5,
    fontStyle: 'italic',
  },
});

export default AppLogo;
