import { Outlet } from "react-router-dom"

import { Sidebar } from "@/components/layout/sidebar"
import { TopNav } from "@/components/layout/top-nav"

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <div className="flex w-full flex-1 flex-col">
        <TopNav />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-background to-background/40">
          <div className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-12">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
