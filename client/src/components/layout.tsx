import { Map as MapIcon, Leaf } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Universal Header - Full Width */}
      <header className="h-16 border-b bg-card flex items-center px-6 sticky top-0 z-50 shadow-sm">
        <div className="w-full flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 font-heading font-bold text-xl text-primary select-none">
              <div className="relative size-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-emerald-600/20 rounded-xl rotate-6 transition-transform group-hover:rotate-12"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl -rotate-3 flex items-center justify-center shadow-lg">
                  <Leaf className="size-5 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tight text-emerald-950">Petani</span>
                <span className="text-xs text-emerald-600 font-black tracking-[0.2em] uppercase">Bangkit</span>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground font-medium md:ml-12 mt-1 tracking-tight hidden md:block">
              Pemulihan Ekonomi Tani Berbasis Akses Pangan Berkelanjutan dan Ketahanan Iklim Terpadu
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <span className="text-foreground border-b-2 border-primary pb-0.5">Dashboard</span>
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
