"use client"

import React from 'react'
import Dashboard from '@/components/Dashboard/page'
import PlatformValueCard from '@/components/PlatformValueCard'
import TopSourcesCard from '@/components/TopSourceCard'
import ReferrerDealsCard from '@/components/ReferrerDealsCard'
import TopContributorsRow from "@/components/TopContributorsRow"
import AppSidebar from '@/components/Sidebar/SideBarFinal'
import SalesInsightsCard from '@/components/Chart/SalesInsightsCard'
import Navbar from '@/components/Navbar/page'
import HeroMetrics from '@/components/Dashboard/HeroMetrics'

const page = () => {
  return (
    <div className="min-h-screen w-full bg-[#f1eff0]">
      <div className="flex">
        {/* Sidebar */}
        {/* <div>
          <Navbar />
          <SidebarIcon name="LayoutGrid" variant="pink" />
          <SidebarIcon name="Settings" />
          <SidebarIcon name='FileText' />
          <SidebarIcon name='Command' />
          <SidebarIcon name='Waypoints' />
          <SidebarIcon
            type="react-icons"
            icon={TbBrandHipchat}
          />
          <SidebarIcon
            type="react-icons"
            icon={PiExcludeSquareLight}
          />
        </div> */}
        <AppSidebar />

        {/* Main content */}
        <div className="flex-1">
          {/* Top navbar */}
          <div className="sticky top-0 z-30 bg-[#f1eff0]/80 backdrop-blur supports-backdrop-filter:bg-[#f1eff0]/60">
            <div className="mx-auto max-w-7xl px-4 py-3">
              <Navbar />
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-4 py-6">
            {/* Header (pixel-precise KPI and revenue block) */}
            <div className="mb-6">
              <HeroMetrics />
            </div>

            {/* Contributors pill row */}
            <div className="mb-6">
              <TopContributorsRow />
            </div>

                {/* Main grid */}
                <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6">
    {/* LEFT COLUMN */}
    <div className="flex flex-col gap-6">
      {/* Top small cards */}
      <div className="grid grid-cols-2 gap-4 h-[220px]">
        <TopSourcesCard />
        <ReferrerDealsCard />
      </div>

      {/* Bottom large card */}
      <PlatformValueCard />
    </div>

    {/* RIGHT COLUMN */}
    <div className="flex flex-col">
      <SalesInsightsCard />
    </div>
  </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default page
