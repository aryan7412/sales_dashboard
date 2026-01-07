"use client";

import React from "react";
import {
  FileText,
  Command,
  Settings,
  Star,
  ChevronDown,
  Plus,
  ChevronUp,
  Waypoints,
  RotateCcw
} from "lucide-react";
import { TbBrandHipchat } from "react-icons/tb"
import { PiExcludeSquareLight } from "react-icons/pi";
import { LuSquareStack } from "react-icons/lu";
import { Circle } from "lucide-react";


const Sidebar = () => {
  return (
    <div className="flex h-full select-none">
      {/* Primary Icon Sidebar (Narrow Left) */}
      <aside className="w-15 bg-[#F4F0F0] flex flex-col items-center border-r border-gray-200/50 h-screen sticky top-0 hidden lg:flex">
        <div className="flex flex-col items-center pt-4 pb-2 w-full">
          {/* Brand Logo */}
          <div className="w-9 h-9 rounded-full bg-[#0F172A] flex items-center justify-center mb-10">
            <span className="text-white font-bold text-xl">C</span>
          </div>

          {/* Navigation Icons */}
          <div className="flex flex-col items-center gap-3">
            <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <Waypoints className="w-5 h-5 text-gray-800" />
            </button>

            <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-[#E11D48] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-1.5 h-1.5 bg-white rounded-[1px]"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-[1px]"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-[1px]"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-[1px]"></div>
              </div>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <FileText className="w-5 h-5 text-gray-800" />
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <Command className="w-5 h-5 text-gray-800" />
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <PiExcludeSquareLight className="w-5 h-5 text-gray-800 rotate-90" />
            </button>
          </div>
        </div>

        {/* Bottom Icons */}
        <div className="mt-auto flex flex-col items-center gap-5 pb-6">
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors relative shadow-sm">
            <div className="relative">
              <TbBrandHipchat className="h-5.5 w-5.5 text-gray-800" />
              <Circle
                className="
                    absolute -top-2 -right-1.5
                    h-2.5 w-2.5
                    text-[#E11D48]
                    stroke-7
                    bg-white
                    rounded-full
                  "
              />
            </div>
          </button>
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm">
            <Settings className="w-5.5 h-5.5 text-gray-800" />
          </button>
        </div>
      </aside>

      {/* Secondary Tree Navigation (Wide Right) */}
      <aside className="w-50 bg-[#F4F0F0] flex flex-col h-screen overflow-y-auto scrollbar-hide border-r border-gray-200/50 sticky top-0 hidden lg:flex">
        <button className="flex items-center gap-1.5 px-4 pt-5 pb-3 hover:opacity-80 transition-opacity">
          <span className="text-[15px] font-semibold text-gray-800">Codename.com</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>

        {/* Top Links */}
        <div className="px-4 pb-2 space-y-0.5">
          <button className="flex items-center gap-2.5 w-full py-1.25 text-gray-400 hover:text-gray-600 transition-colors">
            <Star className="w-4 h-4" />
            <span className="text-[13px]">Starred</span>
          </button>
          <button className="flex items-center gap-2.5 w-full py-1.25 text-gray-400 hover:text-gray-600 transition-colors">
            <RotateCcw className="w-4 h-4" />
            <span className="text-[13px]">Recent</span>
          </button>
        </div>

        {/* Direct Links */}
        <div className="px-4 mt-2 mb-1">
          <button className="w-full py-1.5 text-left text-[13px] font-semibold text-gray-800 hover:text-gray-600 transition-colors">
            Sales list
          </button>
          <button className="w-full py-1.5 text-left text-[13px] font-semibold text-gray-800 hover:text-gray-600 transition-colors">
            Goals
          </button>
        </div>

        {/* Dashboard Section */}
        <div className="px-4 py-1">
          <div className="flex items-center justify-between py-1.5">
            <span className="text-[13px] font-semibold text-gray-800">Dashboard</span>
            <button className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mt-1">
            <TreeItem label="Codename" />
            <div className="relative">
              <div className="absolute left-0 w-px bg-gray-300 top-0 bottom-0"></div>
              <div className="absolute left-0 top-3.5 w-3 h-px bg-gray-300"></div>
              <button className="flex items-center justify-between w-full py-0.5 pl-5 text-gray-800 hover:text-gray-900 transition-colors">
                <span className="text-[13px] font-normal">Shared with me</span>
                <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
              </button>

              <div className="ml-5">
                <TreeItem label="Cargo2go" />
                <TreeItem label="Cloud3r" badge={2} />
                <TreeItem label="Idioma" />
                <TreeItem label="Syllables" />
                <TreeItem label="x-0b" isLast />
              </div>
            </div>
          </div>
        </div>

        {/* Reports Section */}
        <div className="px-4 py-1 mt-2">
          <div className="flex items-center justify-between py-1.5">
            <span className="text-[13px] font-semibold text-gray-800">Reports</span>
            <button className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mt-1">
            <div className="relative">
              <div className="absolute left-0 w-px bg-gray-300 top-0 bottom-0"></div>
              <div className="absolute left-0 top-3.5 w-3 h-px bg-gray-300"></div>
              <button className="flex items-center justify-between w-full py-0.5 pl-5 text-gray-800 hover:text-gray-900 transition-colors">
                <span className="text-[13px] font-normal">Share with me</span>
                <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <div className="ml-5">
                <TreeItem label="Deals by user" />
                <TreeItem label="Deal duration" isLast />
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-0 w-px bg-gray-300 top-0 bottom-0"></div>
              <div className="absolute left-0 top-3.5 w-3 h-px bg-gray-300"></div>
              <button className="flex items-center justify-between w-full py-0.5 pl-5 text-gray-800 hover:text-gray-900 transition-colors">
                <span className="text-[13px] font-normal">My reports</span>
                <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <div className="ml-5">
                <TreeItem label="Emails received" />
                <TreeItem label="Deal duration" />
                <TreeItem label="New report" isActive />
                <TreeItem label="Analytics" badge={7} isLast />
              </div>
            </div>
          </div>
        </div>

        {/* Manage Folders */}
        <div className="px-4 py-3 ">
          <button className="flex items-center gap-2.5 text-[13px] text-gray-500 hover:text-gray-700 transition-colors">
            <LuSquareStack className="w-4 h-4 rotate-90" />
            <span>Manage folders</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

interface TreeItemProps {
  label: string;
  badge?: number;
  isLast?: boolean;
  isActive?: boolean;
}

const TreeItem = ({ label, badge, isLast, isActive }: TreeItemProps) => {
  return (
    <div className="relative flex items-center">
      <div className={`absolute left-0 w-px bg-gray-300 ${isLast ? "h-3.5 top-0" : "h-full top-0"}`}></div>
      <div className="absolute left-0 top-3.5 w-3 h-px bg-gray-300"></div>
      <button
        className={`flex items-center justify-between w-full py-0.5 transition-colors pl-5 ${isActive ? "text-[#E11D48] font-semibold" : "text-gray-800 hover:text-gray-900"
          }`}
      >
        <span className="text-[13px] leading-6.5 block truncate">{label}</span>
        {badge && (
          <span className="text-[10px] font-semibold min-w-4.25 h-4.25 flex items-center justify-center rounded-lg bg-[#E11D48] text-white">
            {badge}
          </span>
        )}
      </button>
    </div>
  );
};

export default Sidebar;
