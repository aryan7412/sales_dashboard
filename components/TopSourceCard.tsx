import { ChevronDown } from "lucide-react";
import { FaDribbble } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaBehanceSquare } from "react-icons/fa";
import { IoFilterOutline } from "react-icons/io5";
import { TfiAlignLeft } from "react-icons/tfi";
import Image from "next/image";

const data = [
  {
    name: "Dribbble",
    amount: "$227,459",
    percent: "43%",
    icon: <FaDribbble className="h-5 w-5 text-pink-500" />,
  },
  {
    name: "Instagram",
    amount: "$142,823",
    percent: "27%",
    icon: (
      <Image
        src="/instagram.png"
        alt="Instagram"
        width={20}
        height={20}
      />
    ),
  },
  {
    name: "Behance",
    amount: "$89,935",
    percent: "11%",
    icon: <FaBehanceSquare className="h-5 w-5 text-blue-500" />,
  },
  {
    name: "Google",
    amount: "$37,028",
    percent: "7%",
    icon: <FcGoogle className="h-5 w-5 text-red-500" />,
  },
];

export default function TopSourcesCard() {
  return (
    // 🔹 SCALE WRAPPER (35% smaller)
    <div className="flex flex-col h-full">
      {/* CARD */}
      <div className="flex-1 rounded-3xl bg-gray-50 px-3 py-4 shadow-sm">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <TfiAlignLeft className="h-4 w-4" />
            <ChevronDown className="h-4 w-4" />
          </div>

          <button className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 text-xs text-gray-700">
            Filters
            <IoFilterOutline className="h-3 w-3" />
          </button>
        </div>

        {/* List */}
        <div className="space-y-2">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl bg-white px-2 py-1"
            >
              {/* Left */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100">
                  {item.icon}
                </div>
                <span className="truncate text-xs font-semibold text-gray-900">
                  {item.name}
                </span>
              </div>

              {/* Right */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-900 whitespace-nowrap">
                  {item.amount}
                </span>
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-800">
                  {item.percent}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
