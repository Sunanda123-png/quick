import { CalendarDays, Home, LifeBuoy, Settings, Users2 } from "lucide-react"
import { NavLink } from "react-router-dom"

import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", icon: Home, to: "/" },
  { label: "Leads", icon: Users2, to: "/leads" },
  { label: "Tickets", icon: LifeBuoy, to: "/tickets" },
  { label: "Bookings", icon: CalendarDays, to: "/bookings" },
  { label: "Settings", icon: Settings, to: "/settings" },
]

export function Sidebar() {
  return (
    <aside className="flex w-24 flex-col items-center border-r border-border/60 bg-card/70 py-8 backdrop-blur dark:border-white/10">
      <div className="mb-8 text-xl font-semibold text-foreground">QA</div>
      <nav className="flex flex-1 flex-col items-center gap-6">
        {navItems.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>
    </aside>
  )
}

function NavItem({ to, label, icon: Icon }: { to: string; label: string; icon: typeof Home }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium transition",
          isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
        )
      }
    >
      {({ isActive }) => (
        <>
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground transition",
              isActive && "bg-primary/20 text-primary",
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span>{label}</span>
        </>
      )}
    </NavLink>
  )
}
