import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GradientBarsBackgroundProps = {
  className?: string;
  barClassName?: string;
  staggered?: boolean;
};

const BARS = [0, 1, 2, 3, 4, 5, 6, 7];

const GradientBarsBackground = ({ className = "", barClassName, staggered = false }: GradientBarsBackgroundProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none select-none z-0", className)} aria-hidden="true">
      <div
        className="flex w-full justify-between h-full"
        style={{
          maskImage: staggered ? "none" : "linear-gradient(180deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage: staggered ? "none" : "linear-gradient(180deg, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        {/* Left Side Bars */}
        <div
          className="flex h-full w-[40%] sm:w-[35%] overflow-hidden"
          style={{
            maskImage: "linear-gradient(270deg, transparent 0%, black 100%)",
            WebkitMaskImage: "linear-gradient(270deg, transparent 0%, black 100%)",
          }}
        >
          {BARS.map((bar) => (
            <div
              key={bar}
              style={{
                height: staggered ? `${96 - bar * 10}%` : "100%",
                background: "linear-gradient(90deg, var(--primary, var(--primary-cta)), transparent)",
                boxShadow: "0 0 15px var(--primary, var(--primary-cta))",
              }}
              className={cn(
                "h-full flex-1 min-w-[0.75rem] max-w-[5rem] opacity-25",
                staggered && "mask-[linear-gradient(black_35%,transparent)]",
                barClassName
              )}
            />
          ))}
        </div>

        {/* Right Side Bars */}
        <div
          className="flex h-full w-[40%] sm:w-[35%] justify-end overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent 0%, black 100%)",
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 100%)",
          }}
        >
          {BARS.map((bar) => (
            <div
              key={bar}
              style={{
                height: staggered ? `${26 + bar * 10}%` : "100%",
                background: "linear-gradient(270deg, var(--primary, var(--primary-cta)), transparent)",
                boxShadow: "0 0 15px var(--primary, var(--primary-cta))",
              }}
              className={cn(
                "h-full flex-1 min-w-[0.75rem] max-w-[5rem] opacity-25",
                staggered && "mask-[linear-gradient(black_35%,transparent)]",
                barClassName
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GradientBarsBackground;
