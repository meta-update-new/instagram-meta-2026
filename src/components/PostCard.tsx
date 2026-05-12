import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';
import { formatDate } from '../lib/utils';
import { motion } from 'motion/react';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes_count);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <article className="mb-6 w-full max-w-[470px] border-b border-gray-300 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 overflow-hidden rounded-full border border-gray-200">
            <img src={post.profile?.avatar_url} alt={post.profile?.username} className="h-full w-full object-cover" />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold">{post.profile?.username}</span>
            <span className="text-sm text-gray-500">• {formatDate(post.created_at)}</span>
          </div>
        </div>
        <MoreHorizontal className="h-5 w-5 cursor-pointer text-gray-600" />
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-md border border-gray-200 bg-gray-100"
           onDoubleClick={toggleLike}>
        <img src={post.image_url} alt="Post content" className="h-full w-full object-cover" />
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button 
              whileTap={{ scale: 1.2 }}
              onClick={toggleLike}
            >
              <Heart className={`h-6 w-6 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-800'}`} />
            </motion.button>
            <MessageCircle className="h-6 w-6 cursor-pointer text-gray-800" />
            <Send className="h-6 w-6 cursor-pointer text-gray-800" />
          </div>
          <Bookmark className="h-6 w-6 cursor-pointer text-gray-800" />
        </div>

        <span className="text-sm font-semibold">{likesCount.toLocaleString()} likes</span>
        
        <div className="flex gap-2 text-sm">
          <span className="font-semibold">{post.profile?.username}</span>
          <span className="text-gray-800">{post.caption}</span>
        </div>

        <button className="text-sm text-gray-500">View all {post.comments_count} comments</button>
        
        <div className="flex items-center justify-between">
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="flex-1 text-sm outline-none placeholder:text-gray-500"
          />
        </div>
      </div>
    </article>
  );
};
