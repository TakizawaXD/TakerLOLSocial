import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Avatar } from "./Avatar";
import { ThemedText } from "./ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { User } from "@/types";

interface UserListItemProps {
  user: User;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

export function UserListItem({ user, onPress, rightElement }: UserListItemProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed ? 0.7 : 1, borderBottomColor: theme.border },
      ]}
    >
      <Avatar avatar={user.avatar} size="md" />
      <View style={styles.textContainer}>
        <ThemedText style={styles.username}>{user.username}</ThemedText>
        {user.bio ? (
          <ThemedText
            style={[styles.bio, { color: theme.textSecondary }]}
            numberOfLines={1}
          >
            {user.bio}
          </ThemedText>
        ) : null}
      </View>
      {rightElement}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  textContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  username: {
    fontSize: 16,
    fontWeight: "600",
  },
  bio: {
    fontSize: 14,
    marginTop: 2,
  },
});
