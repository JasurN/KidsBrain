import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  SlideInRight,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Question } from '../../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
}) => {
  return (
    <Animated.View
      entering={SlideInRight.duration(300)}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.counter}>
          Savol {questionNumber}/{totalQuestions}
        </Text>
        <View style={styles.pointsBadge}>
          <Text style={styles.points}>+{question.points}</Text>
        </View>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{question.question}</Text>
      </View>

      {question.media?.image && (
        <View style={styles.mediaContainer}>
          {/* Image placeholder - would use actual Image component */}
          <View style={styles.imagePlaceholder}>
            <Text style={styles.mediaIcon}>🖼️</Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
};

// Multiple choice option component
interface OptionProps {
  option: string | number;
  index: number;
  selected: boolean;
  correct?: boolean;
  showResult: boolean;
  onPress: () => void;
}

export const OptionButton: React.FC<OptionProps> = ({
  option,
  index,
  selected,
  correct,
  showResult,
  onPress,
}) => {
  const optionLabels = ['A', 'B', 'C', 'D'];

  const getBackgroundColor = () => {
    if (!showResult) {
      return selected ? Colors.feedback.selected : Colors.ui.card;
    }
    if (correct) return Colors.feedback.correct;
    if (selected && !correct) return Colors.feedback.wrong;
    return Colors.ui.card;
  };

  return (
    <Animated.View entering={FadeIn.delay(index * 100)}>
      <View
        style={[
          styles.optionButton,
          { backgroundColor: getBackgroundColor() },
          selected && !showResult && styles.optionSelected,
        ]}
        onTouchEnd={onPress}
      >
        <View style={styles.optionLabel}>
          <Text style={styles.optionLabelText}>{optionLabels[index]}</Text>
        </View>
        <Text style={styles.optionText}>{option}</Text>
        {showResult && correct && (
          <Text style={styles.resultIcon}>✓</Text>
        )}
        {showResult && selected && !correct && (
          <Text style={styles.resultIcon}>✗</Text>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  counter: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  pointsBadge: {
    backgroundColor: Colors.modules.matematika.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  points: {
    ...Typography.label,
    color: Colors.text.white,
    fontWeight: '700',
  },
  questionContainer: {
    marginBottom: Spacing.md,
  },
  questionText: {
    ...Typography.bodyLarge,
    color: Colors.text.primary,
    lineHeight: 28,
  },
  mediaContainer: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  imagePlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: Colors.ui.backgroundSecondary,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaIcon: {
    fontSize: 40,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.small,
  },
  optionSelected: {
    borderColor: Colors.feedback.border,
  },
  optionLabel: {
    width: 30,
    height: 30,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.ui.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  optionLabelText: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  optionText: {
    ...Typography.body,
    color: Colors.text.primary,
    flex: 1,
  },
  resultIcon: {
    fontSize: 20,
    fontWeight: '700',
  },
});

export default QuestionCard;
