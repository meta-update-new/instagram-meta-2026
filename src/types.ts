export interface Profile {
  id: string;
  username: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  website: string | null;
  created_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  image_url: string;
  caption: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  profile?: Profile;
}

export interface Story {
  id: string;
  user_id: string;
  image_url: string;
  created_at: string;
  profile?: Profile;
}

export interface Reel {
  id: string;
  user_id: string;
  video_url: string;
  caption: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  profile?: Profile;
}

export interface LoginLog {
  id: string;
  user_id: string;
  email: string;
  login_time: string;
  ip_address: string | null;
  device_info: string | null;
}
