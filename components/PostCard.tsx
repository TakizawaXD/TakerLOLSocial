import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Avatar } from "./Avatar";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Post } from "@/types";
import * as Haptics from "expo-haptics";

interface PostCardProps {
  post: Post;
  onPress?: () => void;
  onLOL?: () => void;
  onComment?: () => void;
  onUserPress?: () => void;
}

export function PostCard({ post, onPress, onLOL, onComment, onUserPress }: PostCardProps) {
  const { theme } = useTheme();

  const formatTimestamp = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const handleLOL = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onLOL?.();
  };

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
      <ThemedView
        style={[
          styles.card,
          { borderColor: theme.border, backgroundColor: theme.backgroundRoot },
        ]}
      >
        <Pressable onPress={onUserPress} style={styles.header}>
          <Avatar avatar={post.userAvatar} size="md" />
          <View style={styles.headerText}>
            <ThemedText style={styles.username}>{post.username}</ThemedText>
            <ThemedText style={[styles.timestamp, { color: theme.textSecondary }]}>
              {formatTimestamp(post.timestamp)}
            </ThemedText>
          </View>
        </Pressable>

        <ThemedText style={styles.content}>{post.content}</ThemedText>

        {post.imageUri ? (
          <Image
            source={{ uri: post.imageUri }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : null}

        <View style={styles.footer}>
          <Pressable onPress={handleLOL} style={styles.actionButton}>
            <Feather
              name="heart"
              size={20}
              color={post.isLOLed ? theme.primary : theme.textSecondary}
              fill={post.isLOLed ? theme.primary : "transparent"}
            />
            <ThemedText
              style={[
                styles.actionText,
                { color: post.isLOLed ? theme.primary : theme.textSecondary },
              ]}
            >
              {post.lolCount > 0 ? post.lolCount : ""}
            </ThemedText>
          </Pressable>

          <Pressable onPress={onComment} style={styles.actionButton}>
            <Feather name="message-circle" size={20} color={theme.textSecondary} />
            <ThemedText style={[styles.actionText, { color: theme.textSecondary }]}>
              {post.commentCount > 0 ? post.commentCount : ""}
            </ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 0,
    padding: Spacing.lg,
    marginBottom: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  headerText: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  username: {
    fontWeight: "600",
    fontSize: 16,
  },
  timestamp: {
    fontSize: 14,
    marginTop: 2,
  },
  content: {
    fontSize: 16,
    marginBottom: Spacing.md,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: "row",
    gap: Spacing.xl,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
