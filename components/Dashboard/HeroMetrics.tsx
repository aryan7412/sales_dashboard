"use client";

import React from 'react';
import {
  Plus,
  Share2,
  Download,
  Upload,
  ChevronDown,
  TrendingUp,
  Star,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import { IoMdSwitch } from "react-icons/io";
import ChevronUpDouble from '@/components/Chart/ChevronUpDouble';

const HeroMetrics = () => {
  return (
    <div className="w-full">
      {/* Top Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 w-full -mb-2">
        <div className="flex w-full sm:w-auto items-center gap-2">
          {/* Add User Button */}
          <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Plus className="w-4 h-4 text-black" />
          </button>

          {/* User Chips */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-full pl-1 pr-3 py-1 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="w-5 h-5 rounded-full overflow-hidden relative">
              <Image
                alt="Armin A."
                className="w-full h-full object-cover"
                src="/Armin.png"
                height={100}
                width={100}
              />
            </div>
            <span className="text-[13px] text-gray-700 font-medium">Armin A.</span>
          </div>

          <div className="flex items-center gap-2 border border-gray-200 rounded-full pl-1 pr-3 py-1 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="w-5 h-5 rounded-full overflow-hidden relative">
              <Image
                alt="Eren Y."
                className="w-full h-full object-cover"
                src="/Eren.png"
                height={100}
                width={100}
              />
            </div>
            <span className="text-[13px] text-gray-700 font-medium">Eren Y.</span>
          </div>

          <div className="flex items-center gap-2 border border-gray-200 rounded-full pl-1 pr-3 py-1 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="w-5 h-5 rounded-full overflow-hidden relative">
              <Image
                alt="Mikasa A."
                className="w-full h-full object-cover"
                src="/Mikasa.png"
                height={100}
                width={100}
              />
            </div>
            <span className="text-[13px] text-gray-700 font-medium">Mikasa A.</span>
          </div>

          {/* Simple Circle Avatar */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-full p-1">
            <div className="w-5 h-5 rounded-full bg-[#1F2937] flex items-center justify-center overflow-hidden">
              <span className="text-[10px] font-semibold text-white">C</span>
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className="hidden sm:flex items-center gap-1">
          <button className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <IoMdSwitch className="w-3.5 h-3.5 text-black" />
          </button>
          <button className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Download className="w-3.5 h-3.5 text-black" />
          </button>
          <button className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Upload className="w-3.5 h-3.5 text-black" />
          </button>
        </div>
      </div>

      {/* Title and Timeframe row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-1 gap-2">
        <h1 className="text-[26px] font-bold text-[#b9bbbd] tracking-wider">New report</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {/* Toggle Switch */}
            <button className="relative w-10 h-5.5 rounded-full transition-colors bg-[#111827]">
              <div className="absolute top-0.75 w-4 h-4 bg-white rounded-full transition-all duration-200 shadow-sm right-0.75"></div>
            </button>
            <span className="text-[13px] text-[#6B7280]">Timeframe</span>
          </div>
          <button className="flex items-center gap-2 px-3 py-1 bg-[#E5E7EB]/50 border border-[#E5E7EB] rounded-full text-xs font-medium text-[#374151] hover:border-gray-300 transition-colors whitespace-nowrap">
            <span>Sep 1 - Nov 30, 2023</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Main KPI Strips */}
      <div className="flex flex-col xl:flex-row items-stretch xl:items-start justify-between mb-8 gap-4">
        {/* Revenue Display */}
        <div className="shrink-0">
          <p className="text-[14px] font-bold text-gray-800 mb-1 tracking-wider">Revenue</p>
          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-baseline">
              <span className="text-[36px] font-bold text-gray-900 tracking-tight">$528,976</span>
              <span className="text-[36px] font-bold text-gray-300">.82</span>
            </div>
            <div className="flex items-center gap-1 bg-[#D62C56] text-white text-[12px] font-bold px-2 py-0.5 rounded-full">
              <ChevronUpDouble />
              7.9%
            </div>
            <span className="text-[12px] font-bold text-white bg-[#D62C56] px-2 py-0.5 rounded-full">
              $27,335.09
            </span>
          </div>
          <button className="flex items-center gap-1 text-[13px] text-gray-500 hover:text-gray-700 transition-colors">
            <span>vs prev.</span>
            <span className="text-gray-800 font-semibold">$501,641.73</span>
            <span className="text-gray-500">Jun 1 - Aug 31, 2023</span>
            <ChevronDown className="w-4 h-4 text-gray-800" />
          </button>
        </div>

        {/* Quick KPI Cards Grid */}
        <div className="flex flex-wrap xl:flex-nowrap items-center gap-3 w-full xl:w-auto">
          {/* Top Sales */}
          <div className="relative inline-block">
            {/* GREY BACK PLATE */}
            <div className="absolute left-1/2 top-1/2 h-[110%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-gray-100" />

            {/* REAL CARD */}
            <div className="relative bg-white rounded-xl px-4 py-3 min-w-[150px] border border-gray-100">
              <p className="text-[11px] font-medium text-gray-400 mb-1 uppercase tracking-wider">
                Top sales
              </p>

              <p className="text-[18px] font-bold text-gray-900 mb-1.5">
                72
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full overflow-hidden">
                    <Image
                      src="/Mikasa.png"
                      alt="Mikasa"
                      width={20}
                      height={20}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-gray-500">
                    Mikasa
                  </span>
                </div>

                <button className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center">
                  <ChevronRight className="w-3.5 h-3.5 text-gray-800" />
                </button>
              </div>
            </div>
          </div>

          {/* Best Deal */}
          <div className="relative inline-block">
            {/* BACK PLATE (narrower & taller) */}
            <div className="absolute left-1/2 top-1/2 h-[110%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-gray-200" />

            {/* REAL CARD */}
            <div className="relative bg-[#1F2937] rounded-xl px-4 py-3 min-w-42.5 flex-1 xl:flex-none">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                  Best deal
                </p>
                <Star className="w-3 h-3 text-gray-500 " />
              </div>

              <p className="text-[18px] font-bold text-white mb-1.5">
                $42,300
              </p>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-gray-200">
                  Rolf Inc.
                </span>

                <button className="w-6 h-6 rounded-md bg-white flex items-center justify-center hover:bg-white/20 transition-colors">
                  <ChevronRight className="w-3.5 h-3.5 text-black" />
                </button>
              </div>
            </div>
          </div>


          {/* Deals Count */}
          <div className="px-4 py-3 min-w-18.75 border-2 border-gray-100 rounded-xl bg-white flex-1 xl:flex-none text-center">
            <p className="text-[11px] text-gray-400 font-medium mb-1 uppercase tracking-wider">Deals</p>
            <p className="text-[13px] font-bold text-white bg-gray-300 rounded-lg">256</p>
            <div className="flex items-center justify-center gap-0.5 text-xs text-gray-400 font-bold">
              <div className='flex'> <div className='rotate-180'><ChevronUpDouble /></div> 5</div>
            </div>
          </div>

          {/* Value KPI */}
          <div className="px-4 py-3 min-w-18.75 border-2 border-[#E11D48] rounded-xl bg-white flex-1 xl:flex-none text-center">
            <p className="text-[11px] text-gray-400 font-medium mb-1 uppercase tracking-wider">Value</p>
            <div className="bg-[#E11D48] text-white rounded-lg py-0.5 px-1 mb-1">
              <p className="text-[13px] font-bold">528k</p>
            </div>
            <div className="flex items-center justify-center gap-0.5 text-xs text-[#E11D48] font-bold">
              <ChevronUpDouble />
              <span>7.9%</span>
            </div>
          </div>

          {/* Win Rate */}
          <div className="px-4 py-3 min-w-21.25 border-2 border-gray-100 rounded-xl bg-white flex-1 xl:flex-none text-center">
            <p className="text-[11px] text-gray-400 font-medium mb-1 uppercase tracking-wider">Win rate</p>
            <p className="text-[13px] font-bold text-white bg-gray-300 rounded-lg">44%</p>
            <div className="flex items-center justify-center gap-0.5 text-xs text-gray-400 font-bold">
              <ChevronUpDouble />
              <span>1.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroMetrics;
