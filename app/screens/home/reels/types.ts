export interface Reel {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  hashtags: string[];
  isLiked: boolean;
  isSaved: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
}

export interface VideoStates {
  [key: number]: boolean;
}

export interface LikedVideos {
  [key: number]: boolean;
}

export interface Comments {
  [key: string]: Comment[];
}

export interface CommentLikes {
  [key: string]: { [key: string]: boolean };
}

export interface SavedVideos {
  [key: number]: boolean;
}
