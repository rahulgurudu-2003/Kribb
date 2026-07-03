import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "@/lib/supabase";
import { Property } from "@/types";
import FeaturedCard from "@/components/FeaturedCard";
import PropertyCard from "@/components/PropertyCard";
import InfiniteAutoScrollCarousel from "@/components/InfiniteAutoScrollCarousel";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { radius } from "@/constants/radius";
import { shadows } from "@/constants/shadows";
import { typography } from "@/constants/typography";

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();
  const [featured, setFeatured] = useState<Property[]>([]);
  const [recommended, setRecommended] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = useCallback(async () => {
    if (featured.length === 0 && recommended.length === 0) {
      setLoading(true);
    }
    try {
      const [featuredResult, recommendedResult] = await Promise.all([
        supabase
          .from("properties")
          .select("*")
          .eq("is_featured", true)
          .order("created_at", { ascending: false }),
        supabase
          .from("properties")
          .select("*")
          .eq("is_featured", false)
          .order("created_at", { ascending: false }),
      ]);

      if (featuredResult.error) {
        console.error("Error fetching featured properties:", featuredResult.error.message);
      } else {
        setFeatured(featuredResult.data ?? []);
      }

      if (recommendedResult.error) {
        console.error("Error fetching recommended properties:", recommendedResult.error.message);
      } else {
        setRecommended(recommendedResult.data ?? []);
      }
    } catch (error) {
      console.error("Error in fetchProperties parallel execution:", error);
    } finally {
      setLoading(false);
    }
  }, [featured.length, recommended.length]);

  useFocusEffect(
    useCallback(() => {
      fetchProperties();
    }, [fetchProperties]),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={recommended}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.headerContainer}>
              <View>
                <Text style={styles.headerTitle}>Home</Text>
                <Text style={styles.headerSubtitle}>Find your perfect place ✨</Text>
              </View>
              <TouchableOpacity
                onPress={() => router.push("/(root)/(tabs)/profile")}
                style={styles.avatarWrapper}
                activeOpacity={0.8}
              >
                {user?.imageUrl ? (
                  <Image source={{ uri: user.imageUrl }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={20} color={colors.neutral.textMuted} />
                  </View>
                )}
                <View style={styles.onlineBadge} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchRow}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => router.push("/(root)/(tabs)/search")}
                style={styles.searchBar}
              >
                <Ionicons name="search-outline" size={18} color={colors.neutral.textMuted} />
                <Text style={styles.searchPlaceholder}>
                  Search properties, cities...
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push("/(root)/(tabs)/search?openFilters=true")}
                style={styles.filterButton}
              >
                <Ionicons name="options-outline" size={18} color={colors.neutral.white} />
              </TouchableOpacity>
            </View>

            <View style={styles.sectionWrapper}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Featured</Text>
                <TouchableOpacity
                  onPress={() => router.push("/(root)/(tabs)/search")}
                  style={styles.seeAllButton}
                >
                  <Text style={styles.seeAllText}>See all</Text>
                  <Ionicons name="chevron-forward" size={14} color="#3B82F6" />
                </TouchableOpacity>
              </View>
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color={colors.secondary.gold}
                  style={styles.loader}
                />
              ) : (
                <InfiniteAutoScrollCarousel
                  data={featured}
                  itemWidth={324}
                  speed={0.9}
                  renderItem={({ item }) => <FeaturedCard property={item} />}
                  contentContainerStyle={styles.featuredList}
                />
              )}
            </View>

            <View style={styles.sectionHeaderRecommended}>
              <Text style={styles.sectionTitle}>Recommended for you</Text>
              <TouchableOpacity
                onPress={() => router.push("/(root)/(tabs)/search")}
                style={styles.seeAllButton}
              >
                <Text style={styles.seeAllText}>See all</Text>
                <Ionicons name="chevron-forward" size={14} color="#3B82F6" />
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.recommendedItem}>
            <PropertyCard property={item} />
          </View>
        )}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No Properties Found</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF6F0",
  },
  scrollContent: {
    paddingBottom: 120,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  headerTitle: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.extrabold,
    color: colors.neutral.textDark,
  },
  headerSubtitle: {
    fontSize: typography.sizes.xs + 1,
    color: colors.neutral.textMuted,
    fontWeight: typography.weights.medium,
    marginTop: 2,
  },
  avatarWrapper: {
    position: "relative",
    width: 44,
    height: 44,
    borderRadius: radius.full,
    ...shadows.sm,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.neutral.white,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.neutral.gray100,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.neutral.white,
  },
  onlineBadge: {
    position: "absolute",
    bottom: -1,
    right: -1,
    width: 12,
    height: 12,
    borderRadius: radius.full,
    backgroundColor: colors.semantic.success,
    borderWidth: 2,
    borderColor: colors.neutral.white,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.neutral.white,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md - 1,
    gap: spacing.sm,
    ...shadows.sm,
  },
  searchPlaceholder: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
    fontWeight: typography.weights.medium,
  },
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: radius.lg,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.sm,
  },
  sectionWrapper: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionHeaderRecommended: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.sizes.base + 2,
    fontWeight: typography.weights.bold,
    color: colors.neutral.textDark,
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  seeAllText: {
    fontSize: typography.sizes.xs + 1,
    color: "#3B82F6",
    fontWeight: typography.weights.bold,
  },
  featuredList: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  recommendedItem: {
    paddingHorizontal: spacing.lg,
  },
  loader: {
    paddingVertical: spacing.xxl,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: typography.sizes.sm,
    color: colors.neutral.textMuted,
    fontWeight: typography.weights.medium,
  },
});
