import Sidebar from "./Sidebar";
import SidebarItem from "./SidebarItem";
import SidebarSection from "./SidebarSection";
import SidebarTree from "./SidebarTree";
import { Star, RotateCcw } from "lucide-react";
import { LuSquareStack } from "react-icons/lu";

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarItem icon={Star} label="Starred" />
      <SidebarItem icon={RotateCcw} label="Recent" />

      <SidebarSection title="Sales list" onAdd={() => {}}>
        <SidebarItem label="Goals" />
        <SidebarItem label="Dashboard" />
      </SidebarSection>

      <SidebarSection title="Codename">
        <SidebarTree label="Shared with me">
          <SidebarItem label="Cargo2go" />
          <SidebarItem label="Cloudz3r" badge={2} />
          <SidebarItem label="Idioma" />
          <SidebarItem label="Syllables" />
          <SidebarItem label="x-0b" />
        </SidebarTree>
      </SidebarSection>

      <SidebarSection title="Reports" onAdd={() => {}}>
        <SidebarTree label="My reports">
          <SidebarItem label="Emails received" />
          <SidebarItem label="Deal duration" />
          <SidebarItem label="New report" />
          <SidebarItem label="Analytics" badge={7} />
        </SidebarTree>
      </SidebarSection>

      <SidebarItem icon={LuSquareStack} label="Manage folders" />
    </Sidebar>
  );
};

export default AppSidebar;
