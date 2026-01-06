type StatVariant = "dark" | "light";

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
  wlClass = "",
  bg = "bg-white",
}: StatsRowProps) {
  return (
    <div
      className={`flex items-center rounded-full px-2 py-1 shadow-sm ${bg}`}
    >
      {/* Avatar + name */}
      <div className="flex items-center gap-2 w-40">
        <img
          src={avatar}
          alt={name}
          className="h-7 w-7 rounded-full object-cover"
        />
        <span className="text-sm font-medium text-gray-900 truncate">
          {name}
        </span>
      </div>

      {/* Amount */}
      <div className={`text-sm font-semibold ${salesClass}`}>
        {amount}
      </div>

      {/* Stats */}
      <div className={`flex gap-1 ${revenueClass}`}>
        {stats.slice(0, 2).map(renderStat)}
      </div>

      <div className={`flex gap-1 ${leadsClass}`}>
        {stats.slice(2, 4).map(renderStat)}
      </div>

      <div className={`flex gap-1 ${kpiClass}`}>
        {stats.slice(4, 6).map(renderStat)}
      </div>

      {/* Chevron */}
      <div className={`ml-auto ${wlClass}`}>
        <span className="text-gray-400">⌄</span>
      </div>
    </div>
  );
}

/* ------------------------- Helpers ------------------------- */

function renderStat(stat: { value: number | string; variant: StatVariant }) {
  const base =
    "min-w-[32px] rounded-full px-2 py-0.5 text-center text-xs font-semibold";

  const variantStyles =
    stat.variant === "dark"
      ? "bg-gray-900 text-white"
      : "bg-gray-100 text-gray-700";

  return (
    <span
      key={`${stat.value}-${stat.variant}`}
      className={`${base} ${variantStyles}`}
    >
      {stat.value}
    </span>
  );
}
