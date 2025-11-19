import React, { useState, useEffect, useCallback } from "react";
import { FlatList, RefreshControl, View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { PostCard } from "@/components/PostCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenFlatList } from "@/components/ScreenFlatList";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Post } from "@/types";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function FeedScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadPosts = useCallback(async () => {
    const allPosts = await dataService.getPosts();
    setPosts(allPosts);
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  const handleLOL = async (postId: string) => {
    if (!user) return;
    await dataService.toggleLOL(postId, user.id);
    await loadPosts();
  };

  const handleCreatePost = () => {
    navigation.navigate("CreatePost");
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
        No posts yet. Create your first post!
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenFlatList
        data={posts}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => navigation.navigate("PostDetail", { postId: item.id })}
            onLOL={() => handleLOL(item.id)}
            onComment={() => navigation.navigate("PostDetail", { postId: item.id })}
            onUserPress={() => {
              if (item.userId === user?.id) {
                navigation.navigate("ProfileTab");
              } else {
                navigation.navigate("UserProfile", { userId: item.userId });
              }
            }}
          />
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      />
      <FloatingActionButton onPress={handleCreatePost} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    padding: Spacing["3xl"],
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
