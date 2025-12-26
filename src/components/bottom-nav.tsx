"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Users, CreditCard, Award, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/feed", icon: Home, label: "Feed" },
  { href: "/connections", icon: Users, label: "Connections" },
  { href: "/share", icon: CreditCard, label: "Kad" },
  { href: "/progress", icon: Award, label: "Progress" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 z-10 w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] left-1/2 -translate-x-1/2 sm:max-w-md">
      <div className="flex h-16 items-center justify-around rounded-full border bg-card/70 backdrop-blur-sm shadow-lg">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/feed' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 p-2 text-muted-foreground transition-colors",
                isActive && "text-primary"
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
