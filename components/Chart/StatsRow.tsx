import Image from "next/image";

type StatVariant = "dark" | "light" | "transparent";

type StatItem = {
  value: number | string;
  variant: StatVariant;
};

type StatsRowProps = {
  avatar: string;
  name: string;
  amount: string;
  stats: StatItem[];

  salesClass?: string;
  revenueClass?: string;
  leadsClass?: string;
  kpiClass?: string;
  wlClass?: string;

  bg?: string;
};

export default function StatsRow({
  avatar,
  name,
  amount,
  stats,
  salesClass = "",
  revenueClass = "",
  leadsClass = "",
  kpiClass = "",
  bg = "bg-white",
}: StatsRowProps) {
  return (
    <div
      className={`flex items-center rounded-full px-1 py-0.5 sm:py-1 ${bg}`}
    >
      {/* Avatar + name */}
      <div className="flex items-center gap-1.5 sm:gap-2 w-32 sm:w-40 shrink-0">
        <Image
          src={avatar}
          alt={name}
          className="h-5 w-5 sm:h-7 sm:w-7 rounded-full object-cover"
          height={100}
          width={100}
        />
        <span className="text-xs sm:text-sm font-medium text-gray-900 truncate">
          {name}
        </span>
      </div>

      {/* Amount */}
      <div className={`text-xs sm:text-sm font-semibold ${salesClass} shrink-0`}>
        {amount}
      </div>

      {/* Stats */}
      <div className={`flex gap-0.5 sm:gap-1 ${revenueClass}`}>
        {stats.slice(0, 2).map(renderStat)}
      </div>

      <div className={`flex gap-0.5 sm:gap-1 ${leadsClass}`}>
        {stats.slice(2, 4).map(renderStat)}
      </div>

      <div className={`flex gap-0.5 sm:gap-1 ${kpiClass}`}>
        {stats.slice(4, 6).map(renderStat)}
      </div>
    </div>
  );
}

/* ------------------------- Helpers ------------------------- */

function renderStat(stat: { value: number | string; variant: StatVariant }) {
  const base =
    "min-w-[28px] sm:min-w-[32px] rounded-full px-1.5 sm:px-2 py-0.5 text-center text-[10px] sm:text-xs font-semibold";

const variantStyles =
  stat.variant === "dark"
    ? "bg-gray-900 text-white"
    : stat.variant === "light"
    ? "bg-gray-100 text-gray-700"
    : "bg-transparent text-gray-700";


  return (
    <span
      key={`${stat.value}-${stat.variant}`}
      className={`${base} ${variantStyles}`}
    >
      {stat.value}
    </span>
  );
}
