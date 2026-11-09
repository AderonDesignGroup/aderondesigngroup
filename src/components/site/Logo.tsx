import logo from "@/assets/aderon-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** The official ADERON logo, used unaltered. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="ADERON Design Group"
      width={480}
      height={355}
      className={cn("h-12 w-auto select-none", className)}
      draggable={false}
    />
  );
}
