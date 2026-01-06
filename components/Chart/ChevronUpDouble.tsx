import { ChevronUp } from "lucide-react";

export default function ChevronUpDouble() {
  return (
    <div className="flex flex-col items-center justify-center leading-none">
      <ChevronUp
        size={14}
        strokeWidth={2.5}
        className="-mb-2.5 scale-[0.85]"
      />
      <ChevronUp
        size={14}
        strokeWidth={3.5}
        className="scale-[0.6]"
      />
    </div>
  );
}
