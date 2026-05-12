import React from 'react';
import { Search, Heart, Instagram } from 'lucide-react';

export const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 flex h-[60px] w-full items-center justify-between border-b border-gray-300 bg-white px-4 md:hidden">
      <h1 className="font-serif text-xl italic tracking-tighter text-gray-800">
        InstaClone
      </h1>
      
      <div className="flex items-center gap-4">
        <div className="relative hidden items-center rounded-lg bg-[#efefef] px-4 py-2 sm:flex">
          <Search className="h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search" 
            className="bg-transparent px-2 text-sm outline-none" 
          />
        </div>
        <Heart className="h-6 w-6" />
      </div>
    </div>
  );
};

export const MobileNav = () => {
  return (
    <div className="fixed bottom-0 left-0 z-50 flex h-[48px] w-full items-center justify-around border-t border-gray-300 bg-white md:hidden">
      <Instagram className="h-6 w-6" />
      <Search className="h-6 w-6" />
      <div className="h-6 w-6 rounded-full border border-gray-300 bg-gray-200"></div>
    </div>
  );
};
