import React from 'react';
import { Heart, MessageCircle, Send, Music2, MoreHorizontal } from 'lucide-react';
import { Reel } from '../types';

interface ReelCardProps {
  reel: Reel;
}

export const ReelCard: React.FC<ReelCardProps> = ({ reel }) => {
  return (
    <div className="relative flex aspect-[9/16] w-full max-w-[315px] flex-col overflow-hidden rounded-lg bg-black text-white">
      {/* Video Content Placeholder */}
      <div className="flex h-full w-full items-center justify-center">
        <video 
          src={reel.video_url} 
          className="h-full w-full object-cover" 
          autoPlay 
          muted 
          loop 
        />
      </div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-4">
        <div className="flex flex-col gap-3">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full border border-white/50 bg-gray-500">
               <img src={reel.profile?.avatar_url} className="rounded-full" alt="" />
            </div>
            <span className="text-sm font-semibold">{reel.profile?.username}</span>
            <button className="rounded border border-white px-2 py-0.5 text-xs font-semibold">Follow</button>
          </div>

          {/* Caption */}
          <p className="text-sm line-clamp-2">{reel.caption}</p>

          {/* Sound */}
          <div className="flex items-center gap-2">
            <Music2 className="h-4 w-4" />
            <span className="text-xs">Original audio - {reel.profile?.username}</span>
          </div>
        </div>
      </div>

      {/* Side Actions */}
      <div className="absolute right-2 bottom-20 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <Heart className="h-7 w-7" />
          <span className="text-xs font-semibold">{reel.likes_count}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <MessageCircle className="h-7 w-7" />
          <span className="text-xs font-semibold">{reel.comments_count}</span>
        </div>
        <Send className="h-7 w-7" />
        <MoreHorizontal className="h-6 w-6" />
      </div>
    </div>
  );
};
