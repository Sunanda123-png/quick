import { Mail, MessageCircle, PhoneCall, Play, Send, X } from "lucide-react"
import { useEffect } from "react"
import { createPortal } from "react-dom"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type LeadDetail = {
  id: string
  name: string
  company: string
  email: string
  phone: string
  location: string
  leadScore: number
}

type TimelineEvent =
  | { type: "email"; subject: string; time: string; preview: string }
  | { type: "call"; time: string; duration: string }
  | { type: "chat"; time: string; messages: Array<{ author: "agent" | "lead"; text: string }> }

const timeline: TimelineEvent[] = [
  {
    type: "email",
    subject: "Swiss Arabian Perfume House - Custom Bottle Preview",
    time: "2 days ago",
    preview: "Hi Lyla, delighted you sampled our Santal Oud blend. Attached is pricing for a 12-bottle personalized run plus the atelier mood board.",
  },
  {
    type: "call",
    time: "Yesterday",
    duration: "3m 48s",
  },
  {
    type: "chat",
    time: "Today",
    messages: [
      { author: "agent", text: "Hi Lyla, Sarah here - I'm the Swiss Arabian AI rep you met at the lounge. Ready to lock your order; are you leaning toward 12 or 24 bottles?" },
      { author: "lead", text: "Let's do 12 bottles to test response. I still want the lacquered midnight-blue bottle." },
      { author: "agent", text: "Perfect. I'll reserve the midnight-blue bottle with gold foil and capture your engraving text. Keep it \"Lyla.R\" on the plaque?" },
      { author: "lead", text: "Yes, and add a second line: \"Arabian Night Edition\". Need delivery before Eid." },
      { author: "agent", text: "Noted - I'll confirm the Eid delivery window and send the payment link plus sensory brief within the hour." },
    ],
  },
]

export function LeadDetailModal({ lead, open, onClose }: { lead: LeadDetail | null; open: boolean; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  if (!open || !lead) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 flex h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
        <header className="flex items-center justify-between border-b border-zinc-100 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${lead.name}`} />
              <AvatarFallback>{lead.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">{lead.name}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{lead.company}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-200">
              Lead Score: {lead.leadScore}
            </Badge>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-gray-50/70 px-6 py-6 dark:bg-zinc-900/40">
          <div className="relative ml-4 space-y-8">
            <span className="absolute left-0 top-0 h-full border-l-2 border-gray-200 dark:border-zinc-800" />
            {timeline.map((event, index) => {
              if (event.type === "email") {
                return (
                  <div key={index} className="relative pl-8">
                    <span className="absolute left-[-18px] top-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-500 shadow dark:bg-zinc-900">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Subject: {event.subject}
                      <span className="ml-2 text-xs text-zinc-500">{event.time}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">{event.preview}</p>
                    <button className="mt-2 text-xs font-semibold text-primary">View</button>
                  </div>
                )
              }

              if (event.type === "call") {
                return (
                  <div key={index} className="relative pl-8">
                    <span className="absolute left-[-18px] top-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-500 shadow dark:bg-zinc-900">
                      <PhoneCall className="h-4 w-4" />
                    </span>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Outbound Call
                      <span className="ml-2 text-xs text-green-600 dark:text-green-300">Connected ({event.duration})</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                      <Play className="h-3.5 w-3.5" />
                      Play Recording
                      <span className="flex items-end gap-0.5">
                        {[6, 12, 8, 14, 10].map((height) => (
                          <span key={height} className="w-0.5 rounded-full bg-blue-400" style={{ height }} />
                        ))}
                      </span>
                      <span>00:00 / {event.duration}</span>
                    </div>
                  </div>
                )
              }

              return (
                <div key={index} className="relative pl-8">
                  <span className="absolute left-[-18px] top-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-500 shadow dark:bg-zinc-900">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                    WhatsApp Conversation
                    <span className="ml-2 text-xs text-zinc-500">{event.time}</span>
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    {event.messages.map((message, msgIndex) => {
                      const isAgent = message.author === "agent"
                      return (
                        <div key={msgIndex} className={isAgent ? "flex justify-end" : "flex"}>
                          <div
                            className={cn(
                              "max-w-[60%] rounded-2xl px-3 py-2 text-sm",
                              isAgent
                                ? "bg-primary/10 text-primary rounded-tl-none"
                                : "bg-gray-200 text-gray-800 rounded-tr-none dark:bg-zinc-800 dark:text-zinc-100",
                            )}
                          >
                            {message.text}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <footer className="border-t border-zinc-100 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3">
            <Input placeholder="Reply via..." className="flex-1" />
            <Button variant="ghost" size="icon">
              <Mail className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <MessageCircle className="h-4 w-4" />
            </Button>
            <Button size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
