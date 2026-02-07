import { Link, useLocation } from "wouter";
import { Home, UserPlus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Главная" },
    { href: "/directory", icon: Search, label: "Поиск" },
    { href: "/join", icon: UserPlus, label: "Добавить" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-nav pb-safe-area">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-4">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = location === href;
          return (
            <Link key={href} href={href}>
              <button
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 w-16 py-1 rounded-xl transition-all duration-300",
                  isActive
                    ? "text-primary scale-105"
                    : "text-muted-foreground hover:text-primary/70"
                )}
              >
                <Icon
                  size={24}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn(
                    "transition-all duration-300",
                    isActive ? "drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" : ""
                  )}
                />
                <span className="text-[10px] font-medium tracking-wide">
                  {label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
