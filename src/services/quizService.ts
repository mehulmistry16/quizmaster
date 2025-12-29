import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Category {
  id: string;
  name: string;
  icon: string;
  questionCount: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty?: string;
}

export interface QuizResult {
  userId: string;
  category: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: Date;
}

const CATEGORIES: Category[] = [
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    questionCount: 10,
    difficulty: 'Medium',
  },
  {
    id: 'history',
    name: 'History',
    icon: '📜',
    questionCount: 10,
    difficulty: 'Medium',
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    questionCount: 10,
    difficulty: 'Easy',
  },
  {
    id: 'movies',
    name: 'Movies',
    icon: '🎬',
    questionCount: 10,
    difficulty: 'Easy',
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: '🌍',
    questionCount: 10,
    difficulty: 'Hard',
  },
];

// Sample questions - In production, these should come from Firestore
const SAMPLE_QUESTIONS: { [key: string]: Question[] } = {
  science: [
    {
      id: '1',
      question: 'What is the chemical symbol for water?',
      options: ['H2O', 'CO2', 'O2', 'NaCl'],
      correctAnswer: 0,
      category: 'science',
    },
    {
      id: '2',
      question: 'What is the speed of light?',
      options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'],
      correctAnswer: 0,
      category: 'science',
    },
    {
      id: '3',
      question: 'What planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
      category: 'science',
    },
    {
      id: '4',
      question: 'What is the smallest unit of matter?',
      options: ['Molecule', 'Atom', 'Electron', 'Proton'],
      correctAnswer: 1,
      category: 'science',
    },
    {
      id: '5',
      question: 'What gas do plants absorb from the atmosphere?',
      options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
      correctAnswer: 2,
      category: 'science',
    },
    {
      id: '6',
      question: 'What is the hardest natural substance on Earth?',
      options: ['Gold', 'Iron', 'Diamond', 'Platinum'],
      correctAnswer: 2,
      category: 'science',
    },
    {
      id: '7',
      question: 'How many bones are in the human body?',
      options: ['196', '206', '216', '226'],
      correctAnswer: 1,
      category: 'science',
    },
    {
      id: '8',
      question: 'What is the main component of the Sun?',
      options: ['Helium', 'Hydrogen', 'Oxygen', 'Carbon'],
      correctAnswer: 1,
      category: 'science',
    },
    {
      id: '9',
      question: 'What is the study of fossils called?',
      options: ['Geology', 'Paleontology', 'Archaeology', 'Biology'],
      correctAnswer: 1,
      category: 'science',
    },
    {
      id: '10',
      question: 'What is the largest organ in the human body?',
      options: ['Liver', 'Lungs', 'Skin', 'Intestines'],
      correctAnswer: 2,
      category: 'science',
    },
  ],
  history: [
    {
      id: '1',
      question: 'In which year did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      correctAnswer: 2,
      category: 'history',
    },
    {
      id: '2',
      question: 'Who was the first President of the United States?',
      options: [
        'Thomas Jefferson',
        'John Adams',
        'George Washington',
        'Benjamin Franklin',
      ],
      correctAnswer: 2,
      category: 'history',
    },
    {
      id: '3',
      question:
        'The Great Wall of China was built to protect against which group?',
      options: ['Mongols', 'Japanese', 'Koreans', 'Vietnamese'],
      correctAnswer: 0,
      category: 'history',
    },
    {
      id: '4',
      question: 'In which year did the Berlin Wall fall?',
      options: ['1987', '1988', '1989', '1990'],
      correctAnswer: 2,
      category: 'history',
    },
    {
      id: '5',
      question: 'Who painted the Mona Lisa?',
      options: ['Michelangelo', 'Leonardo da Vinci', 'Picasso', 'Van Gogh'],
      correctAnswer: 1,
      category: 'history',
    },
    {
      id: '6',
      question:
        'What was the name of the ship that brought the Pilgrims to America?',
      options: ['Mayflower', 'Titanic', 'Santa Maria', 'Nina'],
      correctAnswer: 0,
      category: 'history',
    },
    {
      id: '7',
      question: 'Which empire was ruled by Julius Caesar?',
      options: ['Greek', 'Roman', 'Byzantine', 'Ottoman'],
      correctAnswer: 1,
      category: 'history',
    },
    {
      id: '8',
      question: 'In which year did the Titanic sink?',
      options: ['1910', '1911', '1912', '1913'],
      correctAnswer: 2,
      category: 'history',
    },
    {
      id: '9',
      question: 'Who was known as the Iron Lady?',
      options: [
        'Angela Merkel',
        'Margaret Thatcher',
        'Indira Gandhi',
        'Golda Meir',
      ],
      correctAnswer: 1,
      category: 'history',
    },
    {
      id: '10',
      question: 'What was the name of the first atomic bomb dropped on Japan?',
      options: ['Little Boy', 'Fat Man', 'Trinity', 'Gadget'],
      correctAnswer: 0,
      category: 'history',
    },
  ],
  sports: [
    {
      id: '1',
      question: 'How many players are on a basketball team on the court?',
      options: ['4', '5', '6', '7'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '2',
      question: 'In which sport would you perform a slam dunk?',
      options: ['Football', 'Basketball', 'Volleyball', 'Tennis'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '3',
      question: 'What is the duration of a standard soccer match?',
      options: ['80 minutes', '90 minutes', '100 minutes', '120 minutes'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '4',
      question: 'Which country won the FIFA World Cup in 2018?',
      options: ['Brazil', 'Germany', 'France', 'Argentina'],
      correctAnswer: 2,
      category: 'sports',
    },
    {
      id: '5',
      question: 'How many rings are in the Olympic symbol?',
      options: ['4', '5', '6', '7'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '6',
      question: 'In tennis, what is a score of zero called?',
      options: ['Nil', 'Zero', 'Love', 'Nothing'],
      correctAnswer: 2,
      category: 'sports',
    },
    {
      id: '7',
      question: 'What is the maximum number of players on a baseball team?',
      options: ['7', '9', '11', '13'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '8',
      question: 'Which sport is played at Wimbledon?',
      options: ['Golf', 'Tennis', 'Cricket', 'Rugby'],
      correctAnswer: 1,
      category: 'sports',
    },
    {
      id: '9',
      question: 'What is the distance of a marathon?',
      options: ['26.2 miles', '24.2 miles', '28.2 miles', '30.2 miles'],
      correctAnswer: 0,
      category: 'sports',
    },
    {
      id: '10',
      question: 'In which sport do you use a shuttlecock?',
      options: ['Tennis', 'Badminton', 'Volleyball', 'Squash'],
      correctAnswer: 1,
      category: 'sports',
    },
  ],
  movies: [
    {
      id: '1',
      question: 'Who directed the movie "Inception"?',
      options: [
        'Steven Spielberg',
        'Christopher Nolan',
        'Martin Scorsese',
        'Quentin Tarantino',
      ],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '2',
      question: 'Which movie won the Academy Award for Best Picture in 2020?',
      options: ['1917', 'Parasite', 'Joker', 'Once Upon a Time in Hollywood'],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '3',
      question: 'What is the highest-grossing film of all time?',
      options: [
        'Avatar',
        'Avengers: Endgame',
        'Titanic',
        'Star Wars: The Force Awakens',
      ],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '4',
      question: 'Who played the Joker in "The Dark Knight"?',
      options: [
        'Jack Nicholson',
        'Heath Ledger',
        'Joaquin Phoenix',
        'Jared Leto',
      ],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '5',
      question:
        'In which movie did Tom Hanks say "Life is like a box of chocolates"?',
      options: [
        'Forrest Gump',
        'Cast Away',
        'The Green Mile',
        'Saving Private Ryan',
      ],
      correctAnswer: 0,
      category: 'movies',
    },
    {
      id: '6',
      question: 'What is the name of the main character in "The Matrix"?',
      options: ['Neo', 'Morpheus', 'Trinity', 'Agent Smith'],
      correctAnswer: 0,
      category: 'movies',
    },
    {
      id: '7',
      question: 'Which animated movie features the song "Let It Go"?',
      options: ['Moana', 'Frozen', 'Tangled', 'Brave'],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '8',
      question: 'Who directed "Pulp Fiction"?',
      options: [
        'Martin Scorsese',
        'Quentin Tarantino',
        'David Fincher',
        'Coen Brothers',
      ],
      correctAnswer: 1,
      category: 'movies',
    },
    {
      id: '9',
      question: 'What is the name of the fictional country in "Black Panther"?',
      options: ['Wakanda', 'Zamunda', 'Genovia', 'Latveria'],
      correctAnswer: 0,
      category: 'movies',
    },
    {
      id: '10',
      question: 'Which actor played Iron Man in the Marvel Cinematic Universe?',
      options: [
        'Chris Evans',
        'Robert Downey Jr.',
        'Chris Hemsworth',
        'Mark Ruffalo',
      ],
      correctAnswer: 1,
      category: 'movies',
    },
  ],
  geography: [
    {
      id: '1',
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
      correctAnswer: 2,
      category: 'geography',
    },
    {
      id: '2',
      question: 'Which is the largest ocean?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      correctAnswer: 3,
      category: 'geography',
    },
    {
      id: '3',
      question: 'What is the longest river in the world?',
      options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
      correctAnswer: 1,
      category: 'geography',
    },
    {
      id: '4',
      question: 'Which country is known as the Land of the Rising Sun?',
      options: ['China', 'Japan', 'South Korea', 'Thailand'],
      correctAnswer: 1,
      category: 'geography',
    },
    {
      id: '5',
      question: 'What is the smallest country in the world?',
      options: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'],
      correctAnswer: 1,
      category: 'geography',
    },
    {
      id: '6',
      question: 'Which mountain is the highest in the world?',
      options: ['K2', 'Mount Everest', 'Kangchenjunga', 'Lhotse'],
      correctAnswer: 1,
      category: 'geography',
    },
    {
      id: '7',
      question: 'What is the capital of Brazil?',
      options: ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador'],
      correctAnswer: 2,
      category: 'geography',
    },
    {
      id: '8',
      question: 'Which desert is the largest in the world?',
      options: ['Gobi', 'Sahara', 'Antarctic', 'Arabian'],
      correctAnswer: 2,
      category: 'geography',
    },
    {
      id: '9',
      question: 'What is the capital of Canada?',
      options: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'],
      correctAnswer: 2,
      category: 'geography',
    },
    {
      id: '10',
      question: 'Which country has the most time zones?',
      options: ['Russia', 'United States', 'China', 'France'],
      correctAnswer: 0,
      category: 'geography',
    },
  ],
};

// Helper function to get quiz history (defined before quizService)
const getQuizHistoryHelper = async (userId: string): Promise<QuizResult[]> => {
  // Try local storage first (more reliable)
  try {
    const history = await AsyncStorage.getItem(`quizHistory_${userId}`);
    if (history) {
      const parsedHistory = JSON.parse(history);
      // Convert date strings back to Date objects
      return parsedHistory.map((item: any) => {
        let date: Date;
        if (item.date) {
          if (typeof item.date === 'string') {
            date = new Date(item.date);
          } else if (item.date instanceof Date) {
            date = item.date;
          } else if (
            item.date &&
            typeof item.date === 'object' &&
            'seconds' in item.date
          ) {
            // Firestore timestamp format
            date = new Date(item.date.seconds * 1000);
          } else {
            date = new Date();
          }
        } else {
          date = new Date();
        }
        return {
          ...item,
          date,
        };
      });
    }
  } catch (e) {
    console.error('Error reading local history:', e);
  }

  // Try Firestore as secondary source
  try {
    const db = firestore();
    if (db) {
      const resultsRef = db
        .collection('quizResults')
        .where('userId', '==', userId)
        .orderBy('date', 'desc')
        .limit(50);
      const snapshot = await resultsRef.get();

      if (!snapshot.empty && snapshot.docs.length > 0) {
        return snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            ...data,
            date: data.date?.toDate() || new Date(),
          } as QuizResult;
        });
      }
    }
  } catch (error) {
    console.log('Firestore not available, using local storage only:', error);
  }

  return [];
};

export const quizService = {
  // Get all categories
  getCategories: async (): Promise<Category[]> => {
    // In production, fetch from Firestore
    // For now, return static categories
    return CATEGORIES;
  },

  // Get questions for a category
  getQuestions: async (
    categoryId: string,
    count: number = 10,
  ): Promise<Question[]> => {
    try {
      // Try to fetch from Firestore first
      const db = firestore();
      if (db) {
        const questionsRef = db
          .collection('questions')
          .where('category', '==', categoryId)
          .limit(count);
        const snapshot = await questionsRef.get();

        if (!snapshot.empty && snapshot.docs.length > 0) {
          return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as Question[];
        }
      }
    } catch (error) {
      console.log('Firestore not available, using sample questions:', error);
    }

    // Fallback to sample questions
    const sampleQuestions = SAMPLE_QUESTIONS[categoryId] || [];
    return sampleQuestions.slice(0, count);
  },

  // Save quiz result
  saveQuizResult: async (result: QuizResult) => {
    // Always save locally first
    try {
      const history = await AsyncStorage.getItem(
        `quizHistory_${result.userId}`,
      );
      const historyArray = history ? JSON.parse(history) : [];
      const resultWithDate = {
        ...result,
        date: result.date || new Date(),
      };
      historyArray.push(resultWithDate);
      await AsyncStorage.setItem(
        `quizHistory_${result.userId}`,
        JSON.stringify(historyArray),
      );
    } catch (error) {
      console.error('Error saving to local storage:', error);
    }

    // Try to save to Firestore (optional, won't fail if Firestore is not available)
    try {
      const db = firestore();
      if (db) {
        await db.collection('quizResults').add({
          userId: result.userId,
          category: result.category,
          score: result.score,
          totalQuestions: result.totalQuestions,
          percentage: result.percentage,
          date: firestore.FieldValue.serverTimestamp(),
        });
      }
    } catch (error) {
      console.log('Firestore not available, saved locally only:', error);
      // Don't throw error - local storage is sufficient
    }
  },

  // Get quiz history for a user
  getQuizHistory: getQuizHistoryHelper,

  // Get user stats
  getUserStats: async (userId: string) => {
    try {
      const history = await getQuizHistoryHelper(userId);
      const totalQuizzes = history.length;
      const totalScore = history.reduce(
        (sum, quiz) => sum + quiz.percentage,
        0,
      );
      const averageScore =
        totalQuizzes > 0 ? Math.round(totalScore / totalQuizzes) : 0;

      return {
        totalQuizzes,
        averageScore,
      };
    } catch (error) {
      console.error('Error getting user stats:', error);
      return {
        totalQuizzes: 0,
        averageScore: 0,
      };
    }
  },
};
