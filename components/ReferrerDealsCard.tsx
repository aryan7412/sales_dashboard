import type { FC, ReactElement } from "react";
import { cloneElement } from "react";
import {
  BarChart3,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";
import {
  FaBehance,
  FaDribbble,
  FaGoogle,
  FaInstagram,
} from "react-icons/fa";
import { IoFilterOutline } from "react-icons/io5";

type IconElement = ReactElement<{ className?: string }>;
/* ----------------------------- Types ----------------------------- */

type BarItem = {
  id: number;
  height: string;
  icon: IconElement;
};

/* ----------------------------- Data ------------------------------ */

const bars: BarItem[] = [
  {
    id: 1,
    height: "h-20",
    icon: <FaBehance className="h-5 w-5 text-blue-500" />,
  },
  {
    id: 2,
    height: "h-24",
    icon: <FaDribbble className="h-5 w-5 text-pink-500" />,
  },
  {
    id: 3,
    height: "h-16",
    icon: <FaGoogle className="h-5 w-5 text-gray-700" />,
  },
  {
    id: 4,
    height: "h-14",
    icon: <FaInstagram className="h-5 w-5 text-pink-600" />,
  },
  {
    id: 5,
    height: "h-22",
    icon: <ShoppingBag className="h-5 w-5 text-gray-800" />,
  },
];

/* --------------------------- Component --------------------------- */

const ReferrerDealsCard: FC = () => {
  return (
    <div className="flex flex-col h-full">
      {/* CARD */}
      <div className="flex-1 rounded-3xl  bg-gray-50 p-3 shadow-sm flex flex-col">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <BarChart3 className="h-4 w-4" />
            <ChevronDown className="h-3 w-3" />
          </div>

          <button className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 text-xs text-gray-700">
            Filters
            <IoFilterOutline className="h-3 w-3" />
          </button>
        </div>

        {/* Bars */}
        <div className="my-2 flex items-end justify-between px-1">
          {bars.map((bar) => (
            <div key={bar.id} className="relative flex flex-col items-center">
              {/* Icon bubble */}
              <div className="absolute -top-3 z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow-sm border border-gray-100">
                {cloneElement(bar.icon, {
                  className: "h-3.5 w-3.5",
                })}
              </div>

              {/* Bar */}
              <div
                className={`relative w-10 ${bar.height} overflow-hidden rounded-lg bg-white`}
              >
                {/* Diagonal stripes */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f4f6_0,#f3f4f6_2px,transparent_2px,transparent_6px)] opacity-50" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-1 text-gray-400">
          <p className="text-[10px] leading-tight">Deals amount</p>
          <div className="flex items-center gap-1">
            <p className="text-xs font-semibold text-gray-900 truncate">
              by referrer category
            </p>
            <ChevronDown className="h-3 w-3 text-gray-600 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferrerDealsCard;
