export function StatsTableHeader() {
  return (
    <div
      className="
        grid
        grid-cols-[auto_auto_auto_auto_auto]
        items-center
        px-2 sm:px-4
        text-[10px] sm:text-xs
        text-gray-400
        select-none
        -mt-1
        overflow-x-auto
      "
    >
      <div className="whitespace-nowrap">Sales</div>
      <div className="ml-4 sm:ml-8 whitespace-nowrap">Revenue</div>
      <div className="-mr-1 sm:-mr-2 whitespace-nowrap">Leads</div>
      <div className="whitespace-nowrap">KPI</div>
      <div className="-translate-x-4 sm:-translate-x-8 whitespace-nowrap">W/L</div>
    </div>
  );
}
