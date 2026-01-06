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
    <div className="origin-top-left scale-[0.65]">
      {/* CARD */}
      <div className="w-full max-w-sm rounded-3xl bg-gray-50 px-2 pt-4 pb-8 shadow-sm">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <TfiAlignLeft className="h-4 w-4" />
            <ChevronDown className="h-4 w-4" />
          </div>

          <button className="flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-sm text-gray-700">
            Filters
            <IoFilterOutline className="h-4 w-4" />
          </button>
        </div>

        {/* List */}
        <div className="space-y-3">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-2xl bg-white px-3 py-1"
            >
              {/* Left */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                  {item.icon}
                </div>
                <span className="text-base font-semibold text-gray-900">
                  {item.name}
                </span>
              </div>

              {/* Right */}
              <div className="flex items-center gap-4">
                <span className="text-base font-semibold text-gray-900">
                  {item.amount}
                </span>
                <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800">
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
