import React from "react";

interface SidebarSectionProps {
  title: string;
  onAdd?: () => void;
  children: React.ReactNode;
}

const SidebarSection: React.FC<SidebarSectionProps> = ({
  title,
  onAdd,
  children,
}) => {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-gray-500 uppercase">
        <span>{title}</span>
        {onAdd && (
          <button
            onClick={onAdd}
            className="text-gray-400 hover:text-gray-600"
          >
            +
          </button>
        )}
      </div>

      <div className="mt-1 space-y-1">{children}</div>
    </div>
  );
};

export default SidebarSection;
