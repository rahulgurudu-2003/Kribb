import React from "react";
import { Animated, Image, StyleSheet } from "react-native";
import { radius } from "@/constants/radius";
import { shadows } from "@/constants/shadows";
import { spacing } from "@/constants/spacing";

interface SplashHeroProps {
  opacity: Animated.Value;
  scale: Animated.Value;
}

export default function SplashHero({ opacity, scale }: SplashHeroProps) {
  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Image
        source={require("../../assets/images/splash_villa.png")}
        style={styles.image}
        resizeMode="cover"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "88%",
    aspectRatio: 1,
    borderRadius: radius.image,
    backgroundColor: "transparent",
    ...shadows.xl,
    marginVertical: spacing.xl,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: radius.image,
  },
});
