import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";

export default function SplashHeader() {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.logoContainer}>
        <View style={styles.roofStack}>
          <Animated.View
            entering={FadeInUp.duration(700).delay(100).springify().damping(12)}
            style={styles.outerRoof}
          />
          <Animated.View
            entering={FadeInUp.duration(700).delay(250).springify().damping(12)}
            style={styles.innerRoof}
          />
        </View>

        <View style={styles.windowGrid}>
          {[0, 1, 2, 3].map((index) => (
            <Animated.View
              key={index}
              entering={ZoomIn.duration(350).delay(400 + index * 80)}
              style={styles.windowPixel}
            />
          ))}
        </View>
      </View>

      <Animated.Text
        entering={FadeInUp.duration(850).delay(550).springify().damping(14)}
        style={styles.brandName}
      >
        Turotrail
      </Animated.Text>

      <Animated.Text
        entering={FadeInUp.duration(850).delay(800)}
        style={styles.tagline}
      >
        Find your perfect place.
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  logoContainer: {
    width: 80,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  roofStack: {
    width: 60,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  outerRoof: {
    position: "absolute",
    width: 44,
    height: 44,
    borderTopWidth: 5,
    borderLeftWidth: 5,
    borderColor: colors.primary.dark,
    transform: [{ rotate: "45deg" }],
    borderTopLeftRadius: 3,
  },
  innerRoof: {
    position: "absolute",
    width: 26,
    height: 26,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: colors.secondary.gold,
    transform: [{ rotate: "45deg" }],
    borderTopLeftRadius: 1.5,
  },
  windowGrid: {
    marginTop: 6,
    width: 14,
    height: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
    justifyContent: "center",
    alignContent: "center",
  },
  windowPixel: {
    width: 5,
    height: 5,
    backgroundColor: colors.secondary.gold,
    borderRadius: 0.5,
  },
  brandName: {
    fontSize: typography.sizes.xxl + 8,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  tagline: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
    fontWeight: typography.weights.medium,
    letterSpacing: 0.5,
  },
});
