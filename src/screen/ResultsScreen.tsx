import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { quizService } from '../services/quizService';
import { useAuth } from '../components/AuthContext';
import CelebrationEffect from '../components/CelebrationEffect';

interface RouteParams {
  score: number;
  totalQuestions: number;
  percentage: number;
  category: string;
  answers: { [key: number]: number };
  questions: any[];
}

const ResultsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useAuth();
  const {
    score,
    totalQuestions,
    percentage,
    category,
    answers,
    questions,
  } = (route.params as RouteParams) || {};
  const [showCelebration, setShowCelebration] = useState(true);

  useEffect(() => {
    saveQuizResult();
    setTimeout(() => {
      setShowCelebration(false);
    }, 3000);
  }, []);

  const saveQuizResult = async () => {
    if (user) {
      try {
        await quizService.saveQuizResult({
          userId: user.uid,
          category,
          score,
          totalQuestions,
          percentage,
          date: new Date(),
        });
      } catch (error) {
        console.error('Error saving quiz result:', error);
      }
    }
  };

  const getScoreColor = () => {
    if (percentage >= 80) return '#4CAF50';
    if (percentage >= 60) return '#FF9800';
    return '#FF6B6B';
  };

  const getScoreMessage = () => {
    if (percentage >= 80) return 'Excellent! 🎉';
    if (percentage >= 60) return 'Good Job! 👍';
    return 'Keep Practicing! 💪';
  };

  const handlePlayAgain = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' as never }],
    });
  };

  const handleReview = () => {
    Alert.alert('Review Answers', 'Review feature coming soon!');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CelebrationEffect visible={showCelebration} duration={3000} />
      <ScrollView style={styles.scrollView}>
      <View style={styles.content}>
        {/* Score Card */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreMessage}>{getScoreMessage()}</Text>
          <View style={[styles.scoreCircle, { borderColor: getScoreColor() }]}>
            <Text style={[styles.scoreText, { color: getScoreColor() }]}>
              {percentage}%
            </Text>
          </View>
          <Text style={styles.scoreDetails}>
            {score} out of {totalQuestions} correct
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Correct</Text>
            <Text style={[styles.statValue, { color: '#4CAF50' }]}>
              {score}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Wrong</Text>
            <Text style={[styles.statValue, { color: '#FF6B6B' }]}>
              {totalQuestions - score}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Category</Text>
            <Text style={styles.statValue}>{category}</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.reviewButton}
            onPress={handleReview}>
            <Text style={styles.reviewButtonText}>Review Answers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.playAgainButton}
            onPress={handlePlayAgain}>
            <Text style={styles.playAgainButtonText}>Play Again</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  content: {
    padding: 20,
  },
  scoreCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreMessage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 20,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreText: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  scoreDetails: {
    fontSize: 18,
    color: '#9A9A9A',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#9A9A9A',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#262626',
  },
  buttonContainer: {
    gap: 15,
  },
  reviewButton: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  reviewButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#262626',
  },
  playAgainButton: {
    backgroundColor: '#262626',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  playAgainButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default ResultsScreen;

