"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { format } from "date-fns"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateRangePicker() {
  const [open, setOpen] = React.useState(false)
  const [range, setRange] = React.useState<DateRange | undefined>()

  const label = React.useMemo(() => {
    if (!range?.from) return "Select date range"

    if (range.from && range.to) {
      return `${format(range.from, "MMM d")} – ${format(
        range.to,
        "MMM d, yyyy"
      )}`
    }

    return format(range.from, "MMM d, yyyy")
  }, [range])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-auto min-w-[180px] sm:w-55 justify-between rounded-full font-normal bg-[#E5E7EB]/50 border border-[#E5E7EB] text-xs sm:text-sm text-[#374151] hover:border-gray-300 hover:bg-[#E5E7EB] transition-all duration-200"
        >
          <span className="truncate">{label}</span>
          <ChevronDownIcon className="h-3.5 w-3.5 text-gray-400 shrink-0" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          numberOfMonths={2}
          selected={range}
          onSelect={setRange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
