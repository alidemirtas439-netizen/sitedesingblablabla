import logo from "@/assets/hushhook-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="HushHook"
      width={874}
      height={160}
      className={cn("h-8 w-auto", className)}
    />
  );
}
