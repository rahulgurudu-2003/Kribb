import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { shadows } from "@/constants/shadows";
import { spacing } from "@/constants/spacing";
import { typography } from "@/constants/typography";
import { useAuth, useSignUp } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeInUp, ZoomIn } from "react-native-reanimated";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isFirstNameFocused, setIsFirstNameFocused] = useState(false);
  const [isLastNameFocused, setIsLastNameFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isCodeFocused, setIsCodeFocused] = useState(false);

  const isLoading = fetchStatus === "fetching";

  if (signUp?.status === "complete" || isSignedIn) {
    return null;
  }

  const onSignUpPress = async () => {
    if (!firstName || !lastName || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const { error } = await signUp.password({
        emailAddress: email,
        password,
        firstName,
        lastName,
      });

      if (error) {
        alert(error.message);
        return;
      }

      if (!error) await signUp.verifications.sendEmailCode();
    } catch (err: any) {
      alert(err.message || "An error occurred during sign up");
    }
  };

  const onVerifyPress = async () => {
    if (!code) {
      alert("Please enter the verification code");
      return;
    }

    try {
      await signUp.verifications.verifyEmailCode({
        code,
      });

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: ({ decorateUrl }) => {
            const url = decorateUrl("/");
            router.replace(url as any);
          },
        });
      }
    } catch (err: any) {
      alert(err.message || "Invalid code");
    }
  };

  if (
    signUp?.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardContainer}
        >
          <StatusBar barStyle="dark-content" />
          <ScrollView
            contentContainerStyle={styles.scrollGrow}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
              <View style={styles.verificationContainer}>
                <Animated.View
                  entering={ZoomIn.duration(600).springify()}
                  style={styles.iconCircle}
                >
                  <Ionicons name="mail-open-outline" size={44} color={colors.secondary.gold} />
                </Animated.View>

                <Animated.Text
                  entering={FadeInDown.delay(100).duration(600)}
                  style={styles.titleText}
                >
                  Verify your account
                </Animated.Text>

                <Animated.Text
                  entering={FadeInDown.delay(200).duration(600)}
                  style={styles.subtitleText}
                >
                  We sent a verification code to{"\n"}
                  <Text style={styles.boldEmail}>{email}</Text>
                </Animated.Text>

                <Animated.View
                  entering={FadeInDown.delay(300).duration(600)}
                  style={styles.formContainer}
                >
                  <View
                    style={[
                      styles.inputContainer,
                      isCodeFocused && styles.inputContainerFocused,
                    ]}
                  >
                    <Ionicons
                      name="keypad-outline"
                      size={20}
                      color={isCodeFocused ? colors.secondary.gold : colors.neutral.textMuted}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter Verification Code"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="number-pad"
                      value={code}
                      onChangeText={setCode}
                      onFocus={() => setIsCodeFocused(true)}
                      onBlur={() => setIsCodeFocused(false)}
                    />
                  </View>

                  {errors?.fields?.code && (
                    <Animated.View entering={FadeInDown.duration(400)}>
                      <Text style={styles.errorText}>
                        {errors.fields.code.message}
                      </Text>
                    </Animated.View>
                  )}

                  <TouchableOpacity
                    onPress={onVerifyPress}
                    disabled={isLoading}
                    style={styles.primaryButton}
                    activeOpacity={0.8}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="white" />
                    ) : (
                      <Text style={styles.primaryButtonText}>Verify Code</Text>
                    )}
                  </TouchableOpacity>

                  <View style={styles.resendRow}>
                    <Text style={styles.resendText}>{"Didn't receive the code? "}</Text>
                    <TouchableOpacity onPress={() => signUp.verifications.sendEmailCode()}>
                      <Text style={styles.resendLink}>Resend Code</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardContainer}
      >
        <StatusBar barStyle="dark-content" />
        <ScrollView
          contentContainerStyle={styles.scrollGrow}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
            <ImageBackground
              source={require("../../assets/images/splash_villa.png")}
              style={styles.headerImage}
              resizeMode="cover"
            >
              <View style={styles.headerOverlay} />
            </ImageBackground>

          <Animated.View
            entering={FadeInUp.delay(250).duration(800).springify()}
            style={styles.formCard}
          >
            <Text style={styles.welcomeText}>Create Account</Text>
            <Text style={styles.loginSubtitle}>Find your dream home today!</Text>

            <View
              style={[
                styles.inputContainer,
                isFirstNameFocused && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={isFirstNameFocused ? colors.primary.dark : colors.neutral.textMuted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="First Name"
                placeholderTextColor="#9CA3AF"
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
                onFocus={() => setIsFirstNameFocused(true)}
                onBlur={() => setIsFirstNameFocused(false)}
              />
            </View>

            <View
              style={[
                styles.inputContainer,
                isLastNameFocused && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={isLastNameFocused ? colors.primary.dark : colors.neutral.textMuted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Last Name"
                placeholderTextColor="#9CA3AF"
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
                onFocus={() => setIsLastNameFocused(true)}
                onBlur={() => setIsLastNameFocused(false)}
              />
            </View>

            <View
              style={[
                styles.inputContainer,
                isEmailFocused && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="mail-outline"
                size={18}
                color={isEmailFocused ? colors.primary.dark : colors.neutral.textMuted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Email Address"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setIsEmailFocused(true)}
                onBlur={() => setIsEmailFocused(false)}
              />
            </View>
            {errors?.fields?.emailAddress && (
              <Animated.View entering={FadeInDown.duration(400)}>
                <Text style={styles.errorText}>
                  {errors.fields.emailAddress.message}
                </Text>
              </Animated.View>
            )}

            <View
              style={[
                styles.inputContainer,
                isPasswordFocused && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={isPasswordFocused ? colors.primary.dark : colors.neutral.textMuted}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={18}
                  color={colors.neutral.textMuted}
                />
              </TouchableOpacity>
            </View>
            {errors?.fields?.password && (
              <Animated.View entering={FadeInDown.duration(400)}>
                <Text style={styles.errorText}>
                  {errors.fields.password.message}
                </Text>
              </Animated.View>
            )}

            <TouchableOpacity
              onPress={onSignUpPress}
              disabled={isLoading}
              style={[styles.primaryButton, isLoading && styles.primaryButtonDisabled]}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.primaryButtonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Link href="/sign-in" asChild>
                <TouchableOpacity>
                  <Text style={styles.footerLinkText}>Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>

            <View nativeID="clerk-captcha" />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  keyboardContainer: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollGrow: {
    flexGrow: 1,
  },
  headerImage: {
    width: "100%",
    height: SCREEN_HEIGHT * 0.28,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 41, 66, 0.45)",
  },
  formCard: {
    flex: 1,
    backgroundColor: colors.neutral.white,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    marginTop: -radius.card,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    ...shadows.xl,
    minHeight: SCREEN_HEIGHT * 0.75,
  },
  welcomeText: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
    marginBottom: 4,
  },
  loginSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
    marginBottom: spacing.xxl,
  },
  rowInputsContainer: {
    flexDirection: "row",
    gap: spacing.md,
    width: "100%",
    marginBottom: 0,
  },
  halfWidthInputWrapper: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.neutral.borderDark,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    backgroundColor: "#F8FAFC",
    marginBottom: spacing.md,
    elevation: 1,
  },
  inputContainerFocused: {
    borderColor: colors.secondary.gold,
    backgroundColor: colors.neutral.white,
    shadowColor: colors.secondary.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  inputIcon: {
    marginRight: spacing.sm,
  },
  textInput: {
    flex: 1,
    fontSize: typography.sizes.sm + 1,
    color: colors.primary.dark,
    fontWeight: typography.weights.medium,
    padding: 0,
  },
  eyeButton: {
    padding: spacing.xs,
  },
  primaryButton: {
    backgroundColor: colors.primary.dark,
    borderRadius: radius.md,
    paddingVertical: spacing.md + 2,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.md,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: colors.neutral.white,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.xs,
    marginBottom: spacing.xxl,
  },
  footerText: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
  },
  footerLinkText: {
    fontSize: typography.sizes.sm,
    color: colors.primary.dark,
    fontWeight: typography.weights.bold,
  },
  errorText: {
    color: colors.semantic.error,
    fontSize: typography.sizes.xs,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
    fontWeight: typography.weights.medium,
  },
  verificationContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.neutral.background,
    paddingVertical: spacing.giant,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.secondary.goldSoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.xl,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: "rgba(197, 168, 128, 0.2)",
  },
  titleText: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  subtitleText: {
    fontSize: typography.sizes.sm + 1,
    color: colors.neutral.textMuted,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: spacing.giant,
  },
  boldEmail: {
    color: colors.primary.dark,
    fontWeight: typography.weights.bold,
  },
  formContainer: {
    width: "100%",
  },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.md,
  },
  resendText: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
  },
  resendLink: {
    fontSize: typography.sizes.sm,
    color: colors.secondary.gold,
    fontWeight: typography.weights.bold,
  },
});
