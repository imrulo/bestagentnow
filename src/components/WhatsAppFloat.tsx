"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { WHATSAPP_LINK } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  return (
    <Link
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full",
        "bg-[#25D366] text-white shadow-lg shadow-emerald-500/30",
        "transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
      )}
      aria-label="Chat on WhatsApp about acquiring BestAgent.Now"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </Link>
  );
}
