import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Avatar } from "./Avatar";
import { ThemedText } from "./ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Notification } from "@/types";

interface NotificationItemProps {
  notification: Notification;
  onPress?: () => void;
}

export function NotificationItem({ notification, onPress }: NotificationItemProps) {
  const { theme } = useTheme();

  const getIcon = () => {
    switch (notification.type) {
      case "lol":
        return <Feather name="heart" size={16} color={theme.primary} />;
      case "comment":
        return <Feather name="message-circle" size={16} color={theme.primary} />;
      case "follow":
        return <Feather name="user-plus" size={16} color={theme.success} />;
      default:
        return null;
    }
  };

  const getText = () => {
    switch (notification.type) {
      case "lol":
        return `${notification.fromUsername} LOL'd your post`;
      case "comment":
        return `${notification.fromUsername} commented on your post`;
      case "follow":
        return `${notification.fromUsername} started following you`;
      default:
        return "";
    }
  };

  const formatTimestamp = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          opacity: pressed ? 0.7 : 1,
          backgroundColor: notification.read ? "transparent" : theme.backgroundDefault,
          borderBottomColor: theme.border,
        },
      ]}
    >
      <Avatar avatar={notification.fromUserAvatar} size="md" />
      <View style={styles.content}>
        <View style={styles.textRow}>
          <ThemedText style={styles.text}>{getText()}</ThemedText>
          <View style={styles.iconContainer}>{getIcon()}</View>
        </View>
        <ThemedText style={[styles.timestamp, { color: theme.textSecondary }]}>
          {formatTimestamp(notification.timestamp)}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  textRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    flex: 1,
    fontSize: 15,
  },
  iconContainer: {
    marginLeft: Spacing.sm,
  },
  timestamp: {
    fontSize: 14,
    marginTop: 4,
  },
});
