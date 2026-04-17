import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppLayout } from "@/components/layout/app-layout"
import { ThemeProvider } from "@/components/theme-provider"
import DashboardPage from "@/pages/dashboard"
import AgentPage from "@/pages/agent"
import CampaignPage from "@/pages/campaign"

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="agent/:id" element={<AgentPage />} />
            <Route path="agent/:id/campaign/:campaignId" element={<CampaignPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
