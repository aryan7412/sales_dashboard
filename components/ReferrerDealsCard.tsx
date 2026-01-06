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
    <div className="origin-top-left scale-[0.65]">
      {/* CARD */}
      <div className="w-full max-w-sm rounded-3xl bg-gray-50 p-5 shadow-sm">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <BarChart3 className="h-5 w-5" />
            <ChevronDown className="h-4 w-4" />
          </div>

          <button className="flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-sm text-gray-700 shadow-sm">
            Filters
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Bars */}
        <div className="mb-6 flex items-end justify-between gap-4">
          {bars.map((bar) => (
            <div key={bar.id} className="relative flex flex-col items-center">
              {/* Icon bubble */}
              <div className="absolute -top-5 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-md">
                {bar.icon}
              </div>

              {/* Bar */}
              <div
                className={`relative w-14 ${bar.height} overflow-hidden rounded-2xl bg-white`}
              >
                {/* Diagonal stripes */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#e5e7eb_0,#e5e7eb_4px,transparent_4px,transparent_10px)]" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-gray-400">
          <p className="text-sm">Deals amount</p>
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold text-gray-900">
              by referrer category
            </p>
            <ChevronDown className="h-4 w-4 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferrerDealsCard;
