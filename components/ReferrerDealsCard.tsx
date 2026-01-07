import type { FC, ReactElement } from "react";
import { cloneElement } from "react";
import { ChevronDown, ShoppingBag } from "lucide-react";
import { FaDribbble, FaBehance } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoFilterOutline } from "react-icons/io5";
import { BiBarChart } from "react-icons/bi";
import Image from "next/image";

/* ----------------------------- Types ----------------------------- */

type IconElement = ReactElement<{ className?: string }>;

type BarVariant = "plain" | "striped" | "half";

type BarItem = {
  id: number;
  height: string;
  icon: IconElement;
  variant: BarVariant;
};

/* ----------------------------- Data ------------------------------ */

const bars: BarItem[] = [
  {
    id: 1,
    height: "h-20",
    icon: <FaBehance className="text-blue-500" />,
    variant: "half",
  },
  {
    id: 2,
    height: "h-24",
    icon: <FaDribbble className="text-[#ea4c89]" />,
    variant: "plain",
  },
  {
    id: 3,
    height: "h-16",
    icon: <FcGoogle />,
    variant: "plain",
  },
  {
    id: 4,
    height: "h-14",
    icon: (
      <Image
        src="/instagram.png"
        alt="Instagram"
        width={20}
        height={20}
      />
    ),
    variant: "plain",
  },
  {
    id: 5,
    height: "h-22",
    icon: <ShoppingBag className="text-gray-800" />,
    variant: "striped",
  },
];

/* --------------------------- Component --------------------------- */

const ReferrerDealsCard: FC = () => {
  return (
    <div className="flex h-full flex-col overflow-hidden w-60 sm:w-full sm:max-w-none lg:max-w-none">
      <div className="flex flex-1 flex-col rounded-3xl bg-[#f0f0f0] p-2 sm:p-3 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        {/* Header */}
        <div className="mb-3 sm:mb-4 flex items-center justify-between">
          <div className="flex items-center gap-0.5 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer">
            <BiBarChart className="h-5 w-5 sm:h-6 sm:w-6 -scale-x-100" />
            <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>

          <button className="flex items-center gap-1 rounded-full border bg-white px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200">
            Filters
            <IoFilterOutline className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </button>
        </div>

        {/* Bars */}
        <div className="my-2 flex items-end justify-between px-0.5 sm:px-1 gap-0.5 sm:gap-1 overflow-x-auto">
          {bars.map((bar) => (
            <div key={bar.id} className="flex flex-col items-center group cursor-pointer shrink-0">
              <div
                className={`relative w-6 sm:w-8 md:w-10 ${bar.height} overflow-hidden rounded-md bg-white flex flex-col items-center hover:shadow-md transition-all duration-300 group-hover:scale-105`}
              >
                {/* Icon INSIDE bar */}
                <div className="relative z-10 mb-0.5 sm:mb-1">
                  {cloneElement(bar.icon, {
                    className: "h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 mt-1 sm:mt-2",
                  })}
                </div>

                {/* Full striped */}
                {bar.variant === "striped" && (
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f4f6_0,#f3f4f6_2px,transparent_2px,transparent_6px)] opacity-60" />
                )}

                {/* Half striped */}
                {bar.variant === "half" && (
                  <>
                    {/* top half white */}
                    <div className="absolute top-0 h-1/2 w-full bg-white" />

                    {/* bottom half striped */}
                    <div className="absolute bottom-0 h-1/2 w-full bg-[repeating-linear-gradient(135deg,#f3f4f6_0,#f3f4f6_2px,transparent_2px,transparent_6px)] opacity-60" />
                    <div className="absolute bottom-10 h-10 w-full bg-white" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-1 text-gray-400">
          <p className="text-[9px] sm:text-[10px] leading-tight">Deals amount</p>
          <div className="flex items-center gap-1">
            <p className="truncate text-[10px] sm:text-xs font-semibold text-gray-900">
              by referrer category
            </p>
            <ChevronDown className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferrerDealsCard;
