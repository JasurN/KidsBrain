import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Header, Button, QuestionCard, OptionButton } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { useProgressStore, useBadgeStore } from '../../store';
import { RootStackParamList, Question, GameState } from '../../types';

// Sample daily challenge questions
const sampleDailyQuestions: Question[] = [
  {
    id: 'd1',
    moduleId: 'matematika',
    level: 1,
    type: 'multiple_choice',
    question: '5 + 3 = ?',
    options: [6, 7, 8, 9],
    answer: 8,
    feedback: { correct: "To'g'ri!", wrong: "Xato, 5 + 3 = 8" },
    points: 3,
  },
  {
    id: 'd2',
    moduleId: 'savodxonlik',
    level: 1,
    type: 'multiple_choice',
    question: "Qaysi harf unli?",
    options: ['B', 'A', 'K', 'L'],
    answer: 'A',
    feedback: { correct: "To'g'ri!", wrong: "Xato, A - unli harf" },
    points: 3,
  },
  {
    id: 'd3',
    moduleId: 'mantiq',
    level: 1,
    type: 'multiple_choice',
    question: 'Ketma-ketlikni davom ettiring: 2, 4, 6, ?',
    options: [7, 8, 9, 10],
    answer: 8,
    feedback: { correct: "To'g'ri!", wrong: "Xato, javob 8" },
    points: 3,
  },
  {
    id: 'd4',
    moduleId: 'it',
    level: 1,
    type: 'multiple_choice',
    question: "Kompyuterda yozish uchun nima kerak?",
    options: ['Sichqoncha', 'Klaviatura', 'Monitor', 'Printer'],
    answer: 'Klaviatura',
    feedback: { correct: "To'g'ri!", wrong: "Xato, klaviatura kerak" },
    points: 3,
  },
  {
    id: 'd5',
    moduleId: 'robotics',
    level: 1,
    type: 'multiple_choice',
    question: "Robot qanday harakat qiladi?",
    options: ['O\'zi', 'Dastur bilan', 'Shamol bilan', 'Suv bilan'],
    answer: 'Dastur bilan',
    feedback: { correct: "To'g'ri!", wrong: "Xato, robot dastur bilan harakat qiladi" },
    points: 3,
  },
];

type NavigationProp = StackNavigationProp<RootStackParamList>;

const DailyChallengeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { updateDailyStreak, addScore } = useProgressStore();

  const [questions] = useState<Question[]>(sampleDailyQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    currentQuestion: 1,
    totalQuestions: sampleDailyQuestions.length,
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    timeSpent: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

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
      addScore(currentQuestion.moduleId, currentQuestion.points);
    }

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
        // Challenge complete
        updateDailyStreak();
        navigation.navigate('Result', {
          gameState: {
            ...gameState,
            score: isCorrect ? gameState.score + currentQuestion.points : gameState.score,
            correctAnswers: isCorrect ? gameState.correctAnswers + 1 : gameState.correctAnswers,
            wrongAnswers: isCorrect ? gameState.wrongAnswers : gameState.wrongAnswers + 1,
          },
          moduleId: 'matematika',
        });
      }
    }, 1500);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.button.primary} />
          <Text style={styles.loadingText}>Savollar yuklanmoqda...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Bugungi Mini-Test"
        showBack
        onBackPress={handleBack}
      />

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

export default DailyChallengeScreen;
