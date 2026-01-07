import Image from "next/image";

type Contributor = {
  id: number;
  amount: string;
  percent: string;
  avatar?: string;
  initial?: string;
};

const contributors: Contributor[] = [
  {
    id: 1,
    amount: "$209,633",
    percent: "39.63%",
    avatar: "/avatar1.jpg",
  },
  {
    id: 2,
    amount: "$156,841",
    percent: "29.65%",
    avatar: "/avatar2.jpg",
  },
  {
    id: 3,
    amount: "$117,115",
    percent: "22.14%",
    avatar: "/avatar3.jpg",
  },
  {
    id: 4,
    amount: "$45,386",
    percent: "8.58%",
    initial: "C",
  },
];

export default function TopContributorsRow() {
  return (
    <div className="flex flex-col sm:flex-row gap-2 overflow-hidden">
      <div className="w-full bg-gray-100 rounded-full h-9 sm:h-10 border border-gray-100 flex items-center overflow-hidden hover:border-gray-200 transition-colors duration-300">
        <div className="flex-1 flex gap-2 sm:gap-1 h-7 sm:h-8 px-1 sm:px-1 overflow-x-auto">
          <div className="relative group flex items-center gap-1 sm:gap-2 px-2 sm:px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm hover:shadow-md hover:border-gray-200 hover:scale-105 transition-all duration-300 cursor-pointer shrink-0" style={{ width: '37.63%' }}>
            <Image
              src="/Armin.png"
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full group-hover:ring-2 group-hover:ring-gray-300 transition-all"
              alt=""
              height={100}
              width={100} />
            <span className="text-[10px] sm:text-[13px] font-semibold text-gray-900 group-hover:text-[#E11D48] transition-colors whitespace-nowrap">$209,633</span>
            <span className="ml-auto text-[9px] sm:text-[11px] text-gray-400 group-hover:text-gray-600 transition-colors whitespace-nowrap">39.63%</span>
          </div>
          <div className="relative group flex items-center gap-1 sm:gap-2 px-1 sm:px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm hover:shadow-md hover:border-gray-200 hover:scale-105 transition-all duration-300 cursor-pointer shrink-0 w-[35%] sm:w-[45%] md:w-[30%] lg:w-[27.65%]">
            <Image
              src="/Mikasa.png"
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full group-hover:ring-2 group-hover:ring-gray-300 transition-all"
              alt="" height={100}
              width={100} />
            <span className="text-[10px] sm:text-[13px] font-semibold text-gray-900 group-hover:text-[#E11D48] transition-colors whitespace-nowrap">$156,841</span>
            <span className="ml-auto text-[9px] sm:text-[11px] text-gray-400 group-hover:text-gray-600 transition-colors whitespace-nowrap">29.65%</span>
          </div>
          <div className="relative group flex items-center gap-1 sm:gap-2 px-2 sm:px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm hover:shadow-md hover:border-gray-200 hover:scale-105 transition-all duration-300 cursor-poin shrink-0 w-[35%] sm:w-[40%] md:w-[25%] lg:w-[20.14%]">
            <Image
              src="/Eren.png"
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full group-hover:ring-2 group-hover:ring-gray-300 transition-all"
              alt=""
              height={100}
              width={100} />
            <span className="text-[10px] sm:text-[13px] font-semibold text-gray-900 group-hover:text-[#E11D48] transition-colors whitespace-nowrap">$117,115</span>
            <span className="ml-auto text-[9px] sm:text-[11px] text-gray-400 group-hover:text-gray-600 transition-colors whitespace-nowrap">22.14%</span>
          </div>
          <div className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#111827] text-white translate-y-1 text-xs sm:text-sm hover:bg-[#1F2937] hover:scale-110 transition-all duration-300 cursor-poin shrink-0">
            C
          </div>

          <span className="text-sm sm:text-md font-semibold my-auto hover:text-[#E11D48] transition-colors cursor-pointer whitespace-nowrap">$45,386</span>
          <span className="ml-2 text-xs sm:text-sm text-gray-500 my-auto hover:text-gray-700 transition-colors whitespace-nowrap">8.58%</span>
        </div>
      </div>
      <button className="px-4 sm:px-6 h-9 sm:h-10 text-[11px] sm:text-[13px] font-semibold text-white bg-[#111827] rounded-full mx-0 sm:mx-1 hover:bg-[#1F2937] hover:scale-105 transition-all duration-300 whitespace-nowrap">Details</button>
    </div>
  );
}
