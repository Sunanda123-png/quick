import { useMemo, useState } from "react"

import type { Agent } from "@/components/agent-card"
import { AgentCard } from "@/components/agent-card"
import { HireAgentModal } from "@/components/hire-agent-modal"
import { StatCard } from "@/components/stat-card"
import { Badge } from "@/components/ui/badge"

type DashboardAgent = Agent & { manageLink?: string }

const initialAgents: DashboardAgent[] = [
  {
    id: "agent-sarah",
    name: "Sarah",
    role: "Sales Development Rep",
    type: "Outbound",
    status: "Active",
    channels: ["voice", "chat", "email"],
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
    manageLink: "/agent/agent-sarah",
  },
  {
    id: "agent-david",
    name: "David",
    role: "Front Desk",
    type: "Inbound",
    status: "Active",
    channels: ["voice", "chat"],
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80",
    manageLink: "/agent/agent-david",
  },
  {
    id: "agent-maya",
    name: "Maya",
    role: "Tech Support (L1)",
    type: "Inbound",
    status: "Inactive",
    channels: ["chat", "email"],
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "agent-alex",
    name: "Alex",
    role: "Event Coordinator",
    type: "Outbound",
    status: "Active",
    channels: ["voice", "email"],
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80",
  },
]

const stats = [
  { label: "Total Conversations", value: "1,234" },
  { label: "Human Hours Saved", value: "450 hrs" },
  { label: "Cost Saved", value: "$12,500" },
]

export default function DashboardPage() {
  const [agents, setAgents] = useState(initialAgents)

  const activeCount = useMemo(() => agents.filter((agent) => agent.status === "Active").length, [agents])

  const handleStatusChange = (id: string, active: boolean) => {
    setAgents((prev) => prev.map((agent) => (agent.id === id ? { ...agent, status: active ? "Active" : "Inactive" } : agent)))
  }

  const handleDeploy = (agent: Agent) => {
    setAgents((prev) => [...prev, agent])
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Control Center</p>
          <h1 className="text-3xl font-semibold text-foreground">AI Workforce Dashboard</h1>
        </div>
        <HireAgentModal onDeploy={handleDeploy} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold text-foreground">Your Workforce</h2>
              <Badge variant="muted" className="bg-muted/70 text-xs font-medium">
                {activeCount} active
              </Badge>
            </div>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} onStatusChange={handleStatusChange} manageLink={agent.manageLink} />
          ))}
        </div>
      </section>
    </div>
  )
}
