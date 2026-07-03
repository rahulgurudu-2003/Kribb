import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSavedProperty } from "@/hooks/useSavedProperty";
import { formatPrice } from "@/lib/utils";
import { Property } from "@/types";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { spacing } from "@/constants/spacing";
import { shadows } from "@/constants/shadows";
import { typography } from "@/constants/typography";

export default function FeaturedCard({ property }: { property: Property }) {
  const router = useRouter();
  const { isSaved, saveLoading, toggleSave } = useSavedProperty(property.id);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      className="w-80 mr-1 bg-white"
      style={[
        styles.cardContainer,
        { opacity: property.is_sold ? 0.75 : 1 }
      ]}
      onPress={() => router.push(`/(root)/property/${property.id}` as any)}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={
            property.images && property.images.length > 0 && property.images[0]
              ? { uri: property.images[0] }
              : { uri: "https://placehold.co/600x400/png?text=No+Image" }
          }
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.typeBadge}>
          <Text style={styles.typeBadgeText}>
            {property.type}
          </Text>
        </View>

        <TouchableOpacity
          onPress={toggleSave}
          disabled={saveLoading}
          style={styles.favoriteButton}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isSaved ? "heart" : "heart-outline"}
            size={18}
            color={isSaved ? colors.semantic.error : colors.neutral.textLight}
          />
        </TouchableOpacity>

        {property.is_sold && (
          <View style={styles.soldBadge}>
            <Text style={styles.soldText}>Sold</Text>
          </View>
        )}
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {property.title}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={colors.neutral.textMuted} />
          <Text style={styles.locationText} numberOfLines={1}>
            {property.address}, {property.city}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            {formatPrice(property.price)}
          </Text>

          <View style={styles.specsContainer}>
            <View style={styles.specItem}>
              <Ionicons name="bed-outline" size={13} color={colors.neutral.textLight} />
              <Text style={styles.specText}>{property.bedrooms}</Text>
            </View>
            <View style={styles.specItem}>
              <Ionicons name="water-outline" size={13} color={colors.neutral.textLight} />
              <Text style={styles.specText}>{property.bathrooms}</Text>
            </View>
            <View style={styles.specItem}>
              <Ionicons name="expand-outline" size={12} color={colors.neutral.textLight} />
              <Text style={styles.specText}>{property.area_sqft}ft²</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: radius.card,
    backgroundColor: colors.neutral.white,
    ...shadows.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  imageWrapper: {
    width: "100%",
    height: 170,
    borderTopLeftRadius: radius.card - 1,
    borderTopRightRadius: radius.card - 1,
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  typeBadge: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    ...shadows.sm,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: colors.primary.dark,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  favoriteButton: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.neutral.white,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.sm,
  },
  soldBadge: {
    position: "absolute",
    bottom: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.semantic.error,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  soldText: {
    color: colors.neutral.white,
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  contentContainer: {
    padding: spacing.md + 2,
  },
  title: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.neutral.textDark,
    marginBottom: spacing.xs,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: spacing.md,
  },
  locationText: {
    fontSize: typography.sizes.xs,
    color: colors.neutral.textMuted,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  price: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.extrabold,
    color: "#0D9488",
    flex: 1,
  },
  specsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  specItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  specText: {
    fontSize: typography.sizes.xs - 1,
    color: colors.neutral.textLight,
    fontWeight: typography.weights.medium,
  },
});
