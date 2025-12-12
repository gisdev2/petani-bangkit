import { Map as MapIcon } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Universal Header */}
      <header className="h-16 border-b bg-card flex items-center px-4 md:px-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto w-full flex items-center">
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
            <div className="size-8 rounded bg-primary text-primary-foreground flex items-center justify-center">
              <MapIcon className="size-5" />
            </div>
            <span>AcehImpact</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
