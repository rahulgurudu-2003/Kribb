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

export default function PropertyCard({
  property,
  onUnsave,
  showSave = true,
  isSaved: initialIsSaved = true,
}: {
  property: Property;
  onUnsave?: () => void;
  showSave?: boolean;
  isSaved?: boolean;
}) {
  const router = useRouter();
  const { isSaved, saveLoading, toggleSave } = useSavedProperty(
    property.id,
    onUnsave
  );

  return (
    <TouchableOpacity
      activeOpacity={0.9}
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

        {showSave && (
          <TouchableOpacity
            onPress={toggleSave}
            disabled={saveLoading}
            style={styles.favoriteButton}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isSaved ? "heart" : "heart-outline"}
              size={14}
              color={isSaved ? colors.semantic.error : colors.neutral.textLight}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.detailsWrapper}>
        <View>
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={colors.neutral.textMuted} />
            <Text style={styles.locationText} numberOfLines={1}>
              {property.city}
            </Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            {formatPrice(property.price)}
          </Text>

          <View style={styles.featuresRow}>
            <View style={styles.featureItem}>
              <Ionicons name="bed-outline" size={12} color={colors.neutral.textLight} />
              <Text style={styles.featureText}>{property.bedrooms} bd</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="expand-outline" size={12} color={colors.neutral.textLight} />
              <Text style={styles.featureText}>{property.area_sqft} ft²</Text>
            </View>
          </View>
        </View>
      </View>

      {property.is_sold && (
        <View style={styles.soldBadge}>
          <Text style={styles.soldText}>Sold</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    backgroundColor: colors.neutral.white,
    borderRadius: radius.card - 4,
    padding: spacing.sm + 2,
    marginBottom: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    alignItems: "center",
    position: "relative",
  },
  imageWrapper: {
    position: "relative",
    width: 90,
    height: 90,
    borderRadius: radius.card - 8,
    overflow: "hidden",
    backgroundColor: colors.neutral.gray100,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  favoriteButton: {
    position: "absolute",
    top: spacing.xs,
    left: spacing.xs,
    width: 26,
    height: 26,
    borderRadius: radius.full,
    backgroundColor: colors.neutral.white,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.sm,
  },
  detailsWrapper: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: "space-between",
    height: 80,
  },
  title: {
    fontSize: typography.sizes.sm + 1,
    fontWeight: typography.weights.bold,
    color: colors.neutral.textDark,
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  locationText: {
    fontSize: typography.sizes.xs,
    color: colors.neutral.textMuted,
    fontWeight: typography.weights.medium,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontSize: typography.sizes.sm + 1,
    fontWeight: typography.weights.extrabold,
    color: colors.primary.dark,
  },
  featuresRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  featureText: {
    fontSize: typography.sizes.xs - 1,
    color: colors.neutral.textLight,
    fontWeight: typography.weights.medium,
  },
  soldBadge: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.semantic.errorBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.semantic.error,
  },
  soldText: {
    color: colors.semantic.error,
    fontSize: 9,
    fontWeight: typography.weights.bold,
    textTransform: "uppercase",
  },
});
