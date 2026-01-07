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
    <div className="flex">
      <div className="w-full bg-gray-100 rounded-full h-10 border border-gray-100 flex items-center overflow-hidden">
        <div className="flex-1 flex gap-1 h-8 px-1">
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '37.63%' }}>
            <Image
              src="/Armin.png"
              className="w-5 h-5 rounded-full"
              alt=""
              height={100}
              width={100} />
            <span className="text-[13px] font-semibold text-gray-900">$209,633</span>
            <span className="ml-auto text-[11px] text-gray-400">39.63%</span>
          </div>
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '27.65%' }}>
            <Image
              src="/Mikasa.png"
              className="w-5 h-5 rounded-full"
              alt="" height={100}
              width={100} />
            <span className="text-[13px] font-semibold text-gray-900">$156,841</span>
            <span className="ml-auto text-[11px] text-gray-400">29.65%</span>
          </div>
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '20.14%' }}>
            <Image
              src="/Eren.png"
              className="w-5 h-5 rounded-full"
              alt=""
              height={100}
              width={100} />
            <span className="text-[13px] font-semibold text-gray-900">$117,115</span>
            <span className="ml-auto text-[11px] text-gray-400">22.14%</span>
          </div>
          <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] text-white translate-y-1 text-sm">
            C
          </div>

          <span className="text-md font-semibold my-auto">$45,386</span>
          <span className="ml-3 text-sm text-gray-500 my-auto">8.58%</span>
        </div>
      </div>
      <button className="px-6 h-10 text-[13px] font-semibold text-white bg-[#111827] rounded-full mx-1">Details</button>
    </div>
  );
}
