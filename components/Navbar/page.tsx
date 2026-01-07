"use client";

import React from 'react';
import { Search, Menu, Plus } from 'lucide-react';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="h-12 bg-[#F4F0F0] flex items-center justify-between px-2 sm:px-0">
      {/* Search Bar Section */}
      <div className="flex items-center">
        <div className="relative">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" 
            size={16} 
          />
          <input
            type="text"
            placeholder="Try searching &quot;insights&quot;"
            className="w-40 sm:w-60 md:w-80 lg:w-100 h-8 pl-10 pr-4 bg-white rounded-full text-[13px] text-[#6B7280] placeholder:text-[#9CA3AF] focus:outline-none border-none shadow-sm transition-all"
          />
        </div>
      </div>

      {/* Profile & Actions Section */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-full shadow-sm">
          <button 
            className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-4 h-4 text-black" />
          </button>
          
          <div className="w-6 h-6 rounded-full overflow-hidden cursor-pointer border border-[#E5E7EB]">
            <Image 
              alt="Profile" 
              className="w-full h-full object-cover" 
              src="/Profile.png"
              height={100}
              width={100}
            />
          </div>
        </div>

        {/* Global Add Button - Bright Red/Crimson Accent */}
        <button 
          className="w-7 h-7 rounded-full bg-[#E11D48] hover:bg-[#BE123C] flex items-center justify-center transition-colors shadow-sm mr-1 sm:mr-4"
          aria-label="Add new item"
        >
          <Plus className="w-4 h-4 text-white" />
        </button>
      </div>
    </header>
  );
};

export default Header;