import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { ThemedText } from "./ThemedText";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface FollowButtonProps {
  isFollowing: boolean;
  onPress: () => void;
}

export function FollowButton({ isFollowing, onPress }: FollowButtonProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isFollowing ? "transparent" : theme.primary,
          borderColor: theme.primary,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.text,
          { color: isFollowing ? theme.primary : theme.buttonText },
        ]}
      >
        {isFollowing ? "Following" : "Follow"}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 100,
    height: 32,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
  },
});
