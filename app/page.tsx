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
        <AppSidebar />

        {/* Main content */}
        <div className="flex-1">
          {/* Top navbar */}
          <div className="top-0 z-10 -mt-1">
            <div className="mx-auto max-w-7xl px-4 py-1">
              <Navbar />
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-4 py-4 bg-white rounded-4xl">
            {/* Header (pixel-precise KPI and revenue block) */}
            <div className="-mb-4">
              <HeroMetrics />
            </div>

            {/* Contributors pill row */}
            <div className="mb-6">
              <TopContributorsRow />
            </div>
            <div className="grid grid-cols-[540px_1fr] gap-8">
              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-6">
                {/* Top small cards */}
                <div className="grid grid-cols-2 gap-4 max-w-140">
                  <TopSourcesCard />
                  <ReferrerDealsCard />
                </div>

                {/* Bottom large card */}
                <div className=' -mt-2'>
                  <PlatformValueCard />
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col max-w-137.5">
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
