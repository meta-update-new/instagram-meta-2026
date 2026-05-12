import { Post, Reel, Story } from './types';

export const SAMPLE_STORIES: Story[] = [
  {
    id: 's1',
    user_id: 'u1',
    image_url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=200&h=200&fit=crop',
    created_at: new Date().toISOString(),
    profile: { id: 'u1', username: 'tech_guru', full_name: 'Alex Chen', avatar_url: 'https://i.pravatar.cc/150?u=tech_guru' } as any
  },
  {
    id: 's2',
    user_id: 'u2',
    image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=200&h=200&fit=crop',
    created_at: new Date().toISOString(),
    profile: { id: 'u2', username: 'nature_vibe', full_name: 'Emma Wilson', avatar_url: 'https://i.pravatar.cc/150?u=nature_vibe' } as any
  },
  // Add more as needed
];

export const SAMPLE_POSTS: Post[] = [
  {
    id: 'p1',
    user_id: 'u1',
    image_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    caption: 'Late night coding sessions are the best. 🚀 #coding #developer #setup',
    likes_count: 1242,
    comments_count: 48,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    profile: { id: 'u1', username: 'tech_guru', full_name: 'Alex Chen', avatar_url: 'https://i.pravatar.cc/150?u=tech_guru' } as any
  },
  {
    id: 'p2',
    user_id: 'u3',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    caption: 'Minimalist desk setup goals. Clean space, clean mind.',
    likes_count: 850,
    comments_count: 22,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    profile: { id: 'u3', username: 'design_daily', full_name: 'Sarah Blake', avatar_url: 'https://i.pravatar.cc/150?u=design_daily' } as any
  }
];

export const SAMPLE_REELS: Reel[] = [
  {
    id: 'r1',
    user_id: 'u4',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-1282-large.mp4',
    caption: 'Neon vibes in the city. ✨ #neon #nightlife',
    likes_count: 4500,
    comments_count: 120,
    created_at: new Date().toISOString(),
    profile: { id: 'u4', username: 'city_lights', full_name: 'Leo King', avatar_url: 'https://i.pravatar.cc/150?u=city_lights' } as any
  }
];
