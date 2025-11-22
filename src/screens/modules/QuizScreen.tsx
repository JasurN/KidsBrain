import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Header, Button, QuestionCard, OptionButton, SimpleProgressBar } from '../../components/common';
import { Colors, Spacing, BorderRadius, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useProgressStore } from '../../store';
import { RootStackParamList, Question, GameState, ModuleId } from '../../types';

// Sample questions for each module and level
const sampleQuestions: Record<ModuleId, Question[]> = {
  savodxonlik: [
    {
      id: 's1',
      moduleId: 'savodxonlik',
      level: 1,
      type: 'multiple_choice',
      question: "Qaysi harf bilan 'Olma' so'zi boshlanadi?",
      options: ['A', 'O', 'L', 'M'],
      answer: 'O',
      feedback: { correct: "Zo'r! To'g'ri javob!", wrong: "Xato. Olma 'O' harfi bilan boshlanadi" },
      points: 3,
    },
    {
      id: 's2',
      moduleId: 'savodxonlik',
      level: 1,
      type: 'multiple_choice',
      question: "Qaysi so'zda 3 ta harf bor?",
      options: ['Kitob', 'Uy', 'Olma', 'Non'],
      answer: 'Non',
      feedback: { correct: "To'g'ri! Non = N-O-N (3 harf)", wrong: "Xato. Non so'zida 3 ta harf bor" },
      points: 3,
    },
  ],
  matematika: [
    {
      id: 'm1',
      moduleId: 'matematika',
      level: 1,
      type: 'multiple_choice',
      question: '2 + 3 = ?',
      options: [4, 5, 6, 7],
      answer: 5,
      feedback: { correct: "Ajoyib! 2 + 3 = 5", wrong: "Xato. 2 + 3 = 5" },
      points: 3,
    },
    {
      id: 'm2',
      moduleId: 'matematika',
      level: 1,
      type: 'multiple_choice',
      question: 'Qaysi raqam katta: 7 yoki 4?',
      options: [4, 7, 'Teng', 0],
      answer: 7,
      feedback: { correct: "To'g'ri! 7 > 4", wrong: "Xato. 7 kattaroq" },
      points: 3,
    },
  ],
  mantiq: [
    {
      id: 'l1',
      moduleId: 'mantiq',
      level: 1,
      type: 'multiple_choice',
      question: "Qaysi shakl boshqalardan farqli?",
      options: ['⭕', '⬛', '🔵', '⚪'],
      answer: '⬛',
      feedback: { correct: "To'g'ri! Kvadrat boshqalardan farqli", wrong: "Xato. Kvadrat - to'rtburchak shakl" },
      points: 3,
    },
    {
      id: 'l2',
      moduleId: 'mantiq',
      level: 1,
      type: 'multiple_choice',
      question: 'Ketma-ketlik: 1, 2, 3, ?',
      options: [5, 4, 6, 3],
      answer: 4,
      feedback: { correct: "Zo'r! 1, 2, 3, 4", wrong: "Xato. Keyingi raqam 4" },
      points: 3,
    },
  ],
  it: [
    {
      id: 'i1',
      moduleId: 'it',
      level: 1,
      type: 'multiple_choice',
      question: "Kompyuterda rasmlarni ko'rish uchun nima kerak?",
      options: ['Klaviatura', 'Monitor', 'Printer', 'Mikrofon'],
      answer: 'Monitor',
      feedback: { correct: "To'g'ri! Monitor ekran", wrong: "Xato. Monitor kerak" },
      points: 3,
    },
    {
      id: 'i2',
      moduleId: 'it',
      level: 1,
      type: 'multiple_choice',
      question: "Internet nima?",
      options: ["Kompyuter o'yini", "Dunyo tarmog'i", 'Telefon', 'Televizor'],
      answer: "Dunyo tarmog'i",
      feedback: { correct: "Ajoyib!", wrong: "Xato. Internet - bu dunyo tarmog'i" },
      points: 3,
    },
  ],
  ai: [
    {
      id: 'a1',
      moduleId: 'ai',
      level: 1,
      type: 'multiple_choice',
      question: "AI nima degani?",
      options: ['Avtomobil ijarasi', "Sun'iy intellekt", 'Audio interfeys', 'Aviatsiya'],
      answer: "Sun'iy intellekt",
      feedback: { correct: "To'g'ri! AI = Artificial Intelligence", wrong: "Xato. AI = Sun'iy intellekt" },
      points: 3,
    },
    {
      id: 'a2',
      moduleId: 'ai',
      level: 1,
      type: 'multiple_choice',
      question: "Robot qanday 'fikrlaydi'?",
      options: ['Miyasi bilan', 'Dastur bilan', "O'zi", 'Kitob o\'qib'],
      answer: 'Dastur bilan',
      feedback: { correct: "Ajoyib!", wrong: "Xato. Robot dastur bilan ishlaydi" },
      points: 3,
    },
  ],
  robotics: [
    {
      id: 'r1',
      moduleId: 'robotics',
      level: 1,
      type: 'multiple_choice',
      question: "Robot qo'li nima deyiladi?",
      options: ['Leg', 'Arm', 'Head', 'Body'],
      answer: 'Arm',
      feedback: { correct: "To'g'ri! Robot arm = robot qo'li", wrong: "Xato. Javob: Arm" },
      points: 3,
    },
    {
      id: 'r2',
      moduleId: 'robotics',
      level: 1,
      type: 'multiple_choice',
      question: "Robotni harakatga keltiruvchi qism?",
      options: ['Sensor', 'Motor', 'Kamera', 'Batareya'],
      answer: 'Motor',
      feedback: { correct: "Ajoyib! Motor = dvigatel", wrong: "Xato. Motor harakatlantiradi" },
      points: 3,
    },
  ],
};

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteType = RouteProp<RootStackParamList, 'Quiz'>;

const QuizScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { moduleId, level } = route.params;

  const { addScore, completeQuestion } = useProgressStore();

  const [questions] = useState<Question[]>(sampleQuestions[moduleId] || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    currentQuestion: 1,
    totalQuestions: sampleQuestions[moduleId]?.length || 0,
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    timeSpent: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const module = Modules.find((m) => m.id === moduleId);
  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = (answer: string | number) => {
    if (showResult) return;
    setSelectedAnswer(answer);

    // Auto-verify when answer is selected
    setShowResult(true);
    const isCorrect = answer === currentQuestion.answer;

    setGameState((prev) => ({
      ...prev,
      score: isCorrect ? prev.score + currentQuestion.points : prev.score,
      correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
      wrongAnswers: isCorrect ? prev.wrongAnswers : prev.wrongAnswers + 1,
    }));

    if (isCorrect) {
      addScore(moduleId, currentQuestion.points);
    }
    completeQuestion(moduleId);

    // Auto-advance after delay
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setGameState((prev) => ({
          ...prev,
          currentQuestion: prev.currentQuestion + 1,
        }));
      } else {
        navigation.navigate('Result', { gameState: {
          ...gameState,
          score: isCorrect ? gameState.score + currentQuestion.points : gameState.score,
          correctAnswers: isCorrect ? gameState.correctAnswers + 1 : gameState.correctAnswers,
          wrongAnswers: isCorrect ? gameState.wrongAnswers : gameState.wrongAnswers + 1,
        }, moduleId });
      }
    }, 1500);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  if (isLoading || !currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={module?.primaryColor || Colors.button.primary} />
          <Text style={styles.loadingText}>Savollar yuklanmoqda...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const progressPercent = (gameState.currentQuestion / gameState.totalQuestions) * 100;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title={`${module?.name} - Level ${level}`}
        showBack
        onBackPress={handleBack}
      />

      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <SimpleProgressBar
          progress={progressPercent}
          color={module?.primaryColor || Colors.progress.fill}
          height={6}
        />
      </View>

      <View style={styles.content}>
        <QuestionCard
          question={currentQuestion}
          questionNumber={gameState.currentQuestion}
          totalQuestions={gameState.totalQuestions}
        />

        <View style={styles.optionsContainer}>
          {currentQuestion.options?.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              index={index}
              selected={selectedAnswer === option}
              correct={option === currentQuestion.answer}
              showResult={showResult}
              onPress={() => handleAnswerSelect(option)}
            />
          ))}
        </View>

        {showResult && (
          <Animated.View
            entering={FadeIn.duration(300)}
            style={[
              styles.feedbackContainer,
              {
                backgroundColor: selectedAnswer === currentQuestion.answer
                  ? Colors.feedback.correct + '20'
                  : Colors.feedback.wrong + '20',
              },
            ]}
          >
            <Text style={styles.feedbackEmoji}>
              {selectedAnswer === currentQuestion.answer ? '🎉' : '😢'}
            </Text>
            <Text
              style={[
                styles.feedbackText,
                {
                  color:
                    selectedAnswer === currentQuestion.answer
                      ? Colors.feedback.correct
                      : Colors.feedback.wrong,
                },
              ]}
            >
              {selectedAnswer === currentQuestion.answer
                ? currentQuestion.feedback.correct
                : currentQuestion.feedback.wrong}
            </Text>
          </Animated.View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ui.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  optionsContainer: {
    marginTop: Spacing.lg,
  },
  feedbackContainer: {
    marginTop: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  feedbackEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  feedbackText: {
    ...Typography.body,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingTop: Spacing.lg,
  },
});

export default QuizScreen;
