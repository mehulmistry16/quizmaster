import {
  Alert,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';
import { useNavigation } from '@react-navigation/native';
import { FormInput } from '../components/FormInput';
import { useForm } from 'react-hook-form';
import { authService } from '../components/authService';
import auth from '@react-native-firebase/auth';
import AppLogo from '../components/AppLogo';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
}

const SignupScreen = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>({
    mode: 'all',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });
  const navigation = useNavigation();
  const password = watch('password');

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const result = await authService.signUpWithEmail(
      data.email,
      data.confirmPassword,
    );
    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Account created successfully!');
    } else {
      Alert.alert('Error', result.error || 'Signup failed');
    }
  };

  const handleSignin = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View>
          <Image
            source={require('../assets/signupTop.png')}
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
            <Text style={styles.textMain}>Create account</Text>
          </View>

          <View>
            <View style={{ marginTop: 5 }}>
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

              <FormInput
                name="confirmPassword"
                control={control}
                placeholder="Confirm Password"
                iconName="lock"
                secureTextEntry={true}
                error={errors.confirmPassword?.message as string}
                rules={{
                  required: 'Please confirm your password',
                  validate: (value: string) =>
                    value === password || 'Passwords do not match',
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
                    <Text style={styles.signInText}>Create</Text>
                    <Image source={require('../assets/button.png')} />
                  </>
                )}
              </View>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={handleSignin}>
            <Text style={styles.footerText}>
              Already have an account? &nbsp;
              <Text style={{ textDecorationLine: 'underline' }}>Log In</Text>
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

export default SignupScreen;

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
    paddingTop: 10,
    paddingBottom: 15,
    alignItems: 'center',
  },
  topImage: {
    width: '70%',
    height: 120,
    resizeMode: 'cover',
  },
  textMain: {
    marginTop: 0,
    textAlign: 'center',
    fontSize: 25,
    fontWeight: 'bold',
    color: '#262626',
  },
  textSecondary: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 18,
    color: '##262626',
  },
  inputContainer: {
    marginTop: 25,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    gap: 10,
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
  linearGradient: {
    height: 34,
    width: 56,
    borderRadius: 17,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#9A9A9A',
    textAlign: 'center',
    marginTop: 40,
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
