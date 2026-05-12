import React from 'react';
import { Sidebar, SlimSidebar } from '../components/Sidebar';
import { Feed } from '../components/Feed';
import { Navbar, MobileNav } from '../components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Mobile/Top Nav */}
      <Navbar />
      
      {/* Sidebars */}
      <Sidebar />
      <SlimSidebar />

      {/* Main Content Area */}
      <div className="flex">
        {/* Spacer for sidebars on desktop */}
        <div className="hidden h-screen md:w-[72px] xl:w-[245px] md:flex"></div>
        
        {/* Content Container */}
        <main className="flex flex-1 justify-center">
          <div className="flex w-full max-w-[1015px] gap-8 py-4">
            {/* Feed Section */}
            <div className="flex-1">
              <Feed />
            </div>

            {/* Right Sidebar - Suggestions (Desktop Only) */}
            <div className="sticky top-8 hidden h-fit w-[320px] flex-col gap-4 lg:flex">
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full border border-gray-200 bg-gray-100"></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">my_username</span>
                    <span className="text-sm text-gray-500">My Full Name</span>
                  </div>
                </div>
                <button className="text-xs font-semibold text-[#0095f6]">Switch</button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">Suggested for you</span>
                <button className="text-xs font-semibold text-gray-800">See All</button>
              </div>

              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full border border-gray-200 bg-gray-100"></div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold">user_{i}</span>
                      <span className="text-xs text-gray-500">Followed by friend_{i}</span>
                    </div>
                  </div>
                  <button className="text-xs font-semibold text-[#0095f6]">Follow</button>
                </div>
              ))}

              <div className="mt-4 flex flex-wrap gap-x-2 text-[12px] text-gray-400">
                <span>About</span><span>Help</span><span>Press</span><span>API</span><span>Jobs</span><span>Privacy</span><span>Terms</span>
              </div>
              <div className="mt-4 text-[12px] text-gray-400">
                © 2026 INSTACLONE FROM SCHOOL PROJECT
              </div>
            </div>
          </div>
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
