import { LucideIcon } from 'lucide-react';

interface StatsIconProps {
  icon?: LucideIcon;
  leftText?: string;
  countTo: number;
  rightText?: string;
  className?: string;
  variant?: 'red' | 'black' | 'white' | 'gray'; 
}

const StatsIcon = ({ 
  icon: Icon,
  leftText, 
  countTo, 
  rightText, 
  className = "",
  variant = 'red'
}: StatsIconProps) => {
  
  // Map variants to Tailwind classes
  const variantClasses = {
    red: 'bg-[#d8305a] text-white',
    black: 'bg-black text-white',
    white: 'bg-white text-black border border-gray-200',
    gray: 'bg-gray-100 text-gray-800',
  };

  const formattedNumber = countTo.toLocaleString();

  return (
    <div className={`
      inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium 
      ${variantClasses[variant]} 
      ${className}
    `}>
      
      {Icon && <Icon size={16} strokeWidth={2.5} className="shrink-0" />}

      {leftText && <span className="opacity-90">{leftText}</span>}

      <span className="font-bold">
        {formattedNumber}
      </span>

      {rightText && <span className="opacity-90">{rightText}</span>}
      
    </div>
  );
};

export default StatsIcon;