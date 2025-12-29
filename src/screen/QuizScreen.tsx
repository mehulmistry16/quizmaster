import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { quizService } from '../services/quizService';
import TimeExpiredModal from '../components/TimeExpiredModal';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

interface RouteParams {
  category: {
    id: string;
    name: string;
    questionCount: number;
  };
}

const QuizScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { category } = (route.params as RouteParams) || {};
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);
  const [showTimeExpiredModal, setShowTimeExpiredModal] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadQuestions();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      startTimer();
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentQuestionIndex, questions.length]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const quizQuestions = await quizService.getQuestions(
        category.id,
        category.questionCount,
      );
      setQuestions(quizQuestions);
    } catch (error) {
      console.error('Error loading questions:', error);
      Alert.alert('Error', 'Failed to load questions. Please try again.');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const startTimer = () => {
    setTimeLeft(30);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeExpired();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimeExpired = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setShowTimeExpiredModal(true);
    setTimeout(() => {
      setShowTimeExpiredModal(false);
      navigateToHome();
    }, 2500);
  };

  const navigateToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' as never }],
    });
  };

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setAnswers({ ...answers, [currentQuestionIndex]: index });
  };

  const handleNext = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const currentQuestion = questions[currentQuestionIndex];
    const userAnswer = answers[currentQuestionIndex] ?? selectedAnswer;

    if (userAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(answers[currentQuestionIndex + 1] ?? null);
    } else {
      finishQuiz();
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  const finishQuiz = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const finalScore = score + (selectedAnswer === questions[currentQuestionIndex]?.correctAnswer ? 1 : 0);
    const percentage = Math.round((finalScore / questions.length) * 100);

    navigation.navigate('Results' as never, {
      score: finalScore,
      totalQuestions: questions.length,
      percentage,
      category: category.name,
      answers,
      questions,
    } as never);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#262626" />
        <Text style={styles.loadingText}>Loading questions...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>No questions available</Text>
      </View>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TimeExpiredModal
        visible={showTimeExpiredModal}
        onClose={() => {
          setShowTimeExpiredModal(false);
          navigateToHome();
        }}
      />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.categoryName}>{category.name}</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.timer}>{timeLeft}s</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      {/* Question Counter */}
      <View style={styles.questionCounter}>
        <Text style={styles.counterText}>
          Question {currentQuestionIndex + 1} of {questions.length}
        </Text>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswer === index || answers[currentQuestionIndex] === index;
          const isCorrect = index === currentQuestion.correctAnswer;
          const showResult = selectedAnswer !== null || answers[currentQuestionIndex] !== undefined;

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                isSelected && styles.optionSelected,
                showResult && isSelected && isCorrect && styles.optionCorrect,
                showResult && isSelected && !isCorrect && styles.optionWrong,
              ]}
              onPress={() => handleAnswerSelect(index)}
              disabled={selectedAnswer !== null || answers[currentQuestionIndex] !== undefined}>
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}>
                {String.fromCharCode(65 + index)}. {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          disabled={currentQuestionIndex === questions.length - 1}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.nextButton,
            (selectedAnswer === null && answers[currentQuestionIndex] === undefined) && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={selectedAnswer === null && answers[currentQuestionIndex] === undefined}>
          <Text style={styles.nextButtonText}>
            {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#9A9A9A',
  },
  errorText: {
    fontSize: 16,
    color: '#9A9A9A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    fontSize: 16,
    color: '#262626',
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#262626',
  },
  timerContainer: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  timer: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#E0E0E0',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  questionCounter: {
    padding: 15,
    alignItems: 'center',
  },
  counterText: {
    fontSize: 14,
    color: '#9A9A9A',
  },
  questionContainer: {
    padding: 20,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 10,
    minHeight: 100,
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#262626',
    lineHeight: 28,
  },
  optionsContainer: {
    padding: 20,
    gap: 15,
  },
  option: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  optionSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#F1F8F4',
  },
  optionCorrect: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  optionWrong: {
    borderColor: '#FF6B6B',
    backgroundColor: '#FFEBEE',
  },
  optionText: {
    fontSize: 16,
    color: '#262626',
  },
  optionTextSelected: {
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
    marginTop: 'auto',
  },
  skipButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  skipButtonText: {
    fontSize: 16,
    color: '#9A9A9A',
    fontWeight: 'bold',
  },
  nextButton: {
    flex: 2,
    backgroundColor: '#262626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  nextButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default QuizScreen;


