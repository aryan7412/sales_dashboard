import { FaDribbble } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ShoppingBagIcon, ChevronUp } from "lucide-react";
import Image from "next/image";

export default function PlatformBreakdown() {
  return (
    <div className="w-fit">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[14px] font-medium text-black">
          Work with platforms
        </span>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#e33b5c] px-2 py-0.5 text-[12px] font-medium text-white">
            <ChevronUp size={14} />
            3
          </div>
          <div className="rounded-full bg-[#e33b5c] px-3 py-0.5 text-[12px] font-medium text-white">
            $156,841
          </div>
        </div>
      </div>

      {/* Platform grid */}
      <div className="grid grid-cols-[240px_190px_170px] grid-rows-[auto_auto_auto] gap-1 p-0.5">
        {/* Dribbble */}
        <div className="row-span-3 relative rounded-2xl bg-white px-2 py-0.5 overflow-hidden flex flex-col">
          <div className="absolute right-0 top-0 h-full w-[20%] bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

          <div className="relative z-10 flex items-center gap-1 mt-2 leading-none">
            <FaDribbble className="h-5 w-5 text-pink-500" />
            <span className="text-[11px] font-medium">Dribbble</span>
          </div>

          <div className="relative z-10 mt-5 flex items-end gap-1 leading-none mt-auto mb-1">
            <span className="text-[22px] font-semibold">45.3%</span>
            <span className="text-[24px] text-gray-400">$71,048</span>
          </div>
        </div>

        {/* Instagram (static image) */}
        <div className="row-span-2 relative rounded-2xl bg-white px-2 py-0.5 flex flex-col">
          <div className="flex items-center gap-1 mt-2 leading-none">
            <Image
              src="/instagram.png"
              alt="Instagram"
              width={20}
              height={20}
            />
            <span className="text-[11px] font-medium">Instagram</span>
          </div>

          <div className="mt-4 leading-none mt-auto mb-1.5">
            <span className="text-[14px] font-semibold">28.1%</span>{" "}
            <span className="text-[14px] text-gray-400">$44,072</span>
          </div>
        </div>

        {/* Google */}
        <div className="row-span-2 grid grid-rows-[7fr_3fr] gap-0.5">
          <div className="relative rounded-2xl bg-white px-2 py-0.5 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f3f3_0px,#f3f3f3_2px,transparent_2px,transparent_6px)]" />

            <div className="relative z-10 flex items-center gap-1 leading-none mt-1">
              <FcGoogle className="h-7 w-7" />
              <span className="text-[14px] font-medium">Google</span>
            </div>

            <div className="relative z-10 leading-none mt-auto mb-1">
              <span className="text-[14px] font-semibold">14.1%</span>{" "}
              <span className="text-[14px] text-gray-400">$22,114</span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex rounded-xl bg-white px-4 py-px items-center">
            <div className="flex items-center gap-1 leading-none">
              <div className="h-2 w-2 rounded-full bg-black" />
              <span className="text-[10px] font-medium">Meta</span>
            </div>

            <div className="ml-auto leading-none">
              <span className="text-[12px] font-semibold">5.4%</span>{" "}
              <span className="text-[12px] text-gray-400">$8,469</span>
            </div>
          </div>
        </div>

        {/* Other */}
        <div className="col-start-2 col-span-2 rounded-2xl bg-white px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBagIcon className="h-4 w-4" />
            <span className="text-[14px] font-medium leading-none">
              Other
            </span>
          </div>

          <div className="flex items-center gap-1 leading-none">
            <span className="text-[14px] font-semibold">7.1%</span>
            <span className="text-[14px] text-gray-400">$11,135</span>
          </div>
        </div>
      </div>
    </div>
  );
}
