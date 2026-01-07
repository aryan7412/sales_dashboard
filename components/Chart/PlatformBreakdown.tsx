import { FaDribbble } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ShoppingBagIcon } from "lucide-react";
import Image from "next/image";
import ChevronUpDouble from "@/components/Chart/ChevronUpDouble";
import { BsMedium } from "react-icons/bs";

export default function PlatformBreakdown() {
  return (
    <div className="w-full overflow-hidden">
      {/* Header */}
      <div className="mb-1 flex flex-col sm:flex-row items-start sm:items-center justify-between px-1 gap-2">
        <span className="text-xs sm:text-[14px] font-medium text-black">
          Work with platforms
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#e33b5c] px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[12px] font-medium text-white">
            <ChevronUpDouble />3
          </div>
          <div className="rounded-full bg-[#e33b5c] px-2 sm:px-3 py-0.5 text-[10px] sm:text-[12px] font-medium text-white">
            $156,841
          </div>
        </div>
      </div>

      {/* Platform grid */}
      <div className="grid grid-cols-[1.9fr_1fr_1fr] grid-rows-[auto_auto] gap-1.5 sm:gap-2 p-0.5 overflow-hidden">
        {/* Dribbble */}
        <div className="row-span-2 relative rounded-xl sm:rounded-2xl bg-white px-2 sm:px-3 py-1.5 sm:py-1.75 overflow-hidden flex flex-col min-h-20 sm:min-h-23.75">
          <div className="absolute right-0 top-0 h-full w-[25%] bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

          <div className="relative z-10 flex items-center gap-1 sm:gap-1.5 mb-1">
            <div className="p-0.5 sm:p-1 rounded-lg">
              <FaDribbble className="h-3 w-3 sm:h-4 sm:w-4 text-pink-500" />
            </div>
            <span className="text-[10px] sm:text-xs font-semibold text-gray-800">
              Dribbble
            </span>
          </div>

          <div className="relative z-10 mt-auto flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-lg sm:text-2xl font-bold text-gray-900">45.3%</span>
            <span className="text-base sm:text-xl font-semibold text-gray-300">$71,048</span>
          </div>
        </div>

        {/* Instagram */}
        <div className="relative rounded-xl sm:rounded-2xl bg-white px-2 sm:px-3 py-1.5 sm:py-1.75 flex flex-col min-h-12 sm:min-h-13.5">
          <div className="flex items-center gap-1 sm:gap-1.5 mb-1">
            <div className="p-0.5 sm:p-1 rounded-lg">
              <Image
                src="/instagram.png"
                alt="Instagram"
                width={14}
                height={14}
                className="sm:w-4 sm:h-4"
              />
            </div>
            <span className="text-[10px] sm:text-xs font-semibold text-gray-800">
              Instagram
            </span>
          </div>

          <div className="mt-auto flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-xs sm:text-sm font-bold text-gray-900">28.1%</span>
            <span className="text-xs sm:text-sm font-medium text-gray-300">$44,072</span>
          </div>
        </div>

        {/* Google + Meta */}
        <div className="grid grid-rows-[1fr_auto] gap-1.5 sm:gap-2">
          <div className="relative rounded-xl sm:rounded-2xl bg-white/60 px-2 sm:px-3 py-1.5 sm:py-1.75 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

            <div className="relative z-10 flex items-center gap-1 sm:gap-1.5 mb-1">
              <FcGoogle className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-[10px] sm:text-xs font-semibold text-gray-800">
                Google
              </span>
            </div>

            <div className="relative z-10 mt-auto flex items-baseline gap-1 sm:gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-gray-900">14.1%</span>
              <span className="text-[10px] sm:text-[11px] font-medium text-gray-400">
                $22,114
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex rounded-lg sm:rounded-xl bg-white px-2 sm:px-3 py-0.5 sm:py-1 space-x-1.5 sm:space-x-2 border border-gray-50 shadow-sm">
            <BsMedium className="h-3 w-3 sm:h-4 sm:w-4"/>
            <div className="flex items-baseline gap-0.5 sm:gap-1">
              <span className="text-[9px] sm:text-[10px] font-bold text-gray-900">
                5.4%
              </span>
              <span className="text-[8px] sm:text-[9px] font-medium text-gray-400">
                $8,469
              </span>
            </div>
          </div>
        </div>

        {/* Other */}
        <div className="col-start-2 col-span-2 rounded-xl sm:rounded-2xl bg-white px-2 sm:px-3 py-0.5 sm:py-1 flex items-center justify-between border border-gray-50 shadow-sm">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="p-0.5 sm:p-1 rounded-lg">
              <ShoppingBagIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-gray-500" />
            </div>
            <span className="text-[10px] sm:text-xs font-semibold text-gray-800">
              Other
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xs sm:text-sm font-bold text-gray-900">7.1%</span>
            <span className="text-xs sm:text-sm font-medium text-gray-300">
              $11,135
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
