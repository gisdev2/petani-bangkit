import { Link, useLocation } from "wouter";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Map as MapIcon, BarChart3, Info, Home } from "lucide-react";
import { useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/dashboard", label: "Analysis Dashboard", icon: BarChart3 },
    { href: "/map", label: "Map View", icon: MapIcon },
  ];

  const NavContent = () => (
    <div className="flex flex-col gap-6 py-4">
      <div className="flex items-center gap-2 px-2 font-heading font-bold text-xl text-primary">
        <div className="size-8 rounded bg-primary text-primary-foreground flex items-center justify-center">
          <MapIcon className="size-5" />
        </div>
        <span>AcehImpact</span>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon className="size-5" />
                {item.label}
              </a>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto pt-6 border-t">
        <div className="px-3 text-xs text-muted-foreground">
          <p className="font-semibold mb-1">Data Sources</p>
          <ul className="list-disc pl-3 space-y-1">
            <li>Sentinel-1 SAR</li>
            <li>BNPB InaRisk</li>
            <li>Field Reports</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-card px-4 sticky top-0 h-screen">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden h-14 border-b bg-card flex items-center px-4 sticky top-0 z-50">
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-4">
              <NavContent />
            </SheetContent>
          </Sheet>
          <span className="font-heading font-bold text-lg ml-2">AcehImpact</span>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
