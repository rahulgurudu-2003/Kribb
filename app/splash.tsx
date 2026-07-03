import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashHeader from "@/components/splash/SplashHeader";
import SplashHero from "@/components/splash/SplashHero";
import SplashLoader from "@/components/splash/SplashLoader";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

export default function Splash() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [loaderFinished, setLoaderFinished] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.97)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2400,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setLoaderFinished(true);
      }
    });
  }, [fadeAnim, scaleAnim, progressAnim]);

  useEffect(() => {
    if (loaderFinished && isLoaded) {
      if (isSignedIn) {
        router.replace("/(root)/(tabs)");
      } else {
        router.replace("/sign-in");
      }
    }
  }, [loaderFinished, isLoaded, isSignedIn, router]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.neutral.background} />
      <View style={styles.mainContainer}>
        <SplashHeader />
        <SplashHero opacity={fadeAnim} scale={scaleAnim} />
        <SplashLoader progressWidth={progressWidth} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  mainContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.xxxl,
  },
});
