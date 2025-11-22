import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';

interface DragItem {
  id: string;
  content: string;
  correctZone: string;
}

interface DropZone {
  id: string;
  label: string;
}

interface DragDropGameProps {
  items: DragItem[];
  zones: DropZone[];
  onComplete: (correct: boolean) => void;
  moduleColor?: string;
}

export const DragDropGame: React.FC<DragDropGameProps> = ({
  items,
  zones,
  onComplete,
  moduleColor = Colors.button.primary,
}) => {
  const [placedItems, setPlacedItems] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const handleDrop = (itemId: string, zoneId: string) => {
    const newPlacedItems = { ...placedItems, [itemId]: zoneId };
    setPlacedItems(newPlacedItems);

    // Check if all items are placed
    if (Object.keys(newPlacedItems).length === items.length) {
      const allCorrect = items.every(
        (item) => newPlacedItems[item.id] === item.correctZone
      );
      setCompleted(true);
      onComplete(allCorrect);
    }
  };

  return (
    <View style={styles.container}>
      {/* Drop Zones */}
      <View style={styles.zonesContainer}>
        {zones.map((zone) => (
          <View key={zone.id} style={styles.dropZone}>
            <Text style={styles.zoneLabel}>{zone.label}</Text>
            <View style={styles.zoneArea}>
              {items
                .filter((item) => placedItems[item.id] === zone.id)
                .map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.placedItem,
                      { backgroundColor: moduleColor },
                    ]}
                  >
                    <Text style={styles.itemText}>{item.content}</Text>
                  </View>
                ))}
            </View>
          </View>
        ))}
      </View>

      {/* Draggable Items */}
      <View style={styles.itemsContainer}>
        {items
          .filter((item) => !placedItems[item.id])
          .map((item) => (
            <DraggableItem
              key={item.id}
              item={item}
              zones={zones}
              onDrop={handleDrop}
              moduleColor={moduleColor}
            />
          ))}
      </View>
    </View>
  );
};

// Individual draggable item component
const DraggableItem: React.FC<{
  item: DragItem;
  zones: DropZone[];
  onDrop: (itemId: string, zoneId: string) => void;
  moduleColor: string;
}> = ({ item, zones, onDrop, moduleColor }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const zIndex = useSharedValue(1);

  const gesture = Gesture.Pan()
    .onStart(() => {
      scale.value = withSpring(1.1);
      zIndex.value = 100;
    })
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      scale.value = withSpring(1);
      zIndex.value = 1;

      // Simple drop logic - would need proper hit testing in production
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);

      // For demo, randomly assign to first zone
      if (zones.length > 0) {
        runOnJS(onDrop)(item.id, zones[0].id);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    zIndex: zIndex.value,
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[
          styles.draggableItem,
          { backgroundColor: moduleColor },
          animatedStyle,
        ]}
      >
        <Text style={styles.itemText}>{item.content}</Text>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
  },
  zonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.xl,
  },
  dropZone: {
    flex: 1,
    marginHorizontal: Spacing.xs,
  },
  zoneLabel: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  zoneArea: {
    minHeight: 100,
    backgroundColor: Colors.ui.backgroundSecondary,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.progress.track,
    padding: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  draggableItem: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    ...Shadows.small,
  },
  placedItem: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginVertical: Spacing.xs,
  },
  itemText: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.white,
  },
});

export default DragDropGame;
