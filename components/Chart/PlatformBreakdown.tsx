import { FaDribbble } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ShoppingBagIcon, ChevronUp } from "lucide-react";
import Image from "next/image";

export default function PlatformBreakdown() {
  return (
    <div className="w-fit">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-[14px] font-medium text-black">
          Work with platforms
        </span>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#e33b5c] px-2 py-0.5 text-[12px] font-medium text-white">
            <ChevronUp size={14} />3
          </div>
          <div className="rounded-full bg-[#e33b5c] px-3 py-0.5 text-[12px] font-medium text-white">
            $156,841
          </div>
        </div>
      </div>

      {/* Platform grid */}
      <div className="grid grid-cols-[1.9fr_1fr_1fr] grid-rows-[auto_auto] gap-2 p-0.5">
        {/* Dribbble */}
        <div className="row-span-2 relative rounded-2xl bg-white px-3 py-[7px] overflow-hidden flex flex-col min-h-[95px]">
          <div className="absolute right-0 top-0 h-full w-[25%] bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

          <div className="relative z-10 flex items-center gap-1.5 mb-1">
            <div className="p-1 rounded-lg bg-pink-50">
              <FaDribbble className="h-4 w-4 text-pink-500" />
            </div>
            <span className="text-xs font-semibold text-gray-800">
              Dribbble
            </span>
          </div>

          <div className="relative z-10 mt-auto flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">45.3%</span>
            <span className="text-xl font-medium text-gray-300">$71,048</span>
          </div>
        </div>

        {/* Instagram */}
        <div className="relative rounded-2xl bg-white px-3 py-[7px] flex flex-col min-h-[54px]">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="p-1 rounded-lg bg-orange-50">
              <Image
                src="/instagram.png"
                alt="Instagram"
                width={16}
                height={16}
              />
            </div>
            <span className="text-xs font-semibold text-gray-800">
              Instagram
            </span>
          </div>

          <div className="mt-auto flex items-baseline gap-2">
            <span className="text-sm font-bold text-gray-900">28.1%</span>
            <span className="text-sm font-medium text-gray-300">$44,072</span>
          </div>
        </div>

        {/* Google + Meta */}
        <div className="grid grid-rows-[1fr_auto] gap-2">
          <div className="relative rounded-2xl bg-white/60 px-3 py-[7px] overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

            <div className="relative z-10 flex items-center gap-1.5 mb-1">
              <FcGoogle className="h-5 w-5" />
              <span className="text-xs font-semibold text-gray-800">
                Google
              </span>
            </div>

            <div className="relative z-10 mt-auto flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-gray-900">14.1%</span>
              <span className="text-[11px] font-medium text-gray-400">
                $22,114
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex rounded-xl bg-white px-3 py-1 items-center justify-between border border-gray-50 shadow-sm">
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-semibold text-gray-600">
                Meta
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-[10px] font-bold text-gray-900">
                5.4%
              </span>
              <span className="text-[9px] font-medium text-gray-400">
                $8,469
              </span>
            </div>
          </div>
        </div>

        {/* Other */}
        <div className="col-start-2 col-span-2 rounded-2xl bg-white px-3 py-1 flex items-center justify-between border border-gray-50 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-lg bg-gray-50">
              <ShoppingBagIcon className="h-3 w-3 text-gray-500" />
            </div>
            <span className="text-xs font-semibold text-gray-800">
              Other
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">7.1%</span>
            <span className="text-sm font-medium text-gray-300">
              $11,135
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
