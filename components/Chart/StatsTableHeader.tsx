export function StatsTableHeader() {
  return (
    <div
      className="
        grid
        grid-cols-[auto_auto_auto_auto_auto]
        items-center
        px-4
        text-xs
        text-gray-400
        select-none
        -mt-1
      "
    >
      <div>Sales</div>
      <div className="ml-8">Revenue</div>
      <div className="-mr-2">Leads</div>
      <div>KPI</div>
      <div className="-translate-x-8">W/L</div>
    </div>
  );
}
