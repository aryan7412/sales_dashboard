import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { ChevronUp, ChevronDown, Star, MoveUpRight } from "lucide-react";
import StatsRow from "@/components/Chart/StatsRow";
import { StatsTableHeader } from "@/components/Chart/StatsTableHeader";
import PlatformBreakdown from "@/components/Chart/PlatformBreakdown";
import { AiOutlineBehanceSquare } from "react-icons/ai";
import { FaDribbble } from "react-icons/fa";
import Image from "next/image";

/* ----------------------------- Types ----------------------------- */

type ChartDataPoint = {
  x: number;
  a: number;
  b: number;
};

type WeekMarker = {
  x: number;
  label: string;
};

/* ----------------------------- Data ------------------------------ */

const data: ChartDataPoint[] = [
  { x: 0, a: 50, b: 76 },
  { x: 1, a: 40, b: 80 },
  { x: 2, a: 30, b: 60 },
  { x: 3, a: 50, b: 30 },
  { x: 4, a: 39, b: 60 },
  { x: 5, a: 40, b: 50 },
  { x: 6, a: 30, b: 44 },
  { x: 7, a: 50, b: 36 },
  { x: 8, a: 67, b: 30 },
  { x: 9, a: 60, b: 80 },
  { x: 10, a: 40, b: 74 },
  { x: 11, a: 60, b: 70 },
  { x: 12, a: 50, b: 66 },
  { x: 13, a: 29, b: 54 },
  { x: 14, a: 67, b: 80 },
  { x: 15, a: 45, b: 29 },
  { x: 16, a: 60, b: 51 },
  { x: 17, a: 70, b: 60 },
  { x: 18, a: 100, b: 44 },
  { x: 19, a: 110, b: 70 },
  { x: 20, a: 120, b: 30 },
  { x: 21, a: 81, b: 23 },
  { x: 22, a: 75, b: 81 },
  { x: 23, a: 70, b: 54 },
  { x: 24, a: 40, b: 73 },
  { x: 25, a: 20, b: 36 },
  { x: 26, a: 60, b: 69 },
  { x: 27, a: 80, b: 70 },
  { x: 28, a: 60, b: 56 },
  { x: 29, a: 30, b: 44 },
  { x: 30, a: 20, b: 20 },
  { x: 31, a: 44.4, b: 30 },
  { x: 32, a: 56, b: 60 },
  { x: 33, a: 70, b: 80 },
  { x: 34, a: 69, b: 60 },
  { x: 35, a: 36, b: 20 },
  { x: 36, a: 73, b: 40 },
  { x: 37, a: 54, b: 70 },
  { x: 38, a: 81, b: 75 },
  { x: 39, a: 23, b: 81 },
  { x: 40, a: 30, b: 120 },
  { x: 41, a: 70, b: 110 },
  { x: 42, a: 44, b: 100 },
  { x: 43, a: 60, b: 70 },
  { x: 44, a: 51, b: 60 },
  { x: 45, a: 29, b: 45 },
  { x: 46, a: 80, b: 67 },
  { x: 47, a: 54, b: 29 },
  { x: 48, a: 66, b: 50 },
  { x: 49, a: 70, b: 60 },
  { x: 50, a: 74, b: 40 },
  { x: 51, a: 80, b: 60 },
  { x: 52, a: 30, b: 67 },
  { x: 53, a: 36, b: 50 },
  { x: 54, a: 44, b: 30 },
  { x: 55, a: 50, b: 40 },
  { x: 56, a: 60, b: 39 },
  { x: 57, a: 30, b: 50 },
  { x: 58, a: 60, b: 30 },
  { x: 59, a: 80, b: 40 },
  { x: 60, a: 76, b: 50 },
];

const weeks: WeekMarker[] = [
  { x: 0, label: "W1" },
  { x: 12, label: "W3" },
  { x: 24, label: "W5" },
  { x: 36, label: "W7" },
  { x: 48, label: "W9" },
  { x: 60, label: "W11" },
];

/* --------------------------- Component --------------------------- */

export default function SalesInsightsCard() {
  return (
    <div className="overflow-hidden">
      {/* Stats header */}
      <div className="mb-0.5 space-y-1 overflow-x-auto">
        <StatsTableHeader />
        <div className="min-w-[600px] md:min-w-0">
          <StatsRow
            avatar="/Armin.png"
            name="Armin A."
            bg=" shadow-sm bg-white"
            amount="$209,633"
            stats={[
              { value: 41, variant: "dark" },
              { value: 118, variant: "light" },
              { value: "0.84", variant: "transparent" },
              { value: "31%", variant: "transparent" },
              { value: 12, variant: "dark" },
              { value: 29, variant: "light" },
            ]}
            salesClass="w-[100px] -translate-x-6"
            revenueClass="w-[110px] -translate-x-4"
            leadsClass="w-[90px] -translate-x-7 space-x-4"
            kpiClass="w-[60px] -translate-x-5"
          />
        </div>
      </div>

      {/* Main content */}
      <div
        className="rounded-3xl px-2 sm:px-3 py-1 w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #f2f6f8 0%, #f4ebf1 50%, #f8e6e4 100%), linear-gradient(225deg, #fdf7f2 0%, transparent 60%)",
        }}

      >
        {/* Secondary row */}
        <div className="mb-2 -ml-2 sm:-ml-3 flex overflow-x-auto">
          <div className="min-w-[500px] md:min-w-0 flex-1">
            <StatsRow
              avatar="/Mikasa.png"
              name="Mikasa A."
              amount="$156,841"
              stats={[
                { value: 54, variant: "dark" },
                { value: 103, variant: "light" },
                { value: "0.89", variant: "transparent" },
                { value: "39%", variant: "transparent" },
                { value: 21, variant: "dark" },
                { value: 33, variant: "transparent" },
              ]}
              bg="transparent"
              salesClass="w-[80px] -translate-x-6"
              revenueClass="w-[110px] translate-x-1"
              leadsClass="w-[90px] -translate-x-2 space-x-4"
              kpiClass="w-[60px] "
            />
          </div>
          <span className="bg-[#d72f59] rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center mt-2 ml-2 shrink-0">
            <ChevronUp size={12} className="sm:w-3.5 sm:h-3.5 text-white" />
          </span>
        </div>

        {/* Pills row */}
        <div className="mb-1 flex gap-1.5 sm:gap-2 px-1 overflow-x-auto">
          <div className="rounded-full bg-white/60 px-2 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-medium text-gray-700 shadow-xs border border-white/40 whitespace-nowrap shrink-0">
            Top sales 💪
          </div>
          <div className="rounded-full bg-white/60 px-2 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-medium text-gray-700 shadow-xs border border-white/40 whitespace-nowrap shrink-0">
            Sales streak 🔥
          </div>
          <div className="rounded-full bg-white/60 px-2 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-medium text-gray-700 shadow-xs border border-white/40 whitespace-nowrap shrink-0">
            Top review 👍🏼
          </div>
        </div>

        <div className="overflow-hidden">
          <PlatformBreakdown />
        </div>

        {/* Header */}
        <div className="mb-2 mt-1 flex items-center justify-between">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-800">
            Sales dynamic
          </h3>
          <MoveUpRight size={14} className="sm:w-4 sm:h-4 text-gray-400" />
        </div>

        {/* Chart */}
        <div className="relative h-24 sm:h-28 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 flex justify-between px-1 sm:px-2 text-[9px] sm:text-[11px] text-gray-400">
            {weeks.map((w) => (
              <span key={w.x}>{w.label}</span>
            ))}
          </div>

          <div className="absolute inset-0 pt-5 sm:pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 4, right: 2, bottom: 12, left: 2 }}
              >
                <XAxis dataKey="x" hide domain={[-2, 62]} />
                <YAxis hide />

                {weeks.map((w) => (
                  <ReferenceLine
                    key={w.x}
                    x={w.x}
                    stroke="#bbaeae"
                    strokeDasharray="3 3"
                  />
                ))}

                <Line
                  type="monotone"
                  dataKey="b"
                  stroke="#f2b89b"
                  strokeWidth={1.2}
                  strokeDasharray="4 4"
                  dot={false}
                />

                <Line
                  type="monotone"
                  dataKey="a"
                  stroke="#e11d48"
                  strokeWidth={1.8}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="translate-y-20 sm:translate-y-25">
            <div className="h-0.5 sm:h-1 w-full rounded-full bg-linear-to-r from-red-400 via-yellow-400 to-green-400" />

            {/* Behance marker */}
            <div className="absolute -top-1.5 sm:-top-2 left-[12%] flex items-center gap-0.5 sm:gap-1">
              <div className="relative flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-md bg-[#f4ecf1] text-blue-600">
                <AiOutlineBehanceSquare size={14} className="sm:w-[18px] sm:h-[18px] rounded-xl" />
              </div>

                <div className="absolute -top-1 sm:-top-1.5 left-2.5 sm:left-3 flex h-2.5 w-2.5 sm:h-3 sm:w-3 items-center justify-center rounded-full bg-[#d6305c] ">
                  <ChevronUp size={8} className="sm:w-2.5 sm:h-2.5 text-white" />
                </div>
            </div>

            {/* Dribbble marker */}
            <div className="absolute -top-2 sm:-top-2.5 left-[48%] flex items-center justify-center bg-[#f5e8eb] w-5 h-5 sm:w-6 sm:h-6">
              <div className="relative flex h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 items-center justify-center rounded-sm bg-[#d6305c] text-white shadow">
                <FaDribbble size={10} className="sm:w-3 sm:h-3" />
              </div>

              <div className="absolute -top-0.5 sm:-top-1 left-3.5 sm:left-4 flex h-2.5 w-2.5 sm:h-3 sm:w-3 items-center justify-center rounded-full bg-black">
                <ChevronDown size={8} className="sm:w-2.5 sm:h-2.5 text-white" />
              </div>
            </div>

            {/* User / Star marker */}
            <div className="absolute -top-1.5 sm:-top-2 left-[90%] flex items-center justify-center bg-[#f8e7e5] h-4 w-5 sm:h-5 sm:w-6">
              
                <Image
                  src="/Mikasa.png"
                  alt="Mikasa"
                  height={50}
                  width={50}
                  className="rounded-full object-cover h-3.5 w-3.5 sm:h-4.5 sm:w-4.5"
                />
                <Star
                  size={7}
                  className="absolute -top-0.5 sm:-top-1 left-3 sm:left-3.5 fill-white text-[#d6305c] sm:w-[9px] sm:h-[9px]"
                />
              
            </div>

          </div>


        </div>
      </div>

      {/* Bottom row */}
      <div className="mt-1 overflow-x-auto">
        <div className="min-w-[600px] md:min-w-0">
          <StatsRow
            avatar="/Eren.png"
            name="Eren Y."
            bg=" shadow-sm bg-white"
            amount="$117,115"
            stats={[
              { value: 22, variant: "dark" },
              { value: 84, variant: "light" },
              { value: "0.79", variant: "transparent" },
              { value: "32%", variant: "transparent" },
              { value: 7, variant: "dark" },
              { value: 15, variant: "light" },
            ]}
            salesClass="w-[180px] translate-x-1"
            revenueClass="w-[110px] -translate-x-12"
            leadsClass="w-[90px] -translate-x-12 space-x-5"
            kpiClass="w-[60px] -translate-x-10"
          />
        </div>
      </div>
    </div >
  );
}
