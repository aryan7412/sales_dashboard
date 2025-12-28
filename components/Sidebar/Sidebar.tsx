import React from "react";

interface SidebarProps {
  children: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({ children }) => {
  return (
    <aside className="w-64 h-screen px-4 py-6 text-sm text-gray-700">
      {children}
    </aside>
  );
};

export default Sidebar;
