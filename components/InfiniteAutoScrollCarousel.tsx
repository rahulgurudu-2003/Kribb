import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp, I18nManager } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useFrameCallback,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const IS_RTL = I18nManager.isRTL;

interface InfiniteAutoScrollCarouselProps<T> {
  data: T[];
  renderItem: (info: { item: T; index: number }) => React.ReactNode;
  itemWidth: number;
  speed?: number;
  containerStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

function InfiniteAutoScrollCarousel<T>({
  data,
  renderItem,
  itemWidth,
  speed = 0.5,
  containerStyle,
  contentContainerStyle,
}: InfiniteAutoScrollCarouselProps<T>) {
  const singleCopyWidth = data.length * itemWidth;
  const scrollX = useSharedValue(singleCopyWidth || 0);
  const isDragging = useSharedValue(false);
  const isInMomentum = useSharedValue(false);
  const momentumVel = useSharedValue(0);
  const dragStartX = useSharedValue(singleCopyWidth || 0);

  const MOMENTUM_DECAY = 0.92;
  const MOMENTUM_THRESHOLD = 0.4;
  const VELOCITY_SCALE = 0.3;

  useFrameCallback(() => {
    if (data.length === 0) return;
    if (isDragging.value) return;
    let next: number;
    if (isInMomentum.value) {
      if (Math.abs(momentumVel.value) < MOMENTUM_THRESHOLD) {
        isInMomentum.value = false;
        momentumVel.value = 0;
        return;
      }
      next = scrollX.value + momentumVel.value;
      momentumVel.value *= MOMENTUM_DECAY;
    } else {
      next = scrollX.value + speed;
    }
    if (next >= singleCopyWidth * 2) next -= singleCopyWidth;
    else if (next < singleCopyWidth) next += singleCopyWidth;
    scrollX.value = next;
  });

  const animatedStyle = useAnimatedStyle(() => {
    if (data.length === 0) return {};
    return {
      transform: [{ translateX: IS_RTL ? scrollX.value : -scrollX.value }],
    };
  });

  const panGesture = Gesture.Pan()
    .minDistance(8)
    .activeOffsetX([-8, 8])
    .failOffsetY([-12, 12])
    .onStart(() => {
      if (data.length === 0) return;
      isDragging.value = true;
      isInMomentum.value = false;
      momentumVel.value = 0;
      dragStartX.value = scrollX.value;
    })
    .onUpdate((e) => {
      if (data.length === 0) return;
      let next = dragStartX.value + (IS_RTL ? e.translationX : -e.translationX);
      if (next >= singleCopyWidth * 2) {
        next -= singleCopyWidth;
        dragStartX.value -= singleCopyWidth;
      } else if (next < singleCopyWidth) {
        next += singleCopyWidth;
        dragStartX.value += singleCopyWidth;
      }
      scrollX.value = next;
    })
    .onEnd((e) => {
      if (data.length === 0) return;
      isDragging.value = false;
      const vel = (IS_RTL ? e.velocityX : -e.velocityX) * VELOCITY_SCALE;
      if (Math.abs(vel) > MOMENTUM_THRESHOLD) {
        momentumVel.value = vel;
        isInMomentum.value = true;
      }
    })
    .onFinalize(() => {
      isDragging.value = false;
    });

  if (data.length === 0) return null;

  const tripled = [...data, ...data, ...data];

  return (
    <GestureDetector gesture={Gesture.Simultaneous(panGesture, Gesture.Native())}>
      <View style={[styles.container, containerStyle]}>
        <Animated.View
          style={[styles.row, contentContainerStyle, animatedStyle]}
        >
          {tripled.map((item, index) => (
            <View key={index} style={{ width: itemWidth }}>
              {renderItem({ item, index: index % data.length })}
            </View>
          ))}
        </Animated.View>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
  },
});

export default InfiniteAutoScrollCarousel;
