import { useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadDetailModal, type LeadDetail } from "@/components/lead-detail-modal"

const leadStatusStyles: Record<string, string> = {
  Interested: "bg-emerald-500/15 text-emerald-300",
  "Voice Mail": "bg-amber-500/15 text-amber-300",
  "Not Interested": "bg-rose-500/15 text-rose-200",
  "Follow-Up": "bg-blue-500/15 text-blue-200",
}

type Lead = LeadDetail & {
  status: string
  duration: string
  time: string
  title: string
}

const leads: Lead[] = [
  {
    id: "lead-1",
    name: "Lyla Rahman",
    company: "Rahman Atelier",
    phone: "+1 555-***-0123",
    status: "Interested",
    duration: "2m 30s",
    time: "Today, 10:45 AM",
    email: "john@blueprism.com",
    title: "VP of Revenue",
    location: "Austin, TX",
    leadScore: 85,
  },
  {
    id: "lead-2",
    name: "Priya Shah",
    company: "Northwind Health",
    phone: "+1 555-***-4829",
    status: "Follow-Up",
    duration: "1m 58s",
    time: "Today, 11:10 AM",
    email: "priya.shah@northwindhealth.com",
    title: "Director of Patient Ops",
    location: "Boston, MA",
    leadScore: 72,
  },
  {
    id: "lead-3",
    name: "Marcus Lee",
    company: "Contoso Energy",
    phone: "+1 555-***-6710",
    status: "Voice Mail",
    duration: "0m 50s",
    time: "Today, 09:15 AM",
    email: "marcus.lee@contoso.com",
    title: "Sales Ops Manager",
    location: "Seattle, WA",
    leadScore: 61,
  },
  {
    id: "lead-4",
    name: "Isabella Gomez",
    company: "Waypoint Logistics",
    phone: "+1 555-***-2391",
    status: "Not Interested",
    duration: "1m 02s",
    time: "Yesterday, 4:22 PM",
    email: "isa.gomez@waypointlogistics.com",
    title: "Operations Lead",
    location: "Denver, CO",
    leadScore: 48,
  },
  {
    id: "lead-5",
    name: "Ethan Park",
    company: "FibreSoft",
    phone: "+1 555-***-8888",
    status: "Interested",
    duration: "3m 04s",
    time: "Yesterday, 1:03 PM",
    email: "ethan@fibresoft.io",
    title: "Growth Lead",
    location: "New York, NY",
    leadScore: 80,
  },
]

const agentNameMap: Record<string, string> = {
  "agent-sarah": "Sarah",
}

const campaignNameMap: Record<string, string> = {
  "cmp-1": "Corporate Gifting Campaign",
  "cmp-2": "The Arabian Night Event",
}

export default function CampaignPage() {
  const { id = "agent-sarah", campaignId } = useParams()
  const location = useLocation()
  const locationState = (location.state ?? null) as { campaignName?: string } | null
  const campaignName = locationState?.campaignName ?? (campaignId ? campaignNameMap[campaignId] : undefined) ?? "Campaign Details"
  const agentName = agentNameMap[id] ?? "Agent"
  const [filter, setFilter] = useState("All")
  const [selectedLead, setSelectedLead] = useState<typeof leads[number] | null>(null)
  const filteredLeads = leads.filter((lead) => (filter === "All" ? true : lead.status === filter))

  return (
    <div className="space-y-8">
      <header className="space-y-5">
        <div className="text-sm text-muted-foreground">
          <Link to={`/agent/${id}`} className="text-foreground">
            Agents
          </Link>{" "}
          /{" "}
          <Link to={`/agent/${id}`} className="text-foreground">
            {agentName}
          </Link>{" "}
          / <span className="text-primary font-semibold">{campaignName}</span>
        </div>
        <div className="rounded-3xl border border-border/50 bg-background/70 p-6 shadow">
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <StatBlock label="Total Leads" value="1,000" />
            <StatBlock label="Contacted" value="450" />
            <StatBlock label="Qualified" value="12" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {["All", "Interested", "Follow-Up", "Voice Mail", "Not Interested"].map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setFilter(status)}
            >
              {status}
            </Button>
          ))}
        </div>
      </header>

      <Card className="rounded-3xl border border-border/40">
        <CardHeader>
          <CardTitle>Campaign Leads</CardTitle>
          <CardDescription>Review every touchpoint Sarah completed for this play.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-6 gap-4 border-b border-border/60 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <span>Name</span>
            <span>Phone</span>
            <span>Status</span>
            <span>Duration</span>
            <span>Interaction</span>
            <span className="text-right">Action</span>
          </div>
          <div className="divide-y divide-border/60">
            {filteredLeads.map((lead) => (
              <button
                key={lead.id}
                className="grid w-full grid-cols-6 items-center gap-4 px-6 py-4 text-left text-sm transition hover:bg-muted/40"
                onClick={() => setSelectedLead(lead)}
              >
                <div>
                  <p className="font-semibold text-foreground">{lead.name}</p>
                  <p className="text-xs text-muted-foreground">{lead.company}</p>
                </div>
                <div className="text-muted-foreground">{lead.phone}</div>
                <div>
                  <Badge className={leadStatusStyles[lead.status] ?? "bg-muted text-muted-foreground"}>{lead.status}</Badge>
                </div>
                <div className="text-muted-foreground">{lead.duration}</div>
                <div className="text-muted-foreground">{lead.time}</div>
                <div className="text-right text-primary">View Chat &rarr;</div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <LeadDetailModal lead={selectedLead} open={Boolean(selectedLead)} onClose={() => setSelectedLead(null)} />
    </div>
  )
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold text-foreground">{value}</p>
    </div>
  )
}


