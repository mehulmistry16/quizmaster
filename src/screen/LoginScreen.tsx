import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FormInput } from '../components/FormInput';
import { useForm } from 'react-hook-form';
import { authService } from '../components/authService';
import { useAuth } from '../components/AuthContext';
import AppLogo from '../components/AppLogo';

interface FormData {
  email: string;
  password: string;
}
const LoginScreen = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    mode: 'all',
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const navigation = useNavigation();
  const { user } = useAuth();

  const handleRegister = () => {
    navigation.navigate('Signup' as never);
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const result = await authService.signInWithEmail(data.email, data.password);
    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Logged in successfully!');
    } else {
      Alert.alert('Error', result.error || 'Login failed');
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword' as never);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.topImgContainer}>
          <Image
            source={require('../assets/topImg.png')}
            style={styles.topImage}
          />
        </View>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <AppLogo size="small" showTagline={true} />
          </View>

          <View>
            <Text style={styles.textSecondary}>Sign in to your account</Text>
          </View>
          <View>
            <View style={{ marginTop: 10 }}>
              <FormInput
                name="email"
                control={control}
                placeholder="Email"
                iconName="envelope"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email?.message as string}
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                }}
              />

              <FormInput
                name="password"
                control={control}
                placeholder="Password"
                iconName="lock"
                secureTextEntry={true}
                error={errors.password?.message as string}
                rules={{
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                }}
              />
            </View>

            <TouchableOpacity
              onPress={handleSubmit(onSubmit)}
              disabled={loading}
            >
              <View style={styles.singInContainer}>
                {loading ? (
                  <ActivityIndicator size="small" color="#262626" />
                ) : (
                  <>
                    <Text style={styles.signInText}>Sign in</Text>
                    <Image source={require('../assets/button.png')} />
                  </>
                )}
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={handleRegister}>
            <Text style={styles.footerText}>
              Don't have an account? &nbsp;
              <Text style={{ textDecorationLine: 'underline' }}>Create</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Fixed footer image - stays at bottom, outside KeyboardAvoidingView */}
      <View style={styles.leftImgContainer}>
        <ImageBackground
          source={require('../assets/signupBottom.png')}
          style={styles.bottomImage}
        />
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    position: 'relative',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 10, // Minimal padding for last element
  },
  logoSection: {
    paddingTop: 20,
    paddingBottom: 15,
    alignItems: 'center',
  },
  topImgContainer: {},
  topImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  textMain: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 25,
    fontWeight: 'bold',
    color: '#262626',
  },
  textSecondary: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 18,
    color: '#262626',
  },
  forgot: {
    fontSize: 14,
    color: '#9A9A9A',
  },
  singInContainer: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 10,
    width: '95%',
    justifyContent: 'flex-end',
  },
  signInText: {
    color: '#262626',
    fontSize: 25,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#9A9A9A',
    textAlign: 'center',
    marginTop: 80,
    marginLeft: 40,
    fontSize: 16,
  },
  leftImgContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: 1,
    pointerEvents: 'none', // Allow touches to pass through to content behind
  },
  bottomImage: {
    width: 150,
    height: 210,
  },
});
