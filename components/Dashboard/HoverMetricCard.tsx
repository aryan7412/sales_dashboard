import { cn } from "@/lib/utils"
import { ChevronRight, Star } from "lucide-react"
import { UserIcon } from "@/components/Dashboard/UserIcon"

interface HoverMetricCardProps {
    title: string
    value: string | number
    subtitle?: string
    user?: {
        name: string
        avatarUrl: string
    }
    showStar?: boolean
    className?: string
}

export function HoverMetricCard({
    title,
    value,
    subtitle,
    user,
    showStar = false,
    className,
}: HoverMetricCardProps) {
    return (
        <div
            className={cn(
                "group relative w-55 rounded-2xl p-4",
                "",
                "border border-gray-200 bg-white",
                "transition-all duration-300 ease-out",
                "hover:bg-black hover:border-black",
                className
            )}
        >
            {/* Top row */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 font-semibold group-hover:text-gray-400">
                    {title}
                </p>

                {showStar && (
                    <Star
                        className="h-4 w-4 text-gray-400 group-hover:text-gray-300"
                        fill="none"
                    />
                )}
            </div>

            {/* Value */}
            <p className="mt-2 mb-3 text-2xl font-bold text-black group-hover:text-white">
                {typeof value === "number" ? value.toLocaleString() : value}
            </p>

            {/* Subtitle */}
            {subtitle && (
                <p className="text-sm text-gray-500 group-hover:text-gray-400">
                    {subtitle}
                </p>
            )}

            {/* Footer */}
            <div className=" flex items-center justify-between">
                {user ? (
                    <UserIcon
                        name={user.name}
                        avatarUrl={user.avatarUrl}
                    />
                ) : (
                    <span />
                )}

                <div
                    className={cn(
                        "flex absolute left-45 bottom-4 h-6 w-6 items-center justify-center rounded-md",
                        "bg-gray-100 text-gray-500",
                        "group-hover:bg-white group-hover:text-black",
                        "transition-colors"
                    )}
                >
                    <ChevronRight size={16} />
                </div>
            </div>
        </div>
    )
}
