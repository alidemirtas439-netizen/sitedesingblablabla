import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo className="h-7" />
        <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
          HushHook is not affiliated with or endorsed by Valve Corporation. Counter-Strike is a
          trademark of Valve Corporation.
        </p>
      </div>
    </footer>
  );
}
