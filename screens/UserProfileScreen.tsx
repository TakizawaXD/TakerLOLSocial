import React, { useState, useEffect } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Avatar } from "@/components/Avatar";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { PostCard } from "@/components/PostCard";
import { FollowButton } from "@/components/FollowButton";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Post, User } from "@/types";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function UserProfileScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { user: currentUser } = useAuth();
  const { theme } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    loadData();
  }, [route.params?.userId]);

  const loadData = async () => {
    const users = await dataService.getUsers();
    const foundUser = users.find((u) => u.id === route.params?.userId);
    if (foundUser) {
      setUser(foundUser);

      const allPosts = await dataService.getPosts();
      const userPosts = allPosts.filter((p) => p.userId === foundUser.id);
      setPosts(userPosts);

      if (currentUser) {
        const following = await dataService.getFollowing(currentUser.id);
        setIsFollowing(following.includes(foundUser.id));
      }
    }
  };

  const handleToggleFollow = async () => {
    if (!currentUser || !user) return;
    await dataService.toggleFollow(currentUser.id, user.id);
    await loadData();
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
              <ThemedText style={styles.statNumber}>0</ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Following
              </ThemedText>
            </View>
          </View>

          <View style={styles.followButtonContainer}>
            <FollowButton isFollowing={isFollowing} onPress={handleToggleFollow} />
          </View>
        </View>

        <View style={styles.postsContainer}>
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
                onLOL={async () => {
                  if (!currentUser) return;
                  await dataService.toggleLOL(post.id, currentUser.id);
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
  followButtonContainer: {
    marginTop: Spacing.xl,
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
