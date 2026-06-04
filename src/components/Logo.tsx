import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-2xl sm:text-3xl",
};

export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <span
      className={cn(
        "font-semibold tracking-tight",
        sizes[size],
        className,
      )}
      aria-label="BestAgent.Now"
    >
      <span className="text-emerald-400">Best</span>
      <span className="text-white">Agent.</span>
      <span className="text-cyan-400">Now</span>
    </span>
  );
}
