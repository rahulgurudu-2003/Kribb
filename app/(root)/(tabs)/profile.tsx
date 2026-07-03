import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { shadows } from "@/constants/shadows";
import { spacing } from "@/constants/spacing";
import { typography } from "@/constants/typography";
import { useUserStore } from "@/store/userStore";
import { useAuth, useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { user, isLoaded } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const isAdmin = useUserStore((state) => state.isAdmin);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleUpdateProfileImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow access to your photo library to update your profile picture."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true,
      });

      if (result.canceled) return;
      setIsUpdating(true);

      const base64Image = result.assets[0].base64;
      const uri = result.assets[0].uri;
      const filename = uri.split("/").pop() || "profile.jpg";
      const match = /\.(\w+)$/.exec(filename);
      const mimeType = match ? `image/${match[1]}` : "image/jpeg";
      const dataUrl = `data:${mimeType};base64,${base64Image}`;

      await user?.setProfileImage({ file: dataUrl });
      Alert.alert("Success", "Profile picture updated successfully!");
    } catch (error) {
      console.error("Error updating profile image:", error);
      Alert.alert("Error", "Failed to update profile picture. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isLoaded || !user) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.headerBanner}>
          <View style={styles.bannerDecorCircle1} />
          <View style={styles.bannerDecorCircle2} />
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: user.imageUrl }} style={styles.avatarImage} />
            <TouchableOpacity
              onPress={handleUpdateProfileImage}
              disabled={isUpdating}
              style={styles.cameraButton}
              activeOpacity={0.8}
            >
              {isUpdating ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Ionicons name="camera" size={16} color="white" />
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.userNameText}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.userEmailText}>
            {user.emailAddresses[0].emailAddress}
          </Text>

          <View style={styles.badgeRow}>
            <View style={[styles.roleBadge, isAdmin ? styles.roleBadgeAdmin : styles.roleBadgeUser]}>
              <Ionicons
                name={isAdmin ? "shield-checkmark" : "person"}
                size={12}
                color={isAdmin ? colors.secondary.gold : colors.primary.accent}
                style={{ marginRight: 4 }}
              />
              <Text style={[styles.roleBadgeText, isAdmin ? styles.roleBadgeTextAdmin : styles.roleBadgeTextUser]}>
                {isAdmin ? "Administrator" : "Standard Account"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.menuContainer}>
          <Text style={styles.sectionHeader}>Account Settings</Text>
          <MenuItem
            icon="heart-outline"
            iconColor={colors.primary.accent}
            iconBg={colors.primary.soft}
            label="Saved Properties"
            onPress={() => router.push("/(root)/(tabs)/saved")}
          />
          <MenuItem
            icon="notifications-outline"
            iconColor="#D97706"
            iconBg="#FEF3C7"
            label="Notifications"
            onPress={() => Alert.alert("Coming Soon", "Notifications coming soon!")}
          />
          <MenuItem
            icon="settings-outline"
            iconColor="#4B5563"
            iconBg="#F3F4F6"
            label="Settings"
            onPress={() => Alert.alert("Coming Soon", "Settings coming soon!")}
          />

          <Text style={[styles.sectionHeader, { marginTop: spacing.lg }]}>Support & Info</Text>
          <MenuItem
            icon="help-circle-outline"
            iconColor="#10B981"
            iconBg="#D1FAE5"
            label="Help & Support"
            onPress={() =>
              Linking.openURL(
                "mailto:rahulgurudu2001@gmail.com?subject=Help%20%26%20Support%20-%20Kribb%20App"
              )
            }
          />
          <MenuItem
            icon="document-text-outline"
            iconColor="#6366F1"
            iconBg="#E0E7FF"
            label="Privacy Policy"
            onPress={() => Alert.alert("Coming Soon", "Privacy Policy coming soon!")}
          />
        </View>

        <View style={styles.logoutWrapper}>
          <TouchableOpacity
            onPress={handleSignOut}
            style={styles.logoutButton}
            activeOpacity={0.85}
          >
            <Ionicons name="log-out-outline" size={20} color={colors.semantic.error} />
            <Text style={styles.logoutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.versionText}>Version 1.0.0</Text>
        <Text style={styles.copyrightText}>Patent & Copyright © 2025 - 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  iconColor,
  iconBg,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  label: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.menuItem}
      activeOpacity={0.7}
    >
      <View style={[styles.menuIconContainer, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={styles.menuItemText}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={colors.neutral.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    alignItems: "center",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerBanner: {
    height: 140,
    backgroundColor: colors.primary.dark,
    position: "relative",
    overflow: "hidden",
  },
  bannerDecorCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    top: -80,
    left: -50,
  },
  bannerDecorCircle2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    bottom: -40,
    right: -20,
  },
  profileCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: radius.card,
    marginHorizontal: spacing.lg,
    marginTop: -50,
    paddingTop: 60,
    paddingBottom: spacing.lg,
    alignItems: "center",
    ...shadows.lg,
  },
  avatarContainer: {
    position: "absolute",
    top: -50,
    alignSelf: "center",
    ...shadows.md,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: colors.neutral.white,
  },
  cameraButton: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: colors.secondary.gold,
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.neutral.white,
  },
  userNameText: {
    fontSize: typography.sizes.lg + 2,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
  },
  userEmailText: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: "row",
    marginTop: spacing.md,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  roleBadgeAdmin: {
    backgroundColor: colors.secondary.goldSoft,
    borderWidth: 1,
    borderColor: "rgba(197, 168, 128, 0.3)",
  },
  roleBadgeUser: {
    backgroundColor: colors.primary.soft,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.15)",
  },
  roleBadgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  roleBadgeTextAdmin: {
    color: colors.secondary.gold,
  },
  roleBadgeTextUser: {
    color: colors.primary.accent,
  },
  menuContainer: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionHeader: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.md,
    opacity: 0.8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.neutral.white,
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  menuIconContainer: {
    width: 38,
    height: 38,
    borderRadius: radius.md - 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  menuItemText: {
    flex: 1,
    fontSize: typography.sizes.sm + 1,
    fontWeight: typography.weights.medium,
    color: colors.primary.dark,
  },
  logoutWrapper: {
    marginTop: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.semantic.errorBg,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.15)",
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  logoutButtonText: {
    color: colors.semantic.error,
    fontSize: typography.sizes.sm + 1,
    fontWeight: typography.weights.bold,
  },
  versionText: {
    textAlign: "center",
    color: colors.neutral.textMuted,
    fontSize: typography.sizes.xs,
    marginTop: spacing.xxl,
  },
  copyrightText: {
    textAlign: "center",
    color: colors.neutral.textMuted,
    fontSize: typography.sizes.xs - 1,
    marginTop: 4,
  },
});
