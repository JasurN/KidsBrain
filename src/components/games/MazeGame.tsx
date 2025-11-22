import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';

interface Position {
  row: number;
  col: number;
}

interface MazeGameProps {
  maze: number[][]; // 0 = path, 1 = wall, 2 = start, 3 = end
  onComplete: (moves: number) => void;
  moduleColor?: string;
}

export const MazeGame: React.FC<MazeGameProps> = ({
  maze,
  onComplete,
  moduleColor = Colors.modules.robotics.primary,
}) => {
  const [playerPos, setPlayerPos] = useState<Position>(() => {
    // Find start position
    for (let row = 0; row < maze.length; row++) {
      for (let col = 0; col < maze[row].length; col++) {
        if (maze[row][col] === 2) return { row, col };
      }
    }
    return { row: 0, col: 0 };
  });

  const [moves, setMoves] = useState(0);
  const [completed, setCompleted] = useState(false);

  const movePlayer = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (completed) return;

    let newRow = playerPos.row;
    let newCol = playerPos.col;

    switch (direction) {
      case 'up':
        newRow--;
        break;
      case 'down':
        newRow++;
        break;
      case 'left':
        newCol--;
        break;
      case 'right':
        newCol++;
        break;
    }

    // Check bounds
    if (
      newRow < 0 ||
      newRow >= maze.length ||
      newCol < 0 ||
      newCol >= maze[0].length
    ) {
      return;
    }

    // Check for wall
    if (maze[newRow][newCol] === 1) {
      return;
    }

    setPlayerPos({ row: newRow, col: newCol });
    setMoves((m) => m + 1);

    // Check for end
    if (maze[newRow][newCol] === 3) {
      setCompleted(true);
      onComplete(moves + 1);
    }
  };

  const cellSize = 30;

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <Text style={styles.statText}>Moves: {moves}</Text>
        {completed && (
          <Text style={[styles.statText, { color: Colors.feedback.correct }]}>
            Tugadi!
          </Text>
        )}
      </View>

      {/* Maze Grid */}
      <View style={styles.mazeContainer}>
        {maze.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.mazeRow}>
            {row.map((cell, colIndex) => (
              <View
                key={`${rowIndex}-${colIndex}`}
                style={[
                  styles.cell,
                  { width: cellSize, height: cellSize },
                  cell === 1 && styles.wall,
                  cell === 2 && styles.start,
                  cell === 3 && styles.end,
                ]}
              >
                {playerPos.row === rowIndex && playerPos.col === colIndex && (
                  <Animated.View
                    style={[styles.player, { backgroundColor: moduleColor }]}
                  >
                    <Text style={styles.playerIcon}>🤖</Text>
                  </Animated.View>
                )}
                {cell === 3 && playerPos.row !== rowIndex && playerPos.col !== colIndex && (
                  <Text style={styles.endIcon}>🎯</Text>
                )}
              </View>
            ))}
          </View>
        ))}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <View style={styles.controlRow}>
          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: moduleColor }]}
            onPress={() => movePlayer('up')}
          >
            <Text style={styles.controlText}>↑</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.controlRow}>
          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: moduleColor }]}
            onPress={() => movePlayer('left')}
          >
            <Text style={styles.controlText}>←</Text>
          </TouchableOpacity>
          <View style={styles.controlSpacer} />
          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: moduleColor }]}
            onPress={() => movePlayer('right')}
          >
            <Text style={styles.controlText}>→</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.controlRow}>
          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: moduleColor }]}
            onPress={() => movePlayer('down')}
          >
            <Text style={styles.controlText}>↓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: Spacing.lg,
  },
  statText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  mazeContainer: {
    backgroundColor: Colors.ui.backgroundSecondary,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    ...Shadows.small,
  },
  mazeRow: {
    flexDirection: 'row',
  },
  cell: {
    borderWidth: 0.5,
    borderColor: Colors.progress.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wall: {
    backgroundColor: Colors.text.secondary,
  },
  start: {
    backgroundColor: Colors.feedback.correct + '40',
  },
  end: {
    backgroundColor: Colors.modules.savodxonlik.primary + '40',
  },
  player: {
    width: '80%',
    height: '80%',
    borderRadius: BorderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerIcon: {
    fontSize: 14,
  },
  endIcon: {
    fontSize: 14,
  },
  controls: {
    marginTop: Spacing.xl,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: Spacing.xs,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  controlSpacer: {
    width: 50,
    marginHorizontal: Spacing.xs,
  },
  controlText: {
    fontSize: 24,
    color: Colors.text.white,
    fontWeight: '700',
  },
});

export default MazeGame;
