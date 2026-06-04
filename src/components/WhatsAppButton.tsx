import { MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { WHATSAPP_LINK } from "@/lib/constants";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  ariaLabel?: string;
};

const variants = {
  primary:
    "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:from-indigo-500 hover:to-violet-500",
  outline:
    "border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-cyan-400/40",
  ghost: "text-cyan-300 hover:text-cyan-200 hover:bg-white/5",
};

export function WhatsAppButton({
  children,
  className,
  variant = "primary",
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <Link
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
        variants[variant],
        className,
      )}
      aria-label={ariaLabel ?? String(children)}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
      {children}
    </Link>
  );
}
