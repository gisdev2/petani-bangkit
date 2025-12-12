import { Map as MapIcon } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Universal Header - Full Width */}
      <header className="h-16 border-b bg-card flex items-center px-6 sticky top-0 z-50 shadow-sm">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
            <div className="size-8 rounded bg-primary text-primary-foreground flex items-center justify-center">
              <MapIcon className="size-5" />
            </div>
            <span>AcehImpact</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <span className="text-foreground border-b-2 border-primary pb-0.5">Dashboard</span>
            <span className="hover:text-foreground cursor-pointer">Reports</span>
            <span className="hover:text-foreground cursor-pointer">Settings</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 overflow-y-auto">
        {/* Full width container instead of max-w-6xl */}
        <div className="w-full space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
