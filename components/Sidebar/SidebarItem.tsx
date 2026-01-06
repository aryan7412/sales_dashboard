import { IconType } from "@/components/Sidebar/types";

interface SidebarItemProps {
  label: string;
  icon?: IconType;
  badge?: number | string;
  onClick?: () => void;
}

export default function SidebarItem({
  label,
  icon: Icon,
  badge,
  onClick,
}: SidebarItemProps) {
  return (
    <div
      onClick={onClick}
      className="relative flex items-center justify-between px-2 py-1.5 pl-6 rounded-md hover:bg-gray-100 cursor-pointer"
    >
      {/* Horizontal connector */}
      <span className="absolute left-0 top-1/2 h-px w-4 bg-gray-300" />

      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4 text-gray-500" />}
        <span>{label}</span>
      </div>

      {badge && (
        <span className="bg-red-500 text-white text-xs px-2 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}
