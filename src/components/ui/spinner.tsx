import { cn } from "@/lib/style";
import { LogoIcon } from "../icons/logo-icon";

const LogoPulseSpinner = ({ className = "w-[240px] h-[240px]" }: { className?: string }) => {
  return (
    <div className="absolute inset-0 flex justify-center items-center bg-gray-50/65 z-50">
      <div className={cn("animate-flip-x", className)}>
        <LogoIcon className="w-full h-full" />
      </div>
    </div>
  );
};

export default LogoPulseSpinner;
