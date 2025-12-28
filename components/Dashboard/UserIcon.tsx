import Image from "next/image"
import { cn } from "@/lib/utils"

interface UserIconProps {
  name: string
  avatarUrl: string
  className?: string
}

export function UserIcon({
  name,
  avatarUrl,
  className,
}: UserIconProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full",
        "bg-white px-3 py-1.5",
        "border border-gray-200",
        "shadow-sm",
        className
      )}
    >
      <div className="relative h-6 w-6 overflow-hidden rounded-full">
        <Image
          src={avatarUrl}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      <span className="text-sm font-medium text-gray-900 whitespace-nowrap">
        {name}
      </span>
    </div>
  )
}
