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
    // 🔹 SCALE WRAPPER (25% smaller)
    // <div className="origin-top-left scale-[0.75]">
    //   <div className="flex w-full items-center gap-4 overflow-x-auto">
    //     {/* Pills */}
    //     {contributors.map((item) => (
    //       <div
    //         key={item.id}
    //         className="flex min-w-65 items-center justify-between rounded-full bg-white px-4 py-2 shadow-sm"
    //       >
    //         {/* Left */}
    //         <div className="flex items-center gap-3">
    //           {item.avatar ? (
    //             <Image
    //               src={item.avatar}
    //               alt="Avatar"
    //               width={32}
    //               height={32}
    //               className="rounded-full"
    //             />
    //           ) : (
    //             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 text-sm font-semibold text-white">
    //               {item.initial}
    //             </div>
    //           )}

    //           <span className="text-lg font-semibold text-gray-900">
    //             {item.amount}
    //           </span>
    //         </div>

    //         {/* Right */}
    //         <span className="text-base font-medium text-gray-400">
    //           {item.percent}
    //         </span>
    //       </div>
    //     ))}

    //     {/* Details Button */}
    //     <button className="ml-auto rounded-full bg-gray-900 px-8 py-3 text-base font-semibold text-white">
    //       Details
    //     </button>
    //   </div>
    // </div>
    <>
      <div className="w-full bg-white rounded-full h-11 border border-gray-100 flex items-center px-1 overflow-hidden">
        <div className="flex-1 flex gap-1 h-8 px-1">
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '39.63%' }}>
            <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5b1e685c-fdda-4079-994c-f8fbe5b04013-acorn-globus-dashboard-theta-vercel-app/assets/icons/Armin-2.png" className="w-5 h-5 rounded-full" alt="" />
            <span className="text-[13px] font-semibold text-gray-900">$209,633</span>
            <span className="ml-auto text-[11px] text-gray-400">39.63%</span>
          </div>
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '29.65%' }}>
            <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5b1e685c-fdda-4079-994c-f8fbe5b04013-acorn-globus-dashboard-theta-vercel-app/assets/icons/Mikasa-4.png" className="w-5 h-5 rounded-full" alt="" />
            <span className="text-[13px] font-semibold text-gray-900">$156,841</span>
            <span className="ml-auto text-[11px] text-gray-400">29.65%</span>
          </div>
          <div className="relative group flex items-center gap-2 px-3 bg-white border border-gray-100 rounded-full h-full shadow-sm" style={{ width: '22.14%' }}>
            <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5b1e685c-fdda-4079-994c-f8fbe5b04013-acorn-globus-dashboard-theta-vercel-app/assets/icons/Eren-3.png" className="w-5 h-5 rounded-full" alt="" />
            <span className="text-[13px] font-semibold text-gray-900">$117,115</span>
            <span className="ml-auto text-[11px] text-gray-400">22.14%</span>
          </div>
          <div className="relative group flex items-center gap-2 px-3 bg-[#111827] rounded-full h-full text-white" style={{ width: '8.58%' }}>
            <div className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-[10px]">C</div>
            <span className="text-[12px] font-semibold">$45,386</span>
            <span className="ml-auto text-[10px] text-gray-500">8.58%</span>
          </div>
        </div>
        <button className="px-6 h-8 text-[13px] font-semibold text-white bg-[#111827] rounded-full mx-1">Details</button>
      </div>

    </>
  );
}
