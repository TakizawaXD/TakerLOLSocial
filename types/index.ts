export interface User {
  id: string;
  email: string;
  username: string;
  avatar: string;
  bio?: string;
  followersCount?: number;
  followingCount?: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  content: string;
  imageUri?: string;
  timestamp: number;
  lolCount: number;
  commentCount: number;
  isLOLed?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  username: string;
  userAvatar: string;
  content: string;
  timestamp: number;
}

export interface Notification {
  id: string;
  type: "lol" | "comment" | "follow";
  fromUserId: string;
  fromUsername: string;
  fromUserAvatar: string;
  postId?: string;
  timestamp: number;
  read: boolean;
}
