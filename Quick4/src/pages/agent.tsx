import { useEffect, useMemo, useRef, useState } from "react"
import type { ComponentType } from "react"
import { createPortal } from "react-dom"
import { useParams } from "react-router-dom"
import {
  Activity,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Cog,
  Mail,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Play,
  Plus,
  Sparkles,
  Ticket,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Link } from "react-router-dom"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"

type Campaign = {
  id: string
  name: string
  type: "Outbound Call" | "Email"
  status: "Active" | "Completed" | "Paused"
  processed: number
  total: number
  outcome: string
}

type ChannelKey = "voice" | "chat" | "email" | "whatsapp"

const channelIconMap: Record<ChannelKey, ComponentType<{ className?: string }>> = {
  voice: PhoneCall,
  chat: MessageSquare,
  email: Mail,
  whatsapp: MessageCircle,
}

type AgentProfile = {
  id: string
  name: string
  role: string
  function: string
  industry: string
  status: "Active" | "Paused"
  avatar: string
  type: "Inbound" | "Outbound"
  website: string
  knowledgeFiles: string[]
  channels: ChannelKey[]
  integrations: string[]
}

const industries = ["Software", "Healthcare", "Hospitality", "Real Estate", "Retail", "Financial Services"]
const functionRoles: Record<string, string[]> = {
  Sales: ["Sales Development Rep", "Event Coordinator"],
  Support: ["Tech Support (L1)", "Order Support"],
  Operations: ["Front Desk", "Collections"],
}
const roleTypeMap: Record<string, AgentProfile["type"]> = {
  "Sales Development Rep": "Outbound",
  "Event Coordinator": "Outbound",
  "Tech Support (L1)": "Inbound",
  "Order Support": "Inbound",
  "Front Desk": "Inbound",
  Collections: "Outbound",
}
const channelLabelMap: Record<ChannelKey, string> = {
  voice: "Voice",
  chat: "Web Chat",
  email: "Email",
  whatsapp: "WhatsApp",
}
const integrationOptions = ["CRM", "HelpDesk", "ERP", "Calendar"]

const agentDirectory: Record<string, AgentProfile> = {
  "agent-sarah": {
    id: "agent-sarah",
    name: "Sarah",
    role: "Sales Development Rep",
    function: "Sales",
    industry: "Healthcare",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
    type: "Outbound",
    website: "https://quickai.com/help-center",
    knowledgeFiles: ["SDR-playbook.pdf"],
    channels: ["voice", "chat", "email"],
    integrations: ["CRM", "HelpDesk"],
  },
}

const metrics = [
  { label: "Calls Made", value: "1,240" },
  { label: "Connected", value: "850", sub: "68%" },
  { label: "Qualified Leads", value: "142" },
  { label: "Meetings Booked", value: "45" },
]

const campaigns: Campaign[] = [
  {
    id: "cmp-1",
    name: "Corporate Gifting Campaign",
    type: "Outbound Call",
    status: "Active",
    processed: 450,
    total: 1000,
    outcome: "12 Leads Generated",
  },
  {
    id: "cmp-2",
    name: "The Arabian Night Event",
    type: "Email",
    status: "Completed",
    processed: 1000,
    total: 1000,
    outcome: "34 Meetings Booked",
  },
]

function DavidAgentManagePage() {
  const kpis = [
    { label: "Call Volume", value: "142", sub: "+12% vs yesterday", tone: "text-emerald-300" },
    { label: "Appointments Booked", value: "38", sub: "Primary metric", tone: "text-sky-200" },
    { label: "Escalations", value: "3", sub: "Critical safety metric", tone: "text-rose-300" },
    { label: "Avg Handle Time", value: "1m 45s", sub: "Efficiency", tone: "text-blue-200" },
  ]

  const channelPills: ChannelKey[] = ["voice", "chat", "email"]

  const liveActivityLogs = [
    {
      id: "log-1",
      patient: "Lena Ortiz",
      intent: "Booking",
      outcome: "Booked with Dr. Smith",
      time: "2 mins ago",
      channel: "Incoming Call",
      facility: "Cardiology Front Desk",
      recordingDuration: "3m 12s",
      transcript: [
        { id: "lena-1", speaker: "Patient", time: "00:00", message: "Hi, I'm Lena. I need to book my cardiac follow-up." },
        { id: "lena-2", speaker: "David", time: "00:07", message: "Absolutely, are you looking to see Dr. Smith again?" },
        { id: "lena-3", speaker: "Patient", time: "00:12", message: "Yes, earliest available please." },
        { id: "lena-4", speaker: "David", time: "00:18", message: "You’re confirmed for Thursday 3:00 PM with Dr. Smith. Anything else I can help with?" },
      ],
    },
    {
      id: "log-2",
      patient: "Unknown Number",
      intent: "Emergency",
      outcome: "Transferred to Nurse Line",
      time: "7 mins ago",
      channel: "Voice",
      facility: "Nurse Escalation Desk",
      recordingDuration: "2m 08s",
      transcript: [
        { id: "unknown-1", speaker: "Patient", time: "00:00", message: "I'm feeling intense chest pressure right now." },
        { id: "unknown-2", speaker: "David", time: "00:05", message: "I'm here with you. I'm transferring you immediately to our nurse line—please stay on the call." },
        { id: "unknown-3", speaker: "Patient", time: "00:11", message: "Okay, please hurry." },
      ],
    },
    {
      id: "log-3",
      patient: "Marcus Vance",
      intent: "Billing Question",
      outcome: "Answered insurance FAQ",
      time: "12 mins ago",
      channel: "WhatsApp",
      facility: "Insurance Desk",
      recordingDuration: null,
      transcript: [
        { id: "marcus-1", speaker: "Patient", time: "00:00", message: "Hi, Marcus here. Does the clinic accept BlueCross PPO?" },
        { id: "marcus-2", speaker: "David", time: "00:04", message: "Yes, we accept BlueCross PPO plans. Would you like me to email the coverage sheet?" },
        { id: "marcus-3", speaker: "Patient", time: "00:10", message: "Yes please, that would be perfect." },
        { id: "marcus-4", speaker: "David", time: "00:15", message: "Done. You’ll see it in your inbox now—let me know if you have any other questions." },
      ],
    },
  ]

  const intentStyles: Record<string, string> = {
    Booking: "bg-emerald-500/15 text-emerald-200",
    Reschedule: "bg-blue-500/15 text-blue-200",
    Emergency: "bg-rose-500/15 text-rose-200",
    "Billing Question": "bg-amber-500/15 text-amber-200",
  }

  const providerRoster = [
    {
      id: "dr-smith",
      name: "Dr. Smith",
      specialty: "Cardiology",
      photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=300&q=80",
      calendar: "Connected (Google Cal)",
      appointmentTypes: ["Consult - 30m", "Follow-up - 20m"],
      accepting: true,
    },
    {
      id: "dr-jones",
      name: "Dr. Jones",
      specialty: "Family Medicine",
      photo: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80",
      calendar: "Connected (Google Cal)",
      appointmentTypes: ["General Visit - 30m", "Annual Physical - 60m"],
      accepting: false,
    },
  ]

  const triageRules = [
    {
      id: "triage-1",
      trigger: ["Chest pain", "Shortness of breath", "Bleeding"],
      action: "Immediate Transfer -> Emergency Line (+1 555-9111)",
      response: '"I am transferring you to a nurse immediately. Please hold."',
    },
    {
      id: "triage-2",
      trigger: ["Prescription reaction", "Severe dizziness"],
      action: "Notify On-Call Nurse -> escalate via secure chat",
      response: '"I\'m connecting you with a clinician for safety. Stay on the line."',
    },
  ]

  const knowledgeUploads = [
    { id: "file-policy", name: "Clinic Policy (PDF)", status: "Synced this morning" },
    { id: "file-insurance", name: "Insurance Accepted List (PDF)", status: "Updated yesterday" },
  ]

  const hoursOfOperation = [
    { day: "Mon", hours: "8:00a - 6:00p", active: true },
    { day: "Tue", hours: "8:00a - 6:00p", active: true },
    { day: "Wed", hours: "8:00a - 6:00p", active: true },
    { day: "Thu", hours: "8:00a - 6:00p", active: true },
    { day: "Fri", hours: "8:00a - 6:00p", active: true },
    { day: "Sat", hours: "Closed", active: false },
    { day: "Sun", hours: "Closed", active: false },
  ]

  const faqSnippets = [
    { question: "Where is parking?", answer: "We have a garage on 5th street." },
    { question: "Do you take BlueCross?", answer: "Yes, PPO only." },
  ]

  const [providerStatus, setProviderStatus] = useState<Record<string, boolean>>(
    () =>
      providerRoster.reduce(
        (acc, provider) => ({
          ...acc,
          [provider.id]: provider.accepting,
        }),
        {},
      ),
  )
  const [simulateOpen, setSimulateOpen] = useState(false)
  const [transcriptOpen, setTranscriptOpen] = useState(false)
  const [transcriptLog, setTranscriptLog] = useState<(typeof liveActivityLogs)[number] | null>(null)

  const handleProviderToggle = (id: string, checked: boolean) => {
    setProviderStatus((prev) => ({ ...prev, [id]: checked }))
  }
  const handleTranscriptClick = (log: (typeof liveActivityLogs)[number]) => {
    setTranscriptLog(log)
    setTranscriptOpen(true)
  }

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase()

  return (
    <>
      <Button
        onClick={() => setSimulateOpen(true)}
        className="fixed right-8 top-28 z-30 flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-5 text-base font-semibold shadow-2xl hover:bg-emerald-400"
      >
        <PhoneCall className="h-5 w-5" />
        Test Call
      </Button>
      <div className="space-y-10">
        <section className="rounded-3xl border border-border/40 bg-gradient-to-br from-primary/10 via-background to-background p-8 shadow-lg">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-white/30 shadow-lg">
                <AvatarImage src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80" alt="David" />
                <AvatarFallback>DA</AvatarFallback>
              </Avatar>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-semibold text-foreground">David</h1>
                  <Badge className="bg-emerald-500/20 text-emerald-300">Online (Listening)</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <BadgeCheck className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">Front Desk (Inbound)</span>
                  <span>| Healthcare</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <Badge className="bg-emerald-500/15 text-emerald-300">Inbound</Badge>
                  <div className="flex gap-2">
                    {channelPills.map((channel) => {
                      const Icon = channelIconMap[channel]
                      return (
                        <span key={channel} className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                          <Icon className="h-4 w-4" />
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
            <Button variant="outline" size="icon" className="rounded-2xl" aria-label="Agent settings">
              <Cog className="h-5 w-5" />
            </Button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {kpis.map((kpi) => (
              <Card key={kpi.label} className="rounded-2xl border border-border/40 bg-background/70">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs uppercase tracking-widest text-muted-foreground">
                    {kpi.label}
                  </CardDescription>
                  <CardTitle className="text-2xl font-semibold text-foreground">{kpi.value}</CardTitle>
                </CardHeader>
                {kpi.sub ? (
                  <CardContent>
                    <p className={`text-sm ${kpi.tone ?? "text-muted-foreground"}`}>{kpi.sub}</p>
                  </CardContent>
                ) : null}
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <Tabs defaultValue="activity" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-foreground">Clinic Ops Hub</h2>
              <TabsList className="rounded-full border border-border/60 bg-background/70 p-1">
                <TabsTrigger value="activity" className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                  Live Activity
                </TabsTrigger>
                <TabsTrigger value="roster" className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                  Provider Roster
                </TabsTrigger>
                <TabsTrigger value="triage" className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                  Triage Rules
                </TabsTrigger>
                <TabsTrigger value="knowledge" className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                  Knowledge
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="activity">
              <Card className="rounded-3xl border border-border/60 bg-card/95 p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-300">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-muted-foreground">Live Activity</p>
                    <h3 className="text-xl font-semibold text-foreground">Recent Incoming Logs</h3>
                  </div>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-border/50">
                  <table className="min-w-full divide-y divide-border text-sm">
                    <thead className="bg-muted/40 text-xs uppercase tracking-widest text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">Patient</th>
                        <th className="px-4 py-3 text-left font-medium">Intent</th>
                        <th className="px-4 py-3 text-left font-medium">Outcome</th>
                        <th className="px-4 py-3 text-left font-medium">Time</th>
                        <th className="px-4 py-3 text-left font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {liveActivityLogs.map((log) => (
                        <tr key={log.id} className="bg-background/70">
                          <td className="px-4 py-3">
                            <p className="font-medium text-foreground">{log.patient}</p>
                            <p className="text-xs text-muted-foreground">{log.channel}</p>
                          </td>
                          <td className="px-4 py-3">
                            <Badge className={intentStyles[log.intent] ?? "bg-muted text-foreground"}>{log.intent}</Badge>
                          </td>
                          <td className="px-4 py-3 text-foreground">{log.outcome}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{log.time}</td>
                          <td className="px-4 py-3">
                            <Button type="button" variant="outline" size="sm" className="rounded-full" onClick={() => handleTranscriptClick(log)}>
                              View Transcript
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="roster">
              <div className="grid gap-4 md:grid-cols-2">
                {providerRoster.map((provider) => (
                  <Card key={provider.id} className="rounded-2xl border border-border/60 bg-card/95 p-5">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={provider.photo} alt={provider.name} />
                        <AvatarFallback>{provider.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{provider.name}</h3>
                        <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-border/60 px-4 py-2">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">Accepting new patients</p>
                        <p className="text-sm text-foreground">{providerStatus[provider.id] ? "Enabled" : "Paused"}</p>
                      </div>
                      <Switch checked={providerStatus[provider.id]} onCheckedChange={(checked) => handleProviderToggle(provider.id, checked)} />
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {provider.calendar}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {provider.appointmentTypes.map((type) => (
                        <span key={type} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                          {type}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
                <button
                  type="button"
                  className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/70 text-center text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <Plus className="mb-2 h-6 w-6" />
                  Add Provider
                </button>
              </div>
            </TabsContent>

            <TabsContent value="triage">
              <div className="space-y-4">
                {triageRules.map((rule) => (
                  <div key={rule.id} className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Trigger</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {rule.trigger.map((keyword) => (
                            <span key={keyword} className="rounded-full bg-rose-500/15 px-3 py-1 text-xs text-rose-100">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Badge className="bg-rose-500/20 text-rose-100">Safety</Badge>
                    </div>
                    <div className="mt-4 space-y-2 text-sm">
                      <p className="text-foreground">
                        <span className="font-semibold text-rose-100">Action:</span> {rule.action}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-semibold text-foreground">Response:</span> {rule.response}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="knowledge">
              <div className="grid gap-5 lg:grid-cols-3">
                <Card className="rounded-2xl border border-border/60 bg-card/95">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-foreground">Knowledge Files</CardTitle>
                    <CardDescription>Clinic playbooks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      {knowledgeUploads.map((file) => (
                        <li key={file.id} className="flex items-center justify-between rounded-xl border border-border/60 px-3 py-2">
                          <span className="font-medium text-foreground">{file.name}</span>
                          <span className="text-xs text-muted-foreground">{file.status}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl border border-border/60 bg-card/95">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-foreground">Hours of Operation</CardTitle>
                    <CardDescription>Broadcasted to IVR + chat</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                    {hoursOfOperation.map((entry) => (
                      <div
                        key={entry.day}
                        className={`rounded-xl border px-3 py-2 ${
                          entry.active ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-100" : "border-border/60 text-muted-foreground"
                        }`}
                      >
                        <p className="text-xs uppercase tracking-widest">{entry.day}</p>
                        <p className="text-sm font-medium">{entry.hours}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="rounded-2xl border border-border/60 bg-card/95">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-foreground">FAQ Snippets</CardTitle>
                    <CardDescription>Quick replies surfaced in chat</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {faqSnippets.map((faq) => (
                      <div key={faq.question} className="rounded-xl border border-border/60 px-3 py-2">
                        <p className="font-medium text-foreground">{faq.question}</p>
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>

      <Dialog
        open={transcriptOpen}
        onOpenChange={(open) => {
          setTranscriptOpen(open)
          if (!open) setTranscriptLog(null)
        }}
      >
        <DialogContent className="max-w-3xl rounded-3xl border border-border/60 bg-background/95 p-0 shadow-2xl [&>button:last-of-type]:hidden">
          {transcriptLog ? (
            <div className="flex flex-col rounded-3xl bg-[#0f1116]">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-3xl border-b border-white/5 bg-[#14161c] px-6 py-5">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 bg-primary text-primary-foreground">
                    <AvatarFallback className="text-base font-semibold">{getInitials(transcriptLog.patient)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{transcriptLog.patient}</h3>
                    <p className="text-sm text-white/50">{transcriptLog.facility ?? "Valley Medical"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-100">{transcriptLog.intent}</Badge>
                  <Badge className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">Lead Score: 85</Badge>
                  <Button variant="ghost" size="icon" onClick={() => setTranscriptOpen(false)}>
                    <span aria-hidden="true">&times;</span>
                    <span className="sr-only">Close</span>
                  </Button>
                </div>
              </div>
              <div className="rounded-b-3xl bg-[#0f1116] px-6 py-6 text-sm text-white/70">
                <div className="relative pl-10">
                  <span className="absolute left-[22px] top-8 bottom-0 w-px bg-white/10" />
                  <div className="relative pl-8">
                    <span className="absolute left-0 top-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-emerald-300">
                      <PhoneCall className="h-4 w-4" />
                    </span>
                    <div className="text-sm font-semibold text-white">
                      Inbound Call
                      <span className="ml-2 text-xs text-emerald-300">Connected ({transcriptLog.recordingDuration ?? "Live"})</span>
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-widest text-white/50">
                      {transcriptLog.channel} · {transcriptLog.time}
                    </p>
                    {transcriptLog.recordingDuration ? (
                      <button
                        type="button"
                        className="mt-3 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs text-white/80"
                      >
                        <Play className="h-4 w-4 text-white/70" />
                        <span>Play Recording</span>
                        <span className="flex items-end gap-0.5 text-sky-300">
                          <span className="block h-1.5 w-0.5 rounded-full bg-current" />
                          <span className="block h-3 w-0.5 rounded-full bg-current" />
                          <span className="block h-2.5 w-0.5 rounded-full bg-current" />
                          <span className="block h-2 w-0.5 rounded-full bg-current" />
                        </span>
                        <span>00:00 / {transcriptLog.recordingDuration}</span>
                      </button>
                    ) : null}
                  </div>

                  <div className="relative mt-8 pl-8">
                    <span className="absolute left-0 top-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sky-300">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div className="text-sm font-semibold text-white">
                      Transcript
                      <span className="ml-2 text-xs text-white/50">Latest exchange</span>
                    </div>
                    <div className="mt-4 flex flex-col gap-3">
                      {transcriptLog.transcript.map((entry) => {
                        const isPatient = entry.speaker === "Patient"
                        return (
                          <div key={entry.id} className={isPatient ? "flex justify-start" : "flex justify-end"}>
                            <div
                              className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                                isPatient ? "bg-rose-500/15 text-rose-50" : "bg-sky-500/15 text-sky-50"
                              }`}
                            >
                              <p className="text-[11px] uppercase tracking-widest text-white/60">{entry.time}</p>
                              <p className="mt-1 text-sm">{entry.message}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={simulateOpen} onOpenChange={setSimulateOpen}>
        <DialogContent className="max-w-lg rounded-3xl border border-border/60 bg-background/95 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">Simulate Patient Call</DialogTitle>
            <CardDescription>Chat as a patient to test routing logic before going live.</CardDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="sim-name">Patient name</Label>
              <Input id="sim-name" placeholder="Sarah Jenkins" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sim-intent">Intent</Label>
              <Select defaultValue="booking">
                <SelectTrigger id="sim-intent">
                  <SelectValue placeholder="Select intent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="booking">Booking</SelectItem>
                  <SelectItem value="reschedule">Reschedule</SelectItem>
                  <SelectItem value="billing">Billing Question</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sim-message">Patient message</Label>
              <Textarea id="sim-message" placeholder="Hi, I'm experiencing chest tightness and need to speak to someone." className="min-h-[120px]" />
            </div>
          </div>
          <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <Button variant="outline" className="grow sm:grow-0" onClick={() => setSimulateOpen(false)}>
              Cancel
            </Button>
            <Button className="grow sm:grow-0">Start Simulation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default function AgentPage() {
  const { id } = useParams()

  if (id === "agent-david") {
    return <DavidAgentManagePage />
  }

  const selectedAgent = agentDirectory[id as keyof typeof agentDirectory] ?? agentDirectory["agent-sarah"]
  const [agent, setAgent] = useState<AgentProfile>(selectedAgent)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [wizardOpen, setWizardOpen] = useState(false)

  useEffect(() => {
    setAgent(selectedAgent)
  }, [selectedAgent])

  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-border/40 bg-gradient-to-br from-primary/10 via-background to-background p-8 shadow-lg">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-white/30 shadow-lg">
              <AvatarImage src={agent.avatar} alt={agent.name} />
              <AvatarFallback>{agent.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-semibold text-foreground">{agent.name}</h1>
                <Badge className="bg-emerald-500/20 text-emerald-300">Active</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <BadgeCheck className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">{agent.role}</span>
                {agent.industry ? (
                  <span>
                    {"\u00B7"} {agent.industry}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <Badge className={agent.type === "Inbound" ? "bg-emerald-500/15 text-emerald-300" : "bg-blue-500/15 text-blue-300"}>
                  {agent.type ?? "Inbound"}
                </Badge>
                <div className="flex gap-2">
                  {(agent.channels ?? []).map((channel) => {
                    const Icon = channelIconMap[channel as ChannelKey]
                    if (!Icon) return null
                    return (
                      <span key={channel} className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                        <Icon className="h-4 w-4" />
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="rounded-2xl" onClick={() => setSettingsOpen(true)}>
              <Cog className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label} className="rounded-2xl border border-border/40 bg-background/70">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase tracking-widest text-muted-foreground">
                  {metric.label}
                </CardDescription>
                <CardTitle className="text-2xl font-semibold text-foreground">{metric.value}</CardTitle>
              </CardHeader>
              {metric.sub ? (
                <CardContent>
                  <p className="text-sm text-muted-foreground">{metric.sub} conversion rate</p>
                </CardContent>
              ) : null}
            </Card>
          ))}
        </div>
      </section>

      <AgentSettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} agent={agent} onSave={setAgent} />
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Campaigns & Tasks</h2>
          </div>
          <Button className="rounded-2xl px-6 py-5 text-base" onClick={() => setWizardOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Create Campaign
          </Button>
        </div>
        <Card className="rounded-3xl border border-border/50">
          <CardContent className="p-0">
            <div className="grid grid-cols-[1.8fr,1fr,1.4fr,1fr,0.8fr] gap-4 border-b border-border/50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span>Campaign</span>
              <span>Status</span>
              <span>Progress</span>
              <span>Outcome</span>
              <span className="text-right">Action</span>
            </div>
            <div className="divide-y divide-border/40">
              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="grid grid-cols-[1.8fr,1fr,1.4fr,1fr,0.8fr] items-center gap-4 px-6 py-5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-foreground">{campaign.name}</p>
                  </div>
                  <div>
                    <Badge
                      className={
                        campaign.status === "Active"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : campaign.status === "Paused"
                          ? "bg-amber-500/15 text-amber-200"
                          : "bg-muted text-muted-foreground"
                      }
                    >
                      {campaign.status}
                    </Badge>
                  </div>
                  <div>
                    <Progress value={(campaign.processed / campaign.total) * 100} className="mb-1" />
                    <p className="text-xs text-muted-foreground">
                      {campaign.processed}/{campaign.total} contacts processed
                    </p>
                  </div>
                  <div className="text-muted-foreground">{campaign.outcome}</div>
                  <div className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/agent/${agent.id}/campaign/${campaign.id}`} state={{ campaignName: campaign.name }}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <CreateCampaignWizard open={wizardOpen} onOpenChange={setWizardOpen} />
    </div>
  )
}

type AgentSettingsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  agent: AgentProfile
  onSave: (agent: AgentProfile) => void
}

function AgentSettingsDialog({ open, onOpenChange, agent, onSave }: AgentSettingsDialogProps) {
  const [form, setForm] = useState(agent)
  const knowledgeInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setForm(agent)
    }
  }, [agent, open])

  const handleFunctionChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      function: value,
      role: "",
      type: "Inbound",
    }))
  }

  const handleRoleChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      role: value,
      type: roleTypeMap[value] ?? prev.type,
    }))
  }

  const toggleChannel = (channel: ChannelKey) => {
    setForm((prev) => {
      const exists = prev.channels.includes(channel)
      return {
        ...prev,
        channels: exists ? prev.channels.filter((entry) => entry !== channel) : [...prev.channels, channel],
      }
    })
  }

  const toggleIntegration = (integration: string) => {
    setForm((prev) => {
      const exists = prev.integrations.includes(integration)
      return {
        ...prev,
        integrations: exists ? prev.integrations.filter((entry) => entry !== integration) : [...prev.integrations, integration],
      }
    })
  }

  const handleKnowledgeUpload = (files: FileList | null) => {
    if (!files) return
    const uploads = Array.from(files).map((file) => file.name)
    setForm((prev) => ({
      ...prev,
      knowledgeFiles: Array.from(new Set([...prev.knowledgeFiles, ...uploads])),
    }))
  }

  const handleKnowledgeRemove = (name: string) => {
    setForm((prev) => ({
      ...prev,
      knowledgeFiles: prev.knowledgeFiles.filter((file) => file !== name),
    }))
  }

  const handleSave = () => {
    onSave(form)
    onOpenChange(false)
  }

  const pillClass = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition ${
      active ? "border-primary/70 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
    }`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl rounded-3xl border border-border/60 bg-background/95 p-0 shadow-2xl">
        <div className="flex flex-col gap-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <DialogTitle className="text-2xl font-semibold">Edit Agent Profile</DialogTitle>
              <span className={`rounded-full border px-4 py-1 text-xs font-semibold tracking-wide ${form.type === "Inbound" ? "border-emerald-400/70 text-emerald-200" : "border-blue-400/70 text-blue-200"}`}>
                {form.type}
              </span>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <section className="rounded-2xl border border-border/60 bg-background/80 p-4 shadow-sm space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Identity</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Name</Label>
                    <Input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} className="mt-2" />
                  </div>
                  <div>
                    <Label>Industry</Label>
                    <Select value={form.industry} onValueChange={(value) => setForm((prev) => ({ ...prev, industry: value }))}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Function</Label>
                    <Select value={form.function} onValueChange={handleFunctionChange}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select function" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(functionRoles).map((fn) => (
                          <SelectItem key={fn} value={fn}>
                            {fn}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Role</Label>
                    <Select value={form.role} onValueChange={handleRoleChange} disabled={!form.function}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder={form.function ? "Select role" : "Choose function first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {(form.function ? functionRoles[form.function] ?? [] : []).map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Docs</p>
                <div className="mt-3 rounded-2xl border border-dashed border-border px-3 py-3">
                  <input
                    ref={knowledgeInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.txt"
                    className="hidden"
                    onChange={(event) => {
                      handleKnowledgeUpload(event.target.files)
                      event.target.value = ""
                    }}
                  />
                  <Button type="button" variant="outline" className="rounded-full text-xs" onClick={() => knowledgeInputRef.current?.click()}>
                    Upload docs
                  </Button>
                  {form.knowledgeFiles.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground max-h-24 overflow-y-auto">
                      {form.knowledgeFiles.map((file) => (
                        <span key={file} className="flex items-center gap-1 rounded-full border border-border px-2 py-1">
                          {file}
                          <button type="button" onClick={() => handleKnowledgeRemove(file)}>
                            {"\u00d7"}
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-muted-foreground">No docs uploaded yet.</p>
                  )}
                </div>
              </div>
            </section>
            <section className="rounded-2xl border border-border/60 bg-background/80 p-4 shadow-sm space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Channels</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {(Object.keys(channelIconMap) as ChannelKey[]).map((channel) => {
                    const active = form.channels.includes(channel)
                    const Icon = channelIconMap[channel]
                    return (
                      <button key={channel} type="button" className={`${pillClass(active)} flex items-center gap-2`} onClick={() => toggleChannel(channel)}>
                        <Icon className="h-4 w-4" />
                        {channelLabelMap[channel]}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Integrations</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {integrationOptions.map((integration) => {
                    const active = form.integrations.includes(integration)
                    return (
                      <button key={integration} type="button" className={pillClass(active)} onClick={() => toggleIntegration(integration)}>
                        {integration}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest">Website</Label>
                <Input value={form.website} onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))} className="mt-2" placeholder="https://..." />
              </div>
            </section>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 px-6 py-4">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


type WizardState = {
  campaignName: string
  goal: "qualify-interest" | "setup-meeting" | "book-order"
  durationFrom: string
  durationTo: string
  knowledgeFiles: string[]
  scriptOutline: string
  guardrails: Array<{ id: string; text: string }>
  dataSource: "csv" | "crm"
  crmDataset: string
  csvFiles: string[]
  timeStart: string
  timeEnd: string
  retries: "1" | "2" | "3"
}

const initialWizardState: WizardState = {
  campaignName: "Swiss Arabian VIP Outreach",
  goal: "qualify-interest",
  durationFrom: "",
  durationTo: "",
  knowledgeFiles: [],
  scriptOutline:
    "Hi {{first_name}}, this is Sarah with Swiss Arabian. We're curating a limited Santal Oud run and would love to share a personalized bottle preview if you're open to it.",
  guardrails: [
    { id: "g1", text: "Introduce Swiss Arabian and the Dubai atelier within the first two sentences." },
    { id: "g2", text: "Do not promise packaging or pricing tiers that haven't been approved by the concierge team." },
  ],
  dataSource: "csv",
  crmDataset: "VIP Fragrance Patrons · Eid",
  csvFiles: [],
  timeStart: "10:00 AM",
  timeEnd: "04:00 PM",
  retries: "2",
}

const goalSummaries = {
  "qualify-interest": {
    label: "Qualify Interest",
    successAction: "Capture scent brief plus bottle count",
    crmUpdate: "Mark profile as Ready for Proposal",
  },
  "setup-meeting": {
    label: "Setup Meeting",
    successAction: "Reserve a slot with the Dubai perfumery team",
    crmUpdate: "Tag client as Consultation Booked",
  },
  "book-order": {
    label: "Book Order",
    successAction: "Initiate bespoke order paperwork",
    crmUpdate: "Move record to Production Queue",
  },
}

function CreateCampaignWizard({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialWizardState)

  const stepTitles = ["Campaign Setup", "Messaging & Guardrails", "Audience & Dialing", "Confirm & Launch"]

  const closeWizard = () => {
    onOpenChange(false)
    setStep(0)
    setForm(initialWizardState)
}

type DatePickerFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  align?: "left" | "right"
}

function DatePickerField({ label, value, onChange, align = "left" }: DatePickerFieldProps) {
  const [open, setOpen] = useState(false)
  const [viewDate, setViewDate] = useState(() => (value ? new Date(value) : new Date()))
  const containerRef = useRef<HTMLDivElement>(null)

  const parsedValue = value ? new Date(value) : null
  const formattedValue = formatDisplayDate(parsedValue)
  const calendarDays = useMemo(() => buildCalendarDays(viewDate), [viewDate])

  useEffect(() => {
    if (value) {
      const next = new Date(value)
      if (!Number.isNaN(next.getTime())) {
        setViewDate(next)
      }
    }
  }, [value])

  useEffect(() => {
    if (!open) return
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    window.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClick)
      window.removeEventListener("keydown", handleKey)
    }
  }, [open])

  const selectDate = (date: Date) => {
    onChange(formatIsoDateLocal(date))
    setViewDate(new Date(date))
    setOpen(false)
  }

  const goMonth = (delta: number) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1))
  }

  const handleToday = () => selectDate(new Date())

  const handleClear = () => {
    onChange("")
    setOpen(false)
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      <Label>{label}</Label>
      <div className="relative">
        <Input
          type="text"
          value={formattedValue}
          readOnly
          placeholder="dd-mm-yyyy"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          className="h-10 cursor-pointer pr-10"
        />
        <CalendarDays className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        {open ? (
          <div
            role="dialog"
            aria-label={`${label} calendar`}
            className={`absolute z-50 mt-2 w-64 rounded-2xl border border-border bg-background/95 p-4 text-sm shadow-xl backdrop-blur dark:bg-zinc-900 ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-foreground">
              <button
                type="button"
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                onClick={() => goMonth(-1)}
                aria-label="Previous month"
              >
                &larr;
              </button>
              <span>{viewDate.toLocaleString("default", { month: "long", year: "numeric" })}</span>
              <button
                type="button"
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                onClick={() => goMonth(1)}
                aria-label="Next month"
              >
                &rarr;
              </button>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-wide text-muted-foreground">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1">
              {calendarDays.map(({ date, inMonth }) => {
                const isSelected = parsedValue ? isSameDay(date, parsedValue) : false
                const isToday = isSameDay(date, new Date())
                return (
                  <button
                    key={formatIsoDateLocal(date)}
                    type="button"
                    onClick={() => selectDate(date)}
                    className={`h-9 rounded-xl border text-sm transition ${
                      isSelected
                        ? "border-primary bg-primary/10 font-semibold text-primary"
                        : isToday
                        ? "border-border/60 text-foreground"
                        : "border-transparent text-muted-foreground"
                    } ${inMonth ? "hover:border-primary/50 hover:text-foreground" : "opacity-60"}`}
                  >
                    {date.getDate()}
                  </button>
                )
              })}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <button type="button" className="text-muted-foreground hover:text-foreground" onClick={handleClear}>
                Clear
              </button>
              <button type="button" className="text-primary hover:text-primary/80" onClick={handleToday}>
                Today
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function formatDisplayDate(date: Date | null) {
  if (!date || Number.isNaN(date.getTime())) return ""
  const day = `${date.getDate()}`.padStart(2, "0")
  const month = `${date.getMonth() + 1}`.padStart(2, "0")
  return `${day}-${month}-${date.getFullYear()}`
}

function formatIsoDateLocal(date: Date) {
  if (Number.isNaN(date.getTime())) return ""
  const day = `${date.getDate()}`.padStart(2, "0")
  const month = `${date.getMonth() + 1}`.padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

function isSameDay(a: Date | null, b: Date | null) {
  if (!a || !b) return false
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function buildCalendarDays(viewDate: Date) {
  const start = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1)
  const startOffset = start.getDay()
  const firstVisible = new Date(start)
  firstVisible.setDate(start.getDate() - startOffset)
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(firstVisible)
    date.setDate(firstVisible.getDate() + index)
    return { date, inMonth: date.getMonth() === viewDate.getMonth() }
  })
}

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0))

  const fileInputRef = useRef<HTMLInputElement>(null)
  const csvInputRef = useRef<HTMLInputElement>(null)

  const handleKnowledgeUpload = (files: FileList | null) => {
    if (!files) return
    const uploadNames = Array.from(files).map((file) => file.name)
    setForm((prev) => {
      const merged = [...prev.knowledgeFiles, ...uploadNames]
      return { ...prev, knowledgeFiles: Array.from(new Set(merged)) }
    })
  }

  const handleRemoveFile = (name: string) =>
    setForm((prev) => ({ ...prev, knowledgeFiles: prev.knowledgeFiles.filter((file) => file !== name) }))

  const handleCsvUpload = (files: FileList | null) => {
    if (!files) return
    const uploadNames = Array.from(files).map((file) => file.name)
    setForm((prev) => {
      const merged = [...prev.csvFiles, ...uploadNames]
      return { ...prev, csvFiles: Array.from(new Set(merged)) }
    })
  }

  const handleRemoveCsv = (name: string) =>
    setForm((prev) => ({ ...prev, csvFiles: prev.csvFiles.filter((file) => file !== name) }))

  const durationInfo = form.durationFrom && form.durationTo ? `${form.durationFrom} → ${form.durationTo}` : "Date range not set"
  const summary = useMemo(() => {
    const meta = goalSummaries[form.goal]
    const trainingInfo =
      form.knowledgeFiles.length > 0
        ? `${form.knowledgeFiles.length} uploaded dossier${form.knowledgeFiles.length > 1 ? "s" : ""}`
        : "House playbook"
    const sourceInfo =
      form.dataSource === "csv"
        ? form.csvFiles.length
          ? `Client list upload (${form.csvFiles.length} file${form.csvFiles.length > 1 ? "s" : ""})`
          : "Client list upload pending"
        : `Concierge CRM · ${form.crmDataset}`
    return {
      highlights: [
        { label: "Experience Goal", value: meta.label },
        { label: "Concierge Follow-up", value: meta.crmUpdate },
        { label: "Duration", value: durationInfo },
        { label: "Training Deck", value: trainingInfo },
        { label: "Lead Source", value: sourceInfo },
      ],
      details: [
        { label: "Success Action", value: meta.successAction },
        { label: "Outreach Window", value: `${form.timeStart} → ${form.timeEnd}` },
        { label: "Retry Attempts", value: `${form.retries} touch${form.retries === "1" ? "" : "es"}` },
        { label: "Tone Guardrails", value: `${form.guardrails.length} enforced` },
      ],
    }
  }, [form, durationInfo])
  const summaryRows = useMemo(() => [...summary.highlights, ...summary.details], [summary])

  if (!open) return null

  const portalTarget = typeof document !== "undefined" ? document.body : null
  if (!portalTarget) return null

  return createPortal(
    <>
      <div className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm" onClick={closeWizard} />
      <div className="fixed inset-0 z-[160] flex items-center justify-center p-3">
        <div className="flex h-[75vh] w-full max-w-3xl flex-col rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
          <header className="flex items-center justify-between border-b border-zinc-200 px-5 py-3 dark:border-zinc-800">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Step {step + 1} of 4</p>
              <h2 className="text-xl font-semibold text-foreground">{stepTitles[step]}</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={closeWizard}>
              <span className="sr-only">Close</span>
              <span aria-hidden="true">&times;</span>
            </Button>
          </header>

          <div className="px-5 pt-3">
            <div className="flex items-center gap-2.5">
              {stepTitles.map((title, index) => (
                <div key={title} className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                      index <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < stepTitles.length - 1 && <span className="h-px w-6 bg-border" />}
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {step === 0 && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Campaign name</Label>
                    <Input
                      value={form.campaignName}
                      onChange={(event) => setForm((prev) => ({ ...prev, campaignName: event.target.value }))}
                      placeholder="Swiss Arabian VIP Outreach"
                      className="h-10"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <DatePickerField
                      label="Start date"
                      value={form.durationFrom}
                      onChange={(value) => setForm((prev) => ({ ...prev, durationFrom: value }))}
                    />
                    <DatePickerField
                      label="End date"
                      value={form.durationTo}
                      onChange={(value) => setForm((prev) => ({ ...prev, durationTo: value }))}
                      align="right"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Goal</p>
                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    {[
                      { id: "qualify-interest", label: "Qualify Interest", icon: CheckCircle2 },
                      { id: "setup-meeting", label: "Setup Meeting", icon: CalendarDays },
                      { id: "book-order", label: "Book Order", icon: Ticket },
                    ].map((goal) => (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, goal: goal.id as WizardState["goal"] }))}
                        className={`rounded-2xl border px-3 py-3 text-left text-sm transition hover:border-primary ${
                          form.goal === goal.id ? "border-primary bg-primary/10" : "border-border"
                        }`}
                      >
                        <goal.icon className="mb-2 h-6 w-6 text-primary" />
                        <p className="font-semibold text-foreground">{goal.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-border/70 px-4 py-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-medium text-foreground">
                      Upload references ·{" "}
                      <span className="font-normal text-muted-foreground">Attach decks, scripts, or PDFs for the AI to learn from.</span>
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.txt"
                      className="hidden"
                      onChange={(event) => handleKnowledgeUpload(event.target.files)}
                    />
                  </div>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault()
                      handleKnowledgeUpload(event.dataTransfer.files)
                    }}
                    className="mt-3 rounded-2xl border-2 border-dashed border-border/80 px-5 py-5 text-center text-sm text-muted-foreground transition hover:border-primary/60"
                  >
                    Drop files here or tap to browse
                  </div>
                  {form.knowledgeFiles.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {form.knowledgeFiles.map((file) => (
                        <span key={file} className="flex items-center gap-2 rounded-full bg-muted px-3 py-1">
                          {file}
                          <button
                            type="button"
                            className="text-xs text-muted-foreground hover:text-foreground"
                            onClick={() => handleRemoveFile(file)}
                            aria-label={`Remove ${file}`}
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">No files attached yet.</p>
                  )}
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">AI generated script</p>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="gap-1"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          scriptOutline:
                            "Hi {{first_name}}, Sarah here from Swiss Arabian. I'm following up on your Santal Oud tasting—open to a quick chat about a personalized bottle run?",
                        }))
                      }
                    >
                      <Sparkles className="h-4 w-4" /> Refresh
                    </Button>
                  </div>
                  <Textarea
                    value={form.scriptOutline}
                    onChange={(event) => setForm((prev) => ({ ...prev, scriptOutline: event.target.value }))}
                    className="min-h-[140px]"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">Guardrails</p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          guardrails: [...prev.guardrails, { id: crypto.randomUUID(), text: "New guardrail" }],
                        }))
                      }
                    >
                      + Add guardrail
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {form.guardrails.map((guardrail, index) => (
                      <div key={guardrail.id} className="flex gap-3">
                        <Input
                          value={guardrail.text}
                          onChange={(event) =>
                            setForm((prev) => {
                              const next = [...prev.guardrails]
                              next[index] = { ...next[index], text: event.target.value }
                              return { ...prev, guardrails: next }
                            })
                          }
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              guardrails: prev.guardrails.filter((rail) => rail.id !== guardrail.id),
                            }))
                          }
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Data Source</p>
                  <div className="mt-3 inline-flex rounded-full border border-border bg-muted/30 p-1">
                    {["csv", "crm"].map((source) => (
                      <button
                        key={source}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, dataSource: source as WizardState["dataSource"] }))}
                        className={`rounded-full px-4 py-2 text-sm transition ${
                          form.dataSource === source ? "bg-background text-foreground shadow" : "text-muted-foreground"
                        }`}
                      >
                        {source === "csv" ? "Upload CSV" : "Select CRM List"}
                      </button>
                    ))}
                  </div>
                  {form.dataSource === "csv" ? (
                    <>
                      <input
                        ref={csvInputRef}
                        type="file"
                        accept=".csv"
                        multiple
                        className="hidden"
                        onChange={(event) => handleCsvUpload(event.target.files)}
                      />
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => csvInputRef.current?.click()}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                          event.preventDefault()
                          handleCsvUpload(event.dataTransfer.files)
                        }}
                        className="mt-4 rounded-2xl border-2 border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground transition hover:border-primary/60"
                      >
                        Drop CSV files here or tap to browse
                      </div>
                      {form.csvFiles.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                          {form.csvFiles.map((file) => (
                            <span key={file} className="flex items-center gap-2 rounded-full bg-muted px-3 py-1">
                              {file}
                              <button
                                type="button"
                                className="text-muted-foreground hover:text-foreground"
                                onClick={() => handleRemoveCsv(file)}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="mt-4">
                      <Label>CRM dataset</Label>
                      <Select value={form.crmDataset} onValueChange={(value) => setForm((prev) => ({ ...prev, crmDataset: value }))}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select dataset" />
                        </SelectTrigger>
                        <SelectContent className="min-w-[260px]">
                          <SelectItem value="VIP Fragrance Patrons · Eid" className="pr-8">
                            VIP Fragrance Patrons · Eid
                          </SelectItem>
                          <SelectItem value="Corporate Gifting Clients" className="pr-8">
                            Corporate Gifting Clients
                          </SelectItem>
                          <SelectItem value="Boutique Retail Partners" className="pr-8">
                            Boutique Retail Partners
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">Voice call window</p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <Label>Start time</Label>
                      <Select value={form.timeStart} onValueChange={(value) => setForm((prev) => ({ ...prev, timeStart: value }))}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="08:00 AM">08:00 AM</SelectItem>
                          <SelectItem value="09:00 AM">09:00 AM</SelectItem>
                          <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>End time</Label>
                      <Select value={form.timeEnd} onValueChange={(value) => setForm((prev) => ({ ...prev, timeEnd: value }))}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="03:00 PM">03:00 PM</SelectItem>
                          <SelectItem value="04:00 PM">04:00 PM</SelectItem>
                          <SelectItem value="05:00 PM">05:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Max retries</Label>
                      <Select value={form.retries} onValueChange={(value) => setForm((prev) => ({ ...prev, retries: value as WizardState["retries"] }))}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="rounded-2xl border border-border/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Ready to launch</p>
                    <h3 className="mt-1 text-2xl font-semibold text-foreground">{form.campaignName || "Untitled campaign"}</h3>
                  </div>
                  <Badge className="rounded-full bg-primary/10 text-primary">{goalSummaries[form.goal].label}</Badge>
                </div>
                <div className="mt-5 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  {summaryRows.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{item.label}</p>
                      <p className="text-base font-medium leading-snug text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <footer className="flex items-center justify-between border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
            <div className="text-sm text-muted-foreground">Progress {((step + 1) / stepTitles.length) * 100}%</div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={prevStep} disabled={step === 0}>
                Back
              </Button>
              {step === 3 ? (
                <Button onClick={closeWizard}>Launch Campaign</Button>
              ) : (
                <Button onClick={nextStep}>Next</Button>
              )}
            </div>
          </footer>
        </div>
      </div>
    </>,
    portalTarget,
  )
}
