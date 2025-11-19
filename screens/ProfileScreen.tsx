import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, FlatList } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Avatar } from "@/components/Avatar";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { PostCard } from "@/components/PostCard";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Post } from "@/types";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);
  const [following, setFollowing] = useState<string[]>([]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate("Settings")}>
          <Feather name="settings" size={22} color={theme.text} />
        </Pressable>
      ),
    });
    loadData();
  }, [navigation]);

  const loadData = async () => {
    if (!user) return;
    const allPosts = await dataService.getPosts();
    const userPosts = allPosts.filter((p) => p.userId === user.id);
    setPosts(userPosts);
    
    const followingList = await dataService.getFollowing(user.id);
    setFollowing(followingList);
  };

  if (!user) return null;

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenScrollView>
        <View style={styles.header}>
          <Avatar avatar={user.avatar} size="xl" />
          <ThemedText style={styles.username}>{user.username}</ThemedText>
          {user.bio ? (
            <ThemedText style={[styles.bio, { color: theme.textSecondary }]}>
              {user.bio}
            </ThemedText>
          ) : null}

          <View style={styles.stats}>
            <View style={styles.stat}>
              <ThemedText style={styles.statNumber}>{posts.length}</ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Posts
              </ThemedText>
            </View>
            <View style={styles.stat}>
              <ThemedText style={styles.statNumber}>0</ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Followers
              </ThemedText>
            </View>
            <View style={styles.stat}>
              <ThemedText style={styles.statNumber}>{following.length}</ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Following
              </ThemedText>
            </View>
          </View>

          <Pressable
            style={[styles.editButton, { borderColor: theme.border }]}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <ThemedText style={styles.editButtonText}>Edit Profile</ThemedText>
          </Pressable>
        </View>

        <View style={styles.postsContainer}>
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
                onLOL={async () => {
                  await dataService.toggleLOL(post.id, user.id);
                  await loadData();
                }}
                onComment={() => navigation.navigate("PostDetail", { postId: post.id })}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                No posts yet
              </ThemedText>
            </View>
          )}
        </View>
      </ScreenScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: Spacing.xl,
    alignItems: "center",
  },
  username: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: Spacing.lg,
  },
  bio: {
    fontSize: 14,
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  stats: {
    flexDirection: "row",
    marginTop: Spacing.xl,
    gap: Spacing["3xl"],
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  editButton: {
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  postsContainer: {
    marginTop: Spacing.xl,
  },
  emptyContainer: {
    padding: Spacing["3xl"],
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
  },
});
