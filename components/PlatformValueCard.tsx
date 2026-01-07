import React from "react";
import { FaDribbble } from "react-icons/fa";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

/* ----------------------------- Types ----------------------------- */

type BarGroup = {
  month: string;
  value: string;
  mainHeight: string;
  others: string[];
};

/* ----------------------------- Data ------------------------------ */

const barData: BarGroup[] = [
  {
    month: "Sep",
    value: "$6,901",
    mainHeight: "80%",
    others: ["65%", "35%"],
  },
  {
    month: "Oct",
    value: "$11,035",
    mainHeight: "100%",
    others: ["70%", "50%"],
  },
  {
    month: "Nov",
    value: "$9,288",
    mainHeight: "75%",
    others: ["55%", "70%"],
  },
];

/* --------------------------- Component --------------------------- */

const PlatformValueCard: React.FC = () => {
  return (
    <div className="rounded-2xl bg-[#f0f0f0] hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className=" flex items-center justify-between p-4">
        <div className="flex items-center gap-2 group">
          <FaDribbble className="h-8 w-8 text-[#d8305a] group-hover:scale-110 transition-transform duration-300" />
          <div>
            <p className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors">Platform value</p>
            <p className="flex items-center gap-1 text-sm font-medium group-hover:text-[#d8305a] transition-colors cursor-pointer">
              Dribbble
              <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </p>
          </div>
        </div>

        <div className="flex gap-0.5 rounded-lg bg-white p-0.5">
          <button className="rounded-lg bg-black px-4 py-1 text-sm font-semibold text-white hover:bg-gray-800 transition-colors duration-200">
            Revenue
          </button>
          <button className="rounded-lg bg-[#ececec] px-3 py-1 text-sm font-semibold hover:bg-gray-200 transition-colors duration-200">
            Leads
          </button>
          <button className="rounded-lg bg-[#ececec] px-2 py-1 text-sm font-semibold hover:bg-gray-200 transition-colors duration-200">
            W/L
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex">
        {/* LEFT PINK CARD */}
        <div className="flex w-40 rounded-bl-2xl rounded-tr-3xl bg-[#d6305c] text-white hover:bg-[#c11d48] transition-colors duration-300 cursor-pointer group">
          {/* Vertical label */}
          <div className="flex w-8 items-center justify-center">
            <span className="rotate-270 whitespace-nowrap text-xs tracking-wide opacity-70 group-hover:opacity-90 transition-opacity">
              Average monthly
            </span>
          </div>

          {/* Stats */}
          <div className="flex-1 space-y-4 p-4">
            <div className="group-hover:scale-105 transition-transform duration-300">
              <p className="text-xs opacity-80">Revenue</p>
              <p className="text-lg font-semibold">$18,552</p>
            </div>

            <div className="group-hover:scale-105 transition-transform duration-300">
              <p className="text-xs opacity-80">Leads</p>
              <p className="text-sm">
                373 <span className="opacity-70">97/276</span>
              </p>
            </div>

            <div className="group-hover:scale-105 transition-transform duration-300">
              <p className="text-xs opacity-80">Win/lose</p>
              <p className="text-sm">
                16% <span className="opacity-70">51/318</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CHART AREA */}
        <div className="flex-1 rounded-2xl px-2 mt-auto">
          <div className="relative flex h-20 bottom-10">
            {/* Grid lines */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
            </div>

            {/* Y axis */}
            <div className="absolute right-0 bottom-1 flex flex-col gap-y-5 text-xs text-gray-400">
              <span>$14,500</span>
              <span>$11,000</span>
              <span>$7,500</span>
              <span>$4,000</span>
            </div>

            {/* Bars */}
            <div className="flex w-full items-end justify-between px-4 max-w-80 mt-30">
              {barData.map((group, i) => (
                <div key={i} className="flex flex-col items-center">
                  {/* Bars container */}
                  <div className="flex h-24 items-end gap-0.5 translate-y-2 z-0">
                    {/* MAIN STRIPED BAR */}
                    <div
                      className="relative w-7  rounded-sm bg-[#dedede]"
                      style={{ height: group.mainHeight }}
                    >
                      {/* VALUE PILL (ATTACHED) */}
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-[#d7305e] px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                        {group.value}
                      </span>

                      {/* Diagonal stripes */}
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#cfcfcf_0,#cfcfcf_4px,transparent_4px,transparent_8px)]" />
                    </div>

                    {/* COMPARISON BARS */}
                    {group.others.map((h, j) => (
                      <div
                        key={j}
                        className="relative w-7 rounded-sm bg-[#dcdcdc]/90"
                        style={{ height: h }}
                      />
                    ))}
                  </div>

                  {/* Avatars */}
                  <div className="relative z-10 flex space-x-2.5">
                    {[
                      { src: "/Armin.png", alt: "Armin" },
                      { src: "/Eren.png", alt: "Eren" },
                      { src: "/Mikasa.png", alt: "Mikasa" },
                    ].map((user, i) => (
                      <div
                        key={i}
                        className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-white"
                      >
                        <Image
                          src={user.src}
                          alt={user.alt}
                          width={20}
                          height={20}
                          className="h-5 w-5 rounded-full border-2 border-[#f7f6f5]"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Month */}
                  <span className="mb-2 mt-1 text-[11px] font-medium text-gray-500">
                    {group.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformValueCard;
