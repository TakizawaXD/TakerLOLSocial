import React, { useState, useEffect } from "react";
import { View, StyleSheet, TextInput, Pressable, FlatList } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Avatar } from "@/components/Avatar";
import { PostCard } from "@/components/PostCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Post, Comment } from "@/types";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PostDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    loadData();
  }, [route.params?.postId]);

  const loadData = async () => {
    const posts = await dataService.getPosts();
    const foundPost = posts.find((p) => p.id === route.params?.postId);
    if (foundPost) {
      setPost(foundPost);
      const postComments = await dataService.getComments(foundPost.id);
      setComments(postComments);
    }
  };

  const handleAddComment = async () => {
    if (!commentText.trim() || !user || !post) return;

    await dataService.addComment({
      postId: post.id,
      userId: user.id,
      username: user.username,
      userAvatar: user.avatar,
      content: commentText.trim(),
    });

    setCommentText("");
    await loadData();
  };

  const handleLOL = async () => {
    if (!user || !post) return;
    await dataService.toggleLOL(post.id, user.id);
    await loadData();
  };

  if (!post) return null;

  const renderHeader = () => (
    <PostCard
      post={post}
      onLOL={handleLOL}
      onUserPress={() => {
        if (post.userId === user?.id) {
          navigation.navigate("ProfileTab");
        } else {
          navigation.navigate("UserProfile", { userId: post.userId });
        }
      }}
    />
  );

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={[styles.comment, { borderBottomColor: theme.border }]}>
      <Avatar avatar={item.userAvatar} size="sm" />
      <View style={styles.commentContent}>
        <ThemedText style={styles.commentUsername}>{item.username}</ThemedText>
        <ThemedText style={styles.commentText}>{item.content}</ThemedText>
      </View>
    </View>
  );

  return (
    <ThemedView style={{ flex: 1 }}>
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
      />

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.backgroundRoot,
            borderTopColor: theme.border,
            paddingBottom: insets.bottom + Spacing.md,
          },
        ]}
      >
        {user ? <Avatar avatar={user.avatar} size="sm" /> : null}
        <TextInput
          style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundDefault }]}
          placeholder="Add a comment..."
          placeholderTextColor={theme.textSecondary}
          value={commentText}
          onChangeText={setCommentText}
        />
        <Pressable
          onPress={handleAddComment}
          disabled={!commentText.trim()}
        >
          <ThemedText
            style={{
              color: commentText.trim() ? theme.primary : theme.textSecondary,
              fontWeight: "600",
            }}
          >
            Post
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  comment: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  commentContent: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  commentUsername: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderTopWidth: 1,
    gap: Spacing.md,
  },
  input: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    paddingHorizontal: Spacing.lg,
    fontSize: 14,
  },
});
