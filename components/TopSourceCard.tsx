import { ChevronDown } from "lucide-react";
import { FaDribbble } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaBehance } from "react-icons/fa";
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
    icon: <FaBehance className="h-5 w-5 text-blue-500" />,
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
    <div className="flex flex-col max-h-25 w-60 sm:w-full sm:max-w-none lg:max-w-none">
      {/* CARD */}
      <div className="flex-1 rounded-3xl bg-[#f0f0f0] p-3 shadow-sm flex flex-col hover:shadow-md transition-shadow duration-300">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer">
            <TfiAlignLeft className="h-4 w-4" />
            <ChevronDown className="h-4 w-4" />
          </div>

          <button className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 text-xs text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200">
            Filters
            <IoFilterOutline className="h-3 w-3" />
          </button>
        </div>
        {/* List */}
        <div className="space-y-1 -mt-3 flex-1">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl bg-white px-2 py-1 hover:bg-gray-50 hover:shadow-sm transition-all duration-200 cursor-pointer group"
            >
              {/* Left */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </div>
                <span className="truncate text-xs font-semibold text-gray-900 group-hover:text-[#E11D48] transition-colors">
                  {item.name}
                </span>
              </div>

              {/* Right */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-900 whitespace-nowrap group-hover:text-[#E11D48] transition-colors">
                  {item.amount}
                </span>
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-800 group-hover:bg-gray-300 transition-colors">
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
