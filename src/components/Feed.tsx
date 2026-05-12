import React from 'react';
import { PostCard } from './PostCard';
import { SAMPLE_POSTS } from '../sampleData';
import { StoryBar } from './StoryBar';

export const Feed = () => {
  return (
    <div className="flex w-full flex-col items-center py-4 sm:py-8 lg:px-4">
      <div className="w-full max-w-[470px]">
        <StoryBar />
        <div className="flex flex-col gap-8">
          {SAMPLE_POSTS.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};
