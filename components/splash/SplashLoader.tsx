import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";
import { typography } from "@/constants/typography";

interface SplashLoaderProps {
  progressWidth: Animated.AnimatedInterpolation<string | number>;
}

export default function SplashLoader({ progressWidth }: SplashLoaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Preparing your experience</Text>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: progressWidth,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    marginVertical: spacing.lg,
  },
  text: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.neutral.textMuted,
    marginBottom: spacing.md,
    letterSpacing: 0.5,
  },
  track: {
    width: "70%",
    height: 3,
    backgroundColor: colors.neutral.border,
    borderRadius: radius.full,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.secondary.gold,
    borderRadius: radius.full,
  },
});
