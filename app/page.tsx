"use client"

import React from 'react'
import { SidebarIcon } from '@/components/Sidebar/Icon'
import { TbBrandHipchat } from "react-icons/tb"
import { PiExcludeSquareLight } from "react-icons/pi";
import Navbar from '@/components/Navbar/page';
import SideBarFinal from "@/components/Sidebar/SideBarFinal"
import Dashboard from '@/components/Dashboard/page';

const page = () => {
  return (
    <div>
        {/* Colours: bg-[#f1eff0]
      Reddish Pink: [#d8305a]
      Card Bg: [#f0f0f0] */}
        {/* <Navbar />
      
      <SidebarIcon name="LayoutGrid" variant="pink" />
      <SidebarIcon name="Settings" />
      <SidebarIcon name='FileText'/>
      <SidebarIcon name='Command'/>
      <SidebarIcon name='Waypoints'/>
      <SidebarIcon
        type="react-icons"
        icon={TbBrandHipchat}
      />
      <SidebarIcon
        type="react-icons"
        icon={PiExcludeSquareLight}
      />
      <SideBarFinal /> */}

       <Dashboard />
    </div>
  )
}

export default page