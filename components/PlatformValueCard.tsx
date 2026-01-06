import { FaDribbble } from "react-icons/fa";
import Image from "next/image"

type BarGroup = {
  month: string;
  value: string;
  mainHeight: string;
  others: string[];
};

const barData: BarGroup[] = [
  {
    month: "Sep",
    value: "$6,901",
    mainHeight: "55%",
    others: ["35%", "25%"],
  },
  {
    month: "Oct",
    value: "$11,035",
    mainHeight: "70%",
    others: ["50%", "40%"],
  },
  {
    month: "Nov",
    value: "$9,288",
    mainHeight: "60%",
    others: ["45%", "50%"],
  },
];

const PlatformValueCard: React.FC = () => {
  return (
    <div className="w-full rounded-2xl bg-[#f3f3f3] p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full">
            <FaDribbble className="text-[#d8305a] h-8 w-8" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Platform value</p>
            <p className="text-sm font-medium">Dribbble</p>
          </div>
        </div>

        <div className="flex gap-0.5 rounded-lg bg-white p-0.5">
          <button className="rounded-lg bg-black px-4 py-1 text-sm font-semibold text-white">
            Revenue
          </button>
          <button className="rounded-lg bg-[#ececec] px-3 py-1 text-sm font-semibold">
            Leads
          </button>
          <button className="rounded-lg bg-[#ececec] px-2 py-1 text-sm font-semibold">
            W/L
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex">
        {/* LEFT: Pink card */}
        <div
          className="
            w-40
            bg-[#d6305c]
            text-white
            flex
            rounded-tr-3xl
            rounded-bl-2xl
            rounded-tl-none
            rounded-br-none
            -ml-4
            -mb-4
          "
        >
          {/* Vertical label */}
          <div className="flex w-8 items-center justify-center">
            <span className="-rotate-90 text-xs tracking-wide opacity-70">
              Average monthly
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-4 p-4">
            <div>
              <p className="text-xs opacity-80">Revenue</p>
              <p className="text-lg font-semibold">$18,552</p>
            </div>

            <div>
              <p className="text-xs opacity-80">Leads</p>
              <p className="text-sm">
                373 <span className="opacity-70">97/276</span>
              </p>
            </div>

            <div>
              <p className="text-xs opacity-80">Win/lose</p>
              <p className="text-sm">
                16% <span className="opacity-70">51/318</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Chart area */}
        <div className="ml-4 flex-1 rounded-2xl bg-[#f7f6f5] p-4">
          <div className="relative flex h-40 items-end">
            {/* Grid */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 flex h-full flex-col justify-between">
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
              <div className="h-px bg-white" />
            </div>

            {/* Y axis */}
            <div className="absolute right-0 top-0 flex flex-col gap-y-6 text-xs text-gray-400">
              <span>$14,500</span>
              <span>$11,000</span>
              <span>$7,500</span>
              <span>$4,000</span>
            </div>


            {/* Grouped bars */}
            <div className="flex w-full items-end justify-between px-6 pb-2">
              {barData.map((group, i) => (
                <div key={i} className="flex flex-col items-center">
                  {/* Value pill */}
                  <span className="mb-2 rounded-full bg-[#d7305e] px-2 py-0.5 text-[10px] font-semibold text-white">
                    {group.value}
                  </span>

                  {/* Bars container */}
                  <div className="flex h-24 items-end gap-1.5 mb-2">
                    {/* Striped main bar */}
                    <div
                      className="relative w-7 overflow-hidden rounded-xl bg-[#dedede]"
                      style={{ height: group.mainHeight }}
                    >
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#cfcfcf_0,#cfcfcf_4px,transparent_4px,transparent_8px)]" />
                    </div>

                    {/* Solid comparison bars */}
                    {group.others.map((h, j) => (
                      <div
                        key={j}
                        className="relative z-1 w-7 rounded-xl bg-[#dcdcdc]"
                        style={{ height: h }}
                      />
                    ))}
                  </div>

                  {/* Avatars */}
                  <div className="flex -space-x-1.5 mb-2">
                    <Image
                      className="h-5 w-5 rounded-full border-2 border-[#f7f6f5] object-cover"
                      src="/Armin.png"
                      alt="Armin"
                      height={20}
                      width={20}
                    />
                    <Image
                      className="h-5 w-5 rounded-full border-2 border-[#f7f6f5] object-cover"
                      src="/Eren.png"
                      alt="Eren"
                      height={20}
                      width={20}
                    />
                    <Image
                      className="h-5 w-5 rounded-full border-2 border-[#f7f6f5] object-cover"
                      src="/Mikasa.png"
                      alt="Mikasa"
                      height={20}
                      width={20}
                    />
                  </div>

                  {/* Month */}
                  <span className="text-[11px] font-medium text-gray-500">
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
