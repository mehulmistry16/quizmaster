import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../components/AuthContext';
import { authService } from '../components/authService';
import { quizService } from '../services/quizService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { user, signOut } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [quizHistory, setQuizHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const getInitials = (name: string): string => {
    if (!name) return 'U';
    const words = name.trim().split(' ');
    if (words.length >= 2) {
      return (
        words[0].charAt(0) + words[words.length - 1].charAt(0)
      ).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    if (user) {
      try {
        const phone = await authService.getPhoneNumber(user.uid);
        setPhoneNumber(phone);
        const history = await quizService.getQuizHistory(user.uid);
        setQuizHistory(history);
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUpdateProfile = () => {
    navigation.navigate('UpdateProfile' as never);
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              console.error('Error logging out:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#262626" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {getInitials(user?.displayName || user?.email || '')}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          {phoneNumber && <Text style={styles.userPhone}>{phoneNumber}</Text>}
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleUpdateProfile}
          >
            <Text style={styles.actionButtonText}>Update Profile</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Quiz History */}
        <View style={styles.historyContainer}>
          <Text style={styles.sectionTitle}>Quiz History</Text>
          {quizHistory.length === 0 ? (
            <Text style={styles.noHistoryText}>No quiz history yet</Text>
          ) : (
            quizHistory.map((quiz, index) => {
              let displayDate: string;
              try {
                if (
                  quiz.date &&
                  typeof quiz.date === 'object' &&
                  'seconds' in quiz.date
                ) {
                  displayDate = new Date(
                    (quiz.date as any).seconds * 1000,
                  ).toLocaleDateString();
                } else if (quiz.date instanceof Date) {
                  displayDate = quiz.date.toLocaleDateString();
                } else if (typeof quiz.date === 'string') {
                  displayDate = new Date(quiz.date).toLocaleDateString();
                } else {
                  displayDate = 'Invalid Date';
                }
              } catch (error) {
                displayDate = 'Invalid Date';
              }

              return (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyCategory}>{quiz.category}</Text>
                    <Text style={styles.historyDate}>{displayDate}</Text>
                  </View>
                  <View style={styles.historyScore}>
                    <Text style={styles.historyScoreText}>
                      {quiz.percentage}%
                    </Text>
                    <Text style={styles.historyScoreDetails}>
                      {quiz.score}/{quiz.totalQuestions}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileHeader: {
    backgroundColor: '#fff',
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#262626',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#9A9A9A',
    marginBottom: 5,
  },
  userPhone: {
    fontSize: 16,
    color: '#9A9A9A',
  },
  actionsContainer: {
    backgroundColor: '#fff',
    marginTop: 20,
    paddingVertical: 10,
  },
  actionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#262626',
  },
  arrow: {
    fontSize: 20,
    color: '#9A9A9A',
  },
  historyContainer: {
    backgroundColor: '#fff',
    marginTop: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 15,
  },
  noHistoryText: {
    fontSize: 14,
    color: '#9A9A9A',
    textAlign: 'center',
    padding: 20,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  historyInfo: {
    flex: 1,
  },
  historyCategory: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 5,
  },
  historyDate: {
    fontSize: 14,
    color: '#9A9A9A',
  },
  historyScore: {
    alignItems: 'flex-end',
  },
  historyScoreText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  historyScoreDetails: {
    fontSize: 14,
    color: '#9A9A9A',
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    margin: 20,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default ProfileScreen;
