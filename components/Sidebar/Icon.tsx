import * as LucideIcons from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { IconType } from "react-icons"
import { cn } from "@/lib/utils"
import { Waypoints } from "lucide-react"

type IconSource =
  | { type?: "lucide"; name: keyof typeof LucideIcons }
  | { type: "react-icons"; icon: IconType }

interface SidebarIconProps {
  variant?: "white" | "pink"
  className?: string
}

type Props = SidebarIconProps & IconSource

export function SidebarIcon(props: Props) {
  const { variant = "white", className } = props

  let Icon: LucideIcon | IconType | null = null

  // Lucide icons (default)
  if (!("type" in props) || props.type === "lucide") {
    Icon = LucideIcons[props.name] as LucideIcon
  }

  // React Icons
  if (props.type === "react-icons") {
    Icon = props.icon
  }

  if (!Icon) return null

  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full",
        "transition-colors duration-200",
        variant === "white" && "bg-[#f1eff0] text-gray-800",
        variant === "pink" && "bg-[#d8305a] text-white",
        className
      )}
    >
      <Icon className="h-5 w-5" />
    </div>
  )
}
