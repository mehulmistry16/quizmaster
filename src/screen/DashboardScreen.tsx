import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../components/AuthContext';
import { authService } from '../components/authService';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import auth from '@react-native-firebase/auth';

interface UserWithPhone {
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
  phoneNumber?: string | null;
}

const DashboardScreen = () => {
  const { user, refreshUser } = useAuth();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [localUser, setLocalUser] = useState<UserWithPhone | null>(null);
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);

  // Update local user when context user changes and load phone number
  useEffect(() => {
    const loadUserData = async () => {
      if (user) {
        setLocalUser(user);
        // Load phone number from AsyncStorage
        const phone = await authService.getPhoneNumber(user.uid);
        setPhoneNumber(phone);
      }
    };
    loadUserData();
  }, [user]);

  // Reload user data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const reloadUserData = async () => {
        const currentUser = auth().currentUser;
        if (currentUser) {
          try {
            await currentUser.reload();
            // Update local state with fresh user data
            setLocalUser(currentUser);
            // Load phone number from AsyncStorage
            const phone = await authService.getPhoneNumber(currentUser.uid);
            setPhoneNumber(phone);
            // Also refresh the context
            await refreshUser();
          } catch (error) {
            console.log('Error reloading user:', error);
          }
        }
      };
      reloadUserData();
    }, [refreshUser]),
  );

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          setLoading(true);
          const result = await authService.signOut();
          setLoading(false);
          if (result.success) {
            // Navigation will be handled by App.tsx based on auth state
          } else {
            Alert.alert('Error', result.error || 'Logout failed');
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <TouchableOpacity
          onPress={handleLogout}
          disabled={loading}
          style={styles.logoutButton}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.logoutButtonText}>Logout</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.welcomeText}>Welcome!</Text>

        {/* Profile Image */}
        <View style={styles.profileImageContainer}>
          {localUser?.photoURL ? (
            <Image
              source={{ uri: localUser.photoURL }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.placeholderImage}>
              <FontAwesome name="user" size={50} color="#9A9A9A" />
            </View>
          )}
        </View>

        {localUser && (
          <View style={styles.userInfo}>
            {localUser.displayName && (
              <>
                <Text style={styles.label}>Name:</Text>
                <Text style={styles.value}>{localUser.displayName}</Text>
              </>
            )}
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{localUser.email}</Text>
            {phoneNumber && (
              <>
                <Text style={styles.label}>Phone:</Text>
                <Text style={styles.value}>{phoneNumber}</Text>
              </>
            )}
          </View>
        )}

        {/* Update Profile Button */}
        <TouchableOpacity
          style={styles.updateButton}
          onPress={() => navigation.navigate('UpdateProfile' as never)}
        >
          <FontAwesome name="edit" size={20} color="#fff" />
          <Text style={styles.updateButtonText}>Update Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#262626',
  },
  logoutButton: {
    backgroundColor: '#DB4437',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 30,
    textAlign: 'center',
  },
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#fff',
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userInfo: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  updateButton: {
    backgroundColor: '#262626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    gap: 10,
    marginTop: 10,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 14,
    color: '#9A9A9A',
    marginTop: 15,
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: '#262626',
    fontWeight: '500',
  },
});
