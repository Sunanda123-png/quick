import { Mail, MessageCircle, MessageSquare, PhoneCall } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

export type AgentType = "Inbound" | "Outbound"

export type Agent = {
  id: string
  name: string
  role: string
  type: AgentType
  status: "Active" | "Inactive"
  channels: Array<"voice" | "chat" | "email" | "whatsapp">
  avatar: string
}

const channelIconMap = {
  voice: PhoneCall,
  chat: MessageSquare,
  email: Mail,
  whatsapp: MessageCircle,
}

export function AgentCard({
  agent,
  onStatusChange,
  manageLink,
}: {
  agent: Agent
  onStatusChange: (id: string, active: boolean) => void
  manageLink?: string
}) {
  const isActive = agent.status === "Active"

  return (
    <Card className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card/90 p-5 shadow-sm dark:border-white/5">
      <CardHeader className="flex flex-row items-start gap-3 p-0">
        <Avatar className="h-12 w-12 border border-border/60">
          <AvatarImage src={agent.avatar} alt={agent.name} />
          <AvatarFallback>{agent.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-base font-semibold text-foreground">{agent.name}</p>
          <p className="text-sm text-muted-foreground">{agent.role}</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 p-0">
        <div className="flex items-center gap-2">
          <Badge
            className={cn(
              "whitespace-nowrap px-3 py-1 text-xs",
              agent.type === "Inbound" ? "bg-emerald-500/15 text-emerald-500" : "bg-blue-500/15 text-blue-500",
            )}
            variant="glow"
          >
            {agent.type}
          </Badge>
        </div>
        <div className="flex gap-2">
          {agent.channels.map((channel) => {
            const Icon = channelIconMap[channel]
            return (
              <div
                key={`${agent.id}-${channel}`}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground/80"
              >
                <Icon className="h-5 w-5" />
              </div>
            )
          })}
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/50 px-4 py-2 text-sm dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${isActive ? "bg-emerald-400" : "bg-slate-400"}`} />
            <span>{isActive ? "Active" : "Inactive"}</span>
          </div>
          <Switch checked={isActive} onCheckedChange={(checked) => onStatusChange(agent.id, checked)} />
        </div>
        {manageLink ? (
          <Button variant="secondary" className="rounded-2xl" asChild>
            <Link to={manageLink}>Manage</Link>
          </Button>
        ) : (
          <Button variant="secondary" className="rounded-2xl" disabled>
            Manage
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
