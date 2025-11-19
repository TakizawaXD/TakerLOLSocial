import AsyncStorage from "@react-native-async-storage/async-storage";
import { Post, Comment, User, Notification } from "@/types";

const POSTS_KEY = "@posts";
const USERS_KEY = "@users";
const FOLLOWING_KEY = "@following";
const NOTIFICATIONS_KEY = "@notifications";
const COMMENTS_KEY = "@comments";

export const dataService = {
  async getPosts(): Promise<Post[]> {
    try {
      const data = await AsyncStorage.getItem(POSTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting posts:", error);
      return [];
    }
  },

  async createPost(post: Omit<Post, "id" | "timestamp" | "lolCount" | "commentCount">): Promise<Post> {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      timestamp: Date.now(),
      lolCount: 0,
      commentCount: 0,
    };
    
    const posts = await this.getPosts();
    posts.unshift(newPost);
    await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    return newPost;
  },

  async toggleLOL(postId: string, userId: string): Promise<void> {
    const posts = await this.getPosts();
    const post = posts.find((p) => p.id === postId);
    if (post) {
      post.isLOLed = !post.isLOLed;
      post.lolCount += post.isLOLed ? 1 : -1;
      await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    }
  },

  async getComments(postId: string): Promise<Comment[]> {
    try {
      const data = await AsyncStorage.getItem(COMMENTS_KEY);
      const allComments: Comment[] = data ? JSON.parse(data) : [];
      return allComments.filter((c) => c.postId === postId);
    } catch (error) {
      console.error("Error getting comments:", error);
      return [];
    }
  },

  async addComment(comment: Omit<Comment, "id" | "timestamp">): Promise<Comment> {
    const newComment: Comment = {
      ...comment,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    
    const data = await AsyncStorage.getItem(COMMENTS_KEY);
    const comments: Comment[] = data ? JSON.parse(data) : [];
    comments.push(newComment);
    await AsyncStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));

    const posts = await this.getPosts();
    const post = posts.find((p) => p.id === comment.postId);
    if (post) {
      post.commentCount += 1;
      await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    }
    
    return newComment;
  },

  async getUsers(): Promise<User[]> {
    try {
      const data = await AsyncStorage.getItem(USERS_KEY);
      return data ? JSON.parse(data) : this.getDefaultUsers();
    } catch (error) {
      return this.getDefaultUsers();
    }
  },

  getDefaultUsers(): User[] {
    return [
      { id: "1", email: "alice@example.com", username: "alice_wonder", avatar: "2", bio: "Just exploring the world" },
      { id: "2", email: "bob@example.com", username: "bob_builder", avatar: "3", bio: "Building cool stuff" },
      { id: "3", email: "charlie@example.com", username: "charlie_dev", avatar: "4", bio: "Code enthusiast" },
      { id: "4", email: "diana@example.com", username: "diana_design", avatar: "5", bio: "UI/UX Designer" },
      { id: "5", email: "eve@example.com", username: "eve_artist", avatar: "6", bio: "Digital artist" },
    ];
  },

  async searchUsers(query: string): Promise<User[]> {
    const users = await this.getUsers();
    const lowerQuery = query.toLowerCase();
    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(lowerQuery) ||
        (user.bio && user.bio.toLowerCase().includes(lowerQuery))
    );
  },

  async getFollowing(userId: string): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(`${FOLLOWING_KEY}_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      return [];
    }
  },

  async toggleFollow(currentUserId: string, targetUserId: string): Promise<boolean> {
    const following = await this.getFollowing(currentUserId);
    const index = following.indexOf(targetUserId);
    
    if (index > -1) {
      following.splice(index, 1);
    } else {
      following.push(targetUserId);
    }
    
    await AsyncStorage.setItem(`${FOLLOWING_KEY}_${currentUserId}`, JSON.stringify(following));
    return index === -1;
  },

  async getNotifications(userId: string): Promise<Notification[]> {
    try {
      const data = await AsyncStorage.getItem(`${NOTIFICATIONS_KEY}_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      return [];
    }
  },

  async markNotificationsRead(userId: string): Promise<void> {
    const notifications = await this.getNotifications(userId);
    const updated = notifications.map((n) => ({ ...n, read: true }));
    await AsyncStorage.setItem(`${NOTIFICATIONS_KEY}_${userId}`, JSON.stringify(updated));
  },
};
