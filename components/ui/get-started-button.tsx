import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface GetStartedButtonProps {
  text?: string;
  variant?: "light" | "dark";
}

export function GetStartedButton({ text = "Get VCAA", variant = "light" }: GetStartedButtonProps) {
  const baseStyles = "group relative overflow-hidden px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap";
  
  const variants = {
    light: "bg-white text-black hover:bg-gray-100",
    dark: "bg-black text-white hover:bg-gray-900"
  };

  const arrowStyles = {
    light: "bg-black/10",
    dark: "bg-white/10"
  };

  return (
    <Button 
      className={`${baseStyles} ${variants[variant]}`}
      size="lg"
    >
      <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
        {text}
      </span>
      <i className={`absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 ${arrowStyles[variant]} group-hover:w-[calc(100%-0.5rem)] group-active:scale-95`}>
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </i>
    </Button>
  );
}


