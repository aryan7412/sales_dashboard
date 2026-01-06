import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface SidebarTreeProps {
  label: string;
  badge?: number | string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export default function SidebarTree({
  label,
  badge,
  defaultOpen = true,
  children,
}: SidebarTreeProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="relative ml-2">
      {/* Tree header */}
      <div
        onClick={() => setOpen(!open)}
        className="relative flex items-center justify-between px-2 py-1.5 cursor-pointer hover:bg-gray-100 rounded-md"
      >
        {/* Vertical line */}
        <span className="absolute left-0 top-0 h-full w-px bg-gray-300" />

        <div className="flex items-center gap-1 pl-3">
          {open ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
          <span>{label}</span>
        </div>

        {badge && (
          <span className="bg-red-500 text-white text-xs px-2 rounded-full">
            {badge}
          </span>
        )}
      </div>

      {/* Children */}
      {open && (
        <div className="relative ml-4 mt-1 space-y-1 border-l border-gray-300 pl-4">
          {children}
        </div>
      )}
    </div>
  );
}
