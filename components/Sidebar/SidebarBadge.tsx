interface SidebarBadgeProps {
  count: number | string;
}

const SidebarBadge: React.FC<SidebarBadgeProps> = ({ count }) => {
  return (
    <span className="bg-[#d8305a] text-white text-xs px-2 rounded-full">
      {count}
    </span>
  );
};

export default SidebarBadge;
