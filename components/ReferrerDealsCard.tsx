import type { FC, ReactNode } from "react";
import {
  BarChart3,
  ChevronDown,
  SlidersHorizontal,
  ShoppingBag,
} from "lucide-react";
import {
  FaBehance,
  FaDribbble,
  FaGoogle,
  FaInstagram,
} from "react-icons/fa";

type BarItem = {
  id: number;
  height: string;
  icon: ReactNode;
};

const bars: BarItem[] = [
  {
    id: 1,
    height: "h-36",
    icon: <FaBehance className="h-5 w-5 text-blue-500" />,
  },
  {
    id: 2,
    height: "h-44",
    icon: <FaDribbble className="h-5 w-5 text-pink-500" />,
  },
  {
    id: 3,
    height: "h-28",
    icon: <FaGoogle className="h-5 w-5 text-gray-700" />,
  },
  {
    id: 4,
    height: "h-24",
    icon: <FaInstagram className="h-5 w-5 text-pink-600" />,
  },
  {
    id: 5,
    height: "h-40",
    icon: <ShoppingBag className="h-5 w-5 text-gray-800" />,
  },
];

const ReferrerDealsCard: FC = () => {
  return (
    // 🔹 SCALE WRAPPER (35% smaller)
    <div className="flex flex-col h-full">
      {/* CARD */}
      <div className="flex-1 rounded-3xl bg-gray-50 p-4 shadow-sm">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <BarChart3 className="h-4 w-4" />
            <ChevronDown className="h-3 w-3" />
          </div>

          <button className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 text-xs text-gray-700 shadow-sm">
            Filters
            <SlidersHorizontal className="h-3 w-3" />
          </button>
        </div>

        {/* Bars */}
        <div className="mb-4 flex items-end justify-between gap-2">
          {bars.map((bar) => (
            <div key={bar.id} className="relative flex flex-col items-center">
              {/* Icon bubble */}
              <div className="absolute -top-3 z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow-sm border border-gray-100">
                {React.cloneElement(bar.icon as React.ReactElement, { className: 'h-3.5 w-3.5' })}
              </div>

              {/* Bar */}
              <div
                className={`relative w-8 ${bar.height.replace('h-44', 'h-24').replace('h-36', 'h-20').replace('h-28', 'h-16').replace('h-24', 'h-14').replace('h-40', 'h-22')} overflow-hidden rounded-xl bg-white`}
              >
                {/* Diagonal stripes */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#f3f4f6_0,#f3f4f6_2px,transparent_2px,transparent_6px)] opacity-50" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-gray-400 mt-auto">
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
