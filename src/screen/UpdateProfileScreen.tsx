import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { FormInput } from '../components/FormInput';
import { useAuth } from '../components/AuthContext';
import { authService } from '../components/authService';
import FontAwesome from '@react-native-vector-icons/fontawesome';

interface FormData {
  name: string;
  email: string;
  phoneNumber: string;
}

const UpdateProfileScreen = () => {
  const { user, refreshUser } = useAuth();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [nameInitials, setNameInitials] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormData>({
    mode: 'all',
    defaultValues: {
      name: user?.displayName || '',
      email: user?.email || '',
      phoneNumber: '',
    },
  });

  const watchedName = watch('name');

  useEffect(() => {
    const loadUserData = async () => {
      if (user) {
        setValue('name', user.displayName || '');
        setValue('email', user.email || '');
        const phone = await authService.getPhoneNumber(user.uid);
        setValue('phoneNumber', phone || '');
        const initials = getInitials(user.displayName || user.email || '');
        setNameInitials(initials);
      }
    };
    loadUserData();
  }, [user, setValue]);

  useEffect(() => {
    if (watchedName) {
      const initials = getInitials(watchedName);
      setNameInitials(initials);
    }
  }, [watchedName]);

  const getInitials = (name: string): string => {
    if (!name) return 'U';
    const words = name.trim().split(' ');
    if (words.length >= 2) {
      return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const onSubmit = async (data: FormData) => {
    if (!user) {
      Alert.alert('Error', 'No user logged in');
      return;
    }

    setLoading(true);
    try {
      const result = await authService.updateProfileWithoutImage(
        data.name,
        data.email,
        data.phoneNumber,
      );

      if (result && result.success) {
        try {
          await user.reload();
          await refreshUser();
        } catch (reloadError) {
          console.log('Error reloading user:', reloadError);
        }

        setLoading(false);
        navigation.goBack();

        setTimeout(() => {
          Alert.alert('Success', 'Profile updated successfully!');
        }, 400);
      } else {
        Alert.alert('Error', result?.error || 'Failed to update profile');
      }
    } catch (error: any) {
      console.log('Update profile error: ', error);
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome name="arrow-left" size={24} color="#262626" />
        </TouchableOpacity>
        <Text style={styles.title}>Update Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.imageContainer}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {nameInitials || 'U'}
              </Text>
            </View>
          </View>

        <View style={styles.formContainer}>
          <FormInput
            name="name"
            control={control}
            placeholder="Full Name"
            iconName="user"
            error={errors.name?.message as string}
            rules={{
              required: 'Name is required',
            }}
          />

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
            name="phoneNumber"
            control={control}
            placeholder="Phone Number"
            iconName="phone"
            keyboardType="phone-pad"
            error={errors.phoneNumber?.message as string}
            rules={{
              pattern: {
                value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
                message: 'Invalid phone number',
              },
            }}
          />
        </View>

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={loading}
            style={[
              styles.updateButton,
              loading && styles.updateButtonDisabled,
            ]}>
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.updateButtonText}>Update Profile</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default UpdateProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#262626',
  },
  content: {
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#262626',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  formContainer: {
    marginBottom: 30,
  },
  updateButton: {
    backgroundColor: '#262626',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  updateButtonDisabled: {
    opacity: 0.6,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
