import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface SidebarTreeProps {
  label: string;
  badge?: number | string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

const SidebarTree: React.FC<SidebarTreeProps> = ({
  label,
  badge,
  defaultOpen = true,
  children,
}) => {
  const [open, setOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="ml-2">
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between px-2 py-1.5 cursor-pointer hover:bg-gray-100 rounded-md"
      >
        <div className="flex items-center gap-1">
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

      {open && <div className="ml-6 space-y-1">{children}</div>}
    </div>
  );
};

export default SidebarTree;
