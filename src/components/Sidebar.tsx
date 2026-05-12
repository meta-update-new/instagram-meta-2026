import React from 'react';
import { 
  Home as HomeIcon, 
  Search, 
  Compass, 
  Clapperboard, 
  MessageCircle, 
  Heart, 
  PlusSquare, 
  Menu,
  Instagram
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const navItems = [
  { icon: HomeIcon, label: 'Home', path: '/' },
  { icon: Search, label: 'Search', path: '#' },
  { icon: Compass, label: 'Explore', path: '#' },
  { icon: Clapperboard, label: 'Reels', path: '#' },
  { icon: MessageCircle, label: 'Messages', path: '#' },
  { icon: Heart, label: 'Notifications', path: '#' },
  { icon: PlusSquare, label: 'Create', path: '#' },
];

export const Sidebar = () => {
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="fixed left-0 top-0 hidden h-screen w-[245px] flex-col border-r border-gray-300 bg-white p-3 xl:flex">
      <div className="mb-10 px-3 pt-6">
        <h1 className="font-serif text-2xl italic tracking-tighter text-gray-800">
          InstaClone
        </h1>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`group flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-gray-100 ${
              location.pathname === item.path ? 'font-bold' : ''
            }`}
          >
            <item.icon className="h-6 w-6 transition-transform group-hover:scale-110" />
            <span className="text-base">{item.label}</span>
          </Link>
        ))}
        
        <Link to="#" className="group flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-gray-100">
          <div className="h-6 w-6 overflow-hidden rounded-full border border-gray-300">
            <img src="https://i.pravatar.cc/150?u=me" alt="Profile" className="h-full w-full object-cover" />
          </div>
          <span className="text-base">Profile</span>
        </Link>
      </nav>

      <div className="mt-auto">
        <button 
          onClick={handleLogout}
          className="group flex w-full items-center gap-4 rounded-lg p-3 transition-colors hover:bg-gray-100"
        >
          <Menu className="h-6 w-6" />
          <span className="text-base">Log out</span>
        </button>
      </div>
    </div>
  );
};

// Medium/Small screen Slim Sidebar
export const SlimSidebar = () => {
  return (
    <div className="fixed left-0 top-0 hidden h-screen w-[72px] flex-col items-center border-r border-gray-300 bg-white py-8 md:flex xl:hidden">
      <div className="mb-10">
        <Instagram className="h-6 w-6" />
      </div>
      <nav className="flex flex-1 flex-col gap-4">
        {navItems.map((item) => (
          <Link key={item.label} to={item.path} className="rounded-lg p-3 hover:bg-gray-100">
            <item.icon className="h-6 w-6" />
          </Link>
        ))}
      </nav>
    </div>
  );
};
