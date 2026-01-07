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
        <div className="hidden lg:block">
          <AppSidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 w-full lg:w-auto">
          {/* Top navbar */}
          <div className="top-0 z-10 -mt-1">
            <div className="mx-auto max-w-7xl px-4 py-1">
              <Navbar />
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-2 sm:px-4 py-3 sm:py-4 bg-white rounded-2xl sm:rounded-4xl overflow-hidden">
            {/* Header (pixel-precise KPI and revenue block) */}
            <div className="-mb-4 overflow-hidden">
              <HeroMetrics />
            </div>

            {/* Contributors pill row */}
            <div className="mb-4 sm:mb-6 overflow-hidden">
              <TopContributorsRow />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[540px_1fr] gap-4 sm:gap-6 lg:gap-8 overflow-hidden">
              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-4 sm:gap-6 overflow-hidden">
                {/* Top small cards */}
                <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-full lg:max-w-140 overflow-hidden items-center sm:items-stretch">
                  <TopSourcesCard />
                  <div className='mt-26 sm:mt-0'>
                  <ReferrerDealsCard />
                  </div>
                </div>

                {/* Bottom large card */}
                <div className='-mt-2 overflow-auto  w-100 sm:w-full'>
                  <PlatformValueCard />
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col max-w-full lg:max-w-137.5 overflow-hidden">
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
