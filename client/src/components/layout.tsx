import { Map as MapIcon } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Universal Header - Compact */}
      <header className="h-14 border-b bg-card flex items-center px-4 shrink-0 z-50 shadow-sm">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-2 font-heading font-bold text-lg text-primary">
            <div className="size-7 rounded bg-primary text-primary-foreground flex items-center justify-center">
              <MapIcon className="size-4" />
            </div>
            <span>AcehImpact</span>
          </div>
          <div className="text-xs text-muted-foreground hidden md:block">
            Crisis Response Dashboard • Aceh & North Sumatra
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden p-3 bg-muted/10">
        {children}
      </main>
    </div>
  );
}
