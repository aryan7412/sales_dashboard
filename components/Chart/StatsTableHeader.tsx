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
      "
    >
      <div>Sales</div>
      <div className="ml-20">Revenue</div>
      <div className="mr-5">Leads</div>
      <div>KPI</div>
      <div>W/L</div>
    </div>
  );
}
