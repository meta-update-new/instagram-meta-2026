import React from 'react';
import { SAMPLE_STORIES } from '../sampleData';

export const StoryBar = () => {
  return (
    <div className="mb-8 flex w-full space-x-4 overflow-x-auto py-2 no-scrollbar">
      {SAMPLE_STORIES.map((story) => (
        <div key={story.id} className="flex flex-shrink-0 flex-col items-center gap-1 cursor-pointer">
          <div className="rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
            <div className="rounded-full bg-white p-[2px]">
              <div className="h-16 w-16 overflow-hidden rounded-full border border-gray-200">
                <img 
                  src={story.profile?.avatar_url} 
                  alt={story.profile?.username} 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <span className="max-w-[74px] overflow-hidden text-ellipsis text-xs text-gray-700">
            {story.profile?.username}
          </span>
        </div>
      ))}
    </div>
  );
};
