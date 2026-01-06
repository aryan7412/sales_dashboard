import React from 'react'
import { UserIcon } from '@/components/Dashboard/UserIcon';
import { Plus, ChevronsUp, ThumbsUp } from 'lucide-react';
import { MdIosShare } from "react-icons/md";
import { IoMdSwitch } from "react-icons/io";
import { SidebarIcon } from '@/components/Sidebar/Icon'
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { DateRangePicker } from "@/components/Dashboard/DatePicker";
import CountUp from '@/components/Dashboard/CountUp'
import StatsIcon from '@/components/ui/StatsIcon'
import { HoverMetricCard } from '@/components/Dashboard/HoverMetricCard';

const Dashboard = () => {
    return (
        <div>
            <div className="flex gap-2">
                <div className='bg-white h-10 w-10 rounded-full text-black justify-center flex items-center'>
                    <Plus />
                </div>
                <UserIcon name="Armin A." avatarUrl="/AvatarPNG.png" />
                <UserIcon name="Armin A." avatarUrl="/AvatarPNG.png" />
                <UserIcon name="Armin A." avatarUrl="/AvatarPNG.png" />

                <div className='bg-white w-14 h-14 rounded-full mx-auto my-auto p-3'>
                    <div className='bg-black w-8 h-8 rounded-full text-white font-extrabold flex justify-center text-3xl'>C</div>
                </div>
                <SidebarIcon
                    type="react-icons"
                    icon={IoMdSwitch}
                />
                <SidebarIcon
                    type="react-icons"
                    icon={MdIosShare}
                />
                <SidebarIcon name='Download' />


            </div>
            <div className='flex'>
                <p className='text-[42px] font-semibold text-gray-400'>New report</p>
                <div className="flex items-center space-x-2">
                    <Switch />
                    <Label >Timeframe</Label>
                </div>
                <DateRangePicker />
            </div>
            <div className="space-y-2">
                <p className="text-sm text-gray-500">Revenue</p>

                <div className="flex items-end gap-3">
                    <span className="text-3xl font-semibold">$</span>

                    <CountUp
                        from={0}
                        to={528976.82}
                        separator=","
                        duration={1}
                        className="text-4xl font-bold tracking-tight"
                    />

                    <StatsIcon
                        icon={ChevronsUp}
                        countTo={7.9}
                        rightText="%"
                        variant="red"
                        className="ml-2"
                    />

                    <StatsIcon
                        leftText="$"
                        countTo={27335.09}
                        variant="red"
                    />
                </div>

                <p className="text-sm text-gray-500">
                    vs prev. <span className="font-medium">$501,641.73</span>
                </p>
                <HoverMetricCard
                    title="Best deal"
                    value="$42,300"
                    subtitle="Rolf Inc."
                    showStar
                />
                
            </div>
        </div>
    )
}

export default Dashboard