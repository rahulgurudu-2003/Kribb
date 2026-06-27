import React from "react";
import { Text, View } from "react-native";
import { useUserStore } from "@/store/userStore";
import { Redirect } from "expo-router";

export default function Create() {
  const isAdmin = useUserStore((state) => state.isAdmin);

  if (!isAdmin) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  return (
    <View>
      <Text>Create</Text>
    </View>
  );
}
