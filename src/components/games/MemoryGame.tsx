import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';

interface Card {
  id: string;
  content: string;
  pairId: string;
}

interface MemoryGameProps {
  cards: Card[];
  onComplete: (moves: number) => void;
  moduleColor?: string;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({
  cards,
  onComplete,
  moduleColor = Colors.button.primary,
}) => {
  const [shuffledCards, setShuffledCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Shuffle cards on mount
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
  }, [cards]);

  useEffect(() => {
    // Check for match when two cards are flipped
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      setMoves((m) => m + 1);

      const [first, second] = flippedIndices;
      const firstCard = shuffledCards[first];
      const secondCard = shuffledCards[second];

      if (firstCard.pairId === secondCard.pairId) {
        // Match found
        setMatchedPairs((prev) => [...prev, firstCard.pairId]);
        setFlippedIndices([]);
        setIsChecking(false);

        // Check if game is complete
        if (matchedPairs.length + 1 === cards.length / 2) {
          onComplete(moves + 1);
        }
      } else {
        // No match - flip back after delay
        setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [flippedIndices]);

  const handleCardPress = (index: number) => {
    if (isChecking) return;
    if (flippedIndices.includes(index)) return;
    if (matchedPairs.includes(shuffledCards[index].pairId)) return;

    setFlippedIndices((prev) => [...prev, index]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <Text style={styles.statText}>Moves: {moves}</Text>
        <Text style={styles.statText}>
          Pairs: {matchedPairs.length}/{cards.length / 2}
        </Text>
      </View>

      <View style={styles.grid}>
        {shuffledCards.map((card, index) => {
          const isFlipped =
            flippedIndices.includes(index) ||
            matchedPairs.includes(card.pairId);

          return (
            <MemoryCard
              key={card.id}
              card={card}
              isFlipped={isFlipped}
              isMatched={matchedPairs.includes(card.pairId)}
              onPress={() => handleCardPress(index)}
              moduleColor={moduleColor}
            />
          );
        })}
      </View>
    </View>
  );
};

// Individual memory card with flip animation
const MemoryCard: React.FC<{
  card: Card;
  isFlipped: boolean;
  isMatched: boolean;
  onPress: () => void;
  moduleColor: string;
}> = ({ card, isFlipped, isMatched, onPress, moduleColor }) => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withTiming(isFlipped ? 180 : 0, { duration: 300 });
  }, [isFlipped]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      rotation.value,
      [0, 180],
      [0, 180],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      rotation.value,
      [0, 180],
      [180, 360],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isFlipped}
      activeOpacity={0.8}
      style={styles.cardContainer}
    >
      {/* Back of card (hidden content) */}
      <Animated.View
        style={[
          styles.card,
          { backgroundColor: moduleColor },
          frontAnimatedStyle,
        ]}
      >
        <Text style={styles.cardBack}>?</Text>
      </Animated.View>

      {/* Front of card (content) */}
      <Animated.View
        style={[
          styles.card,
          styles.cardFront,
          isMatched && styles.cardMatched,
          backAnimatedStyle,
        ]}
      >
        <Text style={styles.cardContent}>{card.content}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  statText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  cardContainer: {
    width: 70,
    height: 70,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  cardFront: {
    backgroundColor: Colors.ui.card,
    borderWidth: 2,
    borderColor: Colors.progress.track,
  },
  cardMatched: {
    backgroundColor: Colors.feedback.correct,
    borderColor: Colors.feedback.correct,
  },
  cardBack: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text.white,
  },
  cardContent: {
    fontSize: 24,
  },
});

export default MemoryGame;
