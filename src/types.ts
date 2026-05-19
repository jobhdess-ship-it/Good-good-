export interface User {
  id: string;
  name: string;
  avatar: string;
  online?: boolean;
}

export interface PostType {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
}

export interface FriendRequest {
  id: string;
  user: User;
  status: 'pending' | 'accepted' | 'declined';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export type TabType = 'home' | 'friends' | 'messages' | 'notifications' | 'profile';
