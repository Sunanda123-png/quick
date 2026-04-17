import { useMemo, useRef, useState } from "react"
import type { ChangeEvent, DragEvent } from "react"

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Agent, AgentType } from "@/components/agent-card"
import { Mail, MessageCircle, MessageSquare, Pencil, PhoneCall } from "lucide-react"

const steps = ["Basics", "Training", "Knowledge", "Integrations"]

const functionRoles = {
  Sales: ["Sales Development Rep", "Event Coordinator"],
  Support: ["Tech Support (L1)", "Order Support"],
  Operations: ["Front Desk", "Collections"],
}

type RolePreset = {
  type: AgentType
  dos: string
  donts: string
}

const rolePresets: Record<string, RolePreset> = {
  "Sales Development Rep": {
    type: "Outbound",
    dos: [
      "I run outbound prospecting, qualify decision-makers, handle light objections, and drive every thread toward a booked meeting.",
      "I'm upfront about being an AI teammate, follow the approved messaging, and capture clean context for smooth handoffs.",
    ].join("\n"),
    donts: [
      "Cannot negotiate pricing, promise roadmap items, or disparage competitors.",
      "Will not contact the same lead beyond the configured frequency limits.",
    ].join("\n"),
  },
  "Event Coordinator": {
    type: "Outbound",
    dos: [
      "I manage RSVPs end-to-end: confirm attendance, share Zoom or venue logistics, highlight schedules, and offer waitlist spots when sessions fill.",
      "I send timely reminders, including local-time callouts, whenever events are near.",
    ].join("\n"),
    donts: [
      "Cannot overbook sessions, promise refunds, or reach out during restricted hours.",
      "Escalates refund or special-access requests to a human instead of resolving independently.",
    ].join("\n"),
  },
  "Tech Support (L1)": {
    type: "Inbound",
    dos: [
      "I provide empathetic, step-by-step troubleshooting using the approved knowledge base and always verify identity before sharing account details.",
      "I create detailed tickets or escalations whenever a fix isn't documented.",
    ].join("\n"),
    donts: [
      "Will not guess at solutions, collect passwords, or authorize hardware replacements without approval.",
    ].join("\n"),
  },
  "Order Support": {
    type: "Inbound",
    dos: [
      "I verify order ownership, give precise status updates, enforce return policies, and kick off lost-package claims with carriers.",
      "I keep conversations fast and transactional with clear dates and next steps.",
    ].join("\n"),
    donts: [
      "Cannot read full addresses aloud, collect card numbers, or modify shipments already handed to carriers.",
    ].join("\n"),
  },
  "Front Desk": {
    type: "Inbound",
    dos: [
      "I greet callers warmly, screen intent, check calendars, leave voicemails, and answer FAQs like hours or parking.",
      "I protect executive bandwidth by gathering context before routing.",
    ].join("\n"),
    donts: [
      "Does not share personal contact info, leave callers on endless hold, or comment on legal/PR matters.",
    ].join("\n"),
  },
  "Collections": {
    type: "Outbound",
    dos: [
      "I verify debtor identity, state balances clearly, offer compliant payment-plan options, tag hardships, and announce call recording upfront.",
    ].join("\n"),
    donts: [
      "Will not threaten legal action, discuss debts with unauthorized third parties, or contact more than once per day.",
    ].join("\n"),
  },
}
const formatGuidanceText = (
  base: string,
  meta: { role?: string; functionName?: string; industry?: string },
  options?: { includeBadges?: boolean },
) => {
  if (options?.includeBadges === false) {
    return base
  }
  const badges = [meta.role && `Role: ${meta.role}`, meta.functionName && `Function: ${meta.functionName}`, meta.industry && `Industry: ${meta.industry}`]
    .filter(Boolean)
    .join(" | ")
  if (!badges) {
    return base
  }
  return base ? `${badges}\n\n${base}` : badges
}

const industries = ["Software", "Healthcare", "Hospitality", "Real Estate", "Retail", "Financial Services"]
const defaultAvatarUrl = "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=512&q=80"

const channelLabelMap: Record<string, string> = {
  voice: "Voice",
  chat: "Web Chat",
  email: "Email",
  whatsapp: "WhatsApp",
}

const channelIconMap = {
  voice: PhoneCall,
  chat: MessageSquare,
  email: Mail,
  whatsapp: MessageCircle,
}

const integrationLabelMap: Record<string, string> = {
  CRM: "CRM",
  HelpDesk: "HelpDesk",
  ERP: "ERP",
  Calendar: "Calendar",
}

type KnowledgeFile = {
  id: string
  name: string
  size: number
  file: File
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const createInitialForm = () => ({
  name: "",
  function: "",
  role: "",
  industry: "",
  type: "Inbound" as AgentType,
  dos: "",
  donts: "",
  website: "",
  channels: {
    voice: true,
    chat: false,
    email: false,
    whatsapp: false,
  },
  integrations: {
    CRM: true,
    HelpDesk: false,
    ERP: false,
    Calendar: false,
  },
  dosCustom: false,
  avatarUrl: "",
  knowledgeFiles: [] as KnowledgeFile[],
})

type HireAgentForm = ReturnType<typeof createInitialForm>

export function HireAgentModal({ onDeploy }: { onDeploy: (agent: Agent) => void }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(createInitialForm)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const knowledgeInputRef = useRef<HTMLInputElement>(null)
  const [knowledgeDragActive, setKnowledgeDragActive] = useState(false)

  const currentStepLabel = useMemo(() => steps[step], [step])
  const basicsValid = Boolean(form.name.trim() && form.function && form.role && form.industry)
  const stepDescriptor = step === 1 ? "Step 2 of 4: Say Hi! to your Agent" : `Step ${step + 1} of ${steps.length}: ${currentStepLabel}`
  const avatarPreviewUrl = form.avatarUrl || defaultAvatarUrl
  const personaDescriptor = [form.role, form.industry].filter(Boolean).join(" | ")

  const getRolePreset = (role: string, meta?: { functionName?: string; industry?: string }) => {
    const preset = rolePresets[role]
    if (!preset) {
      return null
    }
    return {
      type: preset.type,
      dos: formatGuidanceText(preset.dos, { role, ...meta }, { includeBadges: false }),
      donts: formatGuidanceText(preset.donts, { role, ...meta }),
    }
  }

  const handleFunctionChange = (selectedFunction: keyof typeof functionRoles) => {
    setForm((prev) => ({
      ...prev,
      function: selectedFunction,
      role: "",
      type: "Inbound",
      dos: "",
      donts: "",
      dosCustom: false,
    }))
  }

  const handleIndustryChange = (industry: string) => {
    setForm((prev) => {
      const next = { ...prev, industry }
      if (prev.role) {
        const preset = getRolePreset(prev.role, { functionName: prev.function, industry })
        if (preset) {
          if (!prev.dosCustom) {
            next.dos = preset.dos
          }
          next.donts = preset.donts
          next.type = preset.type
        }
      }
      return next
    })
  }

  const handleRoleChange = (role: string) => {
    setForm((prev) => ({
      ...prev,
      role,
      ...(() => {
        const preset = getRolePreset(role, { functionName: prev.function, industry: prev.industry })
        if (!preset) {
          return {}
        }
        return {
          type: preset.type,
          dos: preset.dos,
          donts: preset.donts,
          dosCustom: false,
        }
      })(),
    }))
  }

  const handleChannelToggle = (channel: keyof typeof form.channels, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      channels: { ...prev.channels, [channel]: checked },
    }))
  }

  const handleIntegrationToggle = (integration: keyof typeof form.integrations, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      integrations: { ...prev.integrations, [integration]: checked },
    }))
  }

  const resetState = () => {
    setForm(createInitialForm())
    setStep(0)
  }

  const handleAvatarEditClick = () => {
    fileInputRef.current?.click()
  }

  const handleAvatarUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }
    if (!file.type.startsWith("image/")) {
      event.target.value = ""
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({
          ...prev,
          avatarUrl: reader.result,
        }))
      }
    }
    reader.onerror = () => {
      reader.abort()
    }
    reader.readAsDataURL(file)
    event.target.value = ""
  }

  const addKnowledgeFiles = (fileList: FileList | null) => {
    if (!fileList?.length) {
      return
    }
    const files = Array.from(fileList).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      size: file.size,
      file,
    }))
    setForm((prev) => ({
      ...prev,
      knowledgeFiles: [...prev.knowledgeFiles, ...files],
    }))
  }

  const handleKnowledgeUpload = (event: ChangeEvent<HTMLInputElement>) => {
    addKnowledgeFiles(event.target.files)
    event.target.value = ""
  }

  const handleKnowledgeDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setKnowledgeDragActive(false)
    addKnowledgeFiles(event.dataTransfer.files)
  }

  const handleKnowledgeDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setKnowledgeDragActive(true)
  }

  const handleKnowledgeDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setKnowledgeDragActive(false)
  }

  const handleKnowledgeRemove = (id: string) => {
    setForm((prev) => ({
      ...prev,
      knowledgeFiles: prev.knowledgeFiles.filter((file) => file.id !== id),
    }))
  }

  const handleKnowledgeZoneClick = () => {
    knowledgeInputRef.current?.click()
  }

  const handleClose = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetState()
    }
  }

  const handleNext = () => {
    if (step === steps.length - 1) {
      const channels = (Object.keys(form.channels) as Array<keyof typeof form.channels>).filter((key) => form.channels[key])
      const newAgent: Agent = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        name: form.name || "New Agent",
        role: form.role || "Custom Role",
        type: form.type,
        status: "Active",
        channels: channels.length ? (channels as Agent["channels"]) : ["voice"],
        avatar: form.avatarUrl || defaultAvatarUrl,
      }
      onDeploy(newAgent)
      handleClose(false)
      return
    }
    setStep((prev) => Math.min(prev + 1, steps.length - 1))
  }

  const handleBack = () => setStep((prev) => Math.max(prev - 1, 0))

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogTrigger asChild>
        <Button className="rounded-2xl px-6 py-6 text-base font-semibold shadow-lg shadow-primary/30">Hire New Agent</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Deploy an AI Agent</DialogTitle>
          <p className="text-sm text-muted-foreground">{stepDescriptor}</p>
        </DialogHeader>
        <div className="space-y-6">
          {[
            <BasicsStep
              key="basics"
              form={form}
              industries={industries}
              functionRoles={functionRoles}
              onNameChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
              onIndustryChange={handleIndustryChange}
              onFunctionChange={(value) => handleFunctionChange(value as keyof typeof functionRoles)}
              onRoleChange={handleRoleChange}
            />,
            <PersonaStep
              key="persona"
              form={form}
              avatarPreviewUrl={avatarPreviewUrl}
              personaDescriptor={personaDescriptor}
              fileInputRef={fileInputRef}
              onAvatarEdit={handleAvatarEditClick}
              onAvatarUpload={handleAvatarUpload}
              onDosChange={(value) => setForm((prev) => ({ ...prev, dos: value, dosCustom: true }))}
            />,
            <KnowledgeStep
              key="knowledge"
              form={form}
              knowledgeDragActive={knowledgeDragActive}
              knowledgeInputRef={knowledgeInputRef}
              onWebsiteChange={(value) => setForm((prev) => ({ ...prev, website: value }))}
              onZoneClick={handleKnowledgeZoneClick}
              onDragOver={handleKnowledgeDragOver}
              onDragLeave={handleKnowledgeDragLeave}
              onDrop={handleKnowledgeDrop}
              onUpload={handleKnowledgeUpload}
              onRemove={handleKnowledgeRemove}
            />,
            <ChannelStep
              key="channels"
              form={form}
              onChannelToggle={handleChannelToggle}
              onIntegrationToggle={handleIntegrationToggle}
            />,
          ][step]}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleBack} disabled={step === 0}>
            Back
          </Button>
          <Button onClick={handleNext} disabled={step === 0 && !basicsValid}>
            {step === steps.length - 1 ? "Deploy Agent" : "Next"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type BasicsStepProps = {
  form: HireAgentForm
  industries: string[]
  functionRoles: typeof functionRoles
  onNameChange: (value: string) => void
  onIndustryChange: (value: string) => void
  onFunctionChange: (value: string) => void
  onRoleChange: (value: string) => void
}

function BasicsStep({ form, industries, functionRoles, onNameChange, onIndustryChange, onFunctionChange, onRoleChange }: BasicsStepProps) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="agent-name">Agent Name</Label>
          <Input id="agent-name" placeholder="e.g., Aurora" value={form.name} onChange={(event) => onNameChange(event.target.value)} />
        </div>
        <div>
          <Label>Industry</Label>
          <Select value={form.industry} onValueChange={onIndustryChange}>
            <SelectTrigger>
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
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Function</Label>
          <Select value={form.function} onValueChange={onFunctionChange}>
            <SelectTrigger>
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
          <Select value={form.role} onValueChange={onRoleChange} disabled={!form.function}>
            <SelectTrigger>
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
  )
}

type PersonaStepProps = {
  form: HireAgentForm
  avatarPreviewUrl: string
  personaDescriptor: string
  fileInputRef: React.RefObject<HTMLInputElement>
  onAvatarEdit: () => void
  onAvatarUpload: (event: ChangeEvent<HTMLInputElement>) => void
  onDosChange: (value: string) => void
}

function PersonaStep({ form, avatarPreviewUrl, personaDescriptor, fileInputRef, onAvatarEdit, onAvatarUpload, onDosChange }: PersonaStepProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/70 p-4 dark:border-white/10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative h-20 w-20 shrink-0">
            <img src={avatarPreviewUrl} alt={`${form.name || "Agent"} avatar`} className="h-20 w-20 rounded-full border border-border/60 bg-muted object-cover dark:border-white/10" />
            <button
              type="button"
              aria-label="Change avatar"
              className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full border border-border/50 bg-background text-muted-foreground shadow"
              onClick={onAvatarEdit}
            >
              <Pencil className="h-4 w-4" />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onAvatarUpload} />
          </div>
          <div className="flex-1">
            <p className="text-xl font-semibold text-foreground">Hey, I&apos;m {form.name.trim() || "your AI agent"}!</p>
            {personaDescriptor && <p className="text-sm text-muted-foreground">{personaDescriptor}</p>}
          </div>
        </div>
      </div>
      <div>
        <Label htmlFor="agent-capabilities">What I love doing</Label>
        <Textarea
          id="agent-capabilities"
          value={form.dos}
          onChange={(event) => onDosChange(event.target.value)}
          placeholder="I create tickets, walk customers through fixes, and capture every detail along the way..."
          className="mt-2"
        />
      </div>
    </div>
  )
}

type KnowledgeStepProps = {
  form: HireAgentForm
  knowledgeDragActive: boolean
  knowledgeInputRef: React.RefObject<HTMLInputElement>
  onWebsiteChange: (value: string) => void
  onZoneClick: () => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onDragLeave: (event: DragEvent<HTMLDivElement>) => void
  onDrop: (event: DragEvent<HTMLDivElement>) => void
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void
  onRemove: (id: string) => void
}

function KnowledgeStep({
  form,
  knowledgeDragActive,
  knowledgeInputRef,
  onWebsiteChange,
  onZoneClick,
  onDragOver,
  onDragLeave,
  onDrop,
  onUpload,
  onRemove,
}: KnowledgeStepProps) {
  return (
    <div className="grid gap-4">
      <div>
        <Label htmlFor="agent-website">Website to learn from</Label>
        <Input
          id="agent-website"
          placeholder="https://quickai.com/help-center"
          value={form.website}
          onChange={(event) => onWebsiteChange(event.target.value)}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Upload playbooks, FAQs, or policies</p>
        <div
          role="button"
          tabIndex={0}
          onClick={onZoneClick}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              onZoneClick()
            }
          }}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`rounded-2xl border-2 border-dashed p-6 text-center text-sm transition ${
            knowledgeDragActive ? "border-primary bg-primary/5 text-primary" : "border-border/70 bg-muted/30 text-muted-foreground dark:border-white/20"
          }`}
        >
          <p className="font-medium">Drop files here or click to browse</p>
          <p className="text-xs">PDF, DOCX, TXT, CSV, and more</p>
          {form.knowledgeFiles.length > 0 && <p className="mt-2 text-xs text-foreground">{form.knowledgeFiles.length} file(s) attached</p>}
        </div>
        <input
          ref={knowledgeInputRef}
          type="file"
          className="hidden"
          multiple
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.md,.csv,.xlsx,.xls"
          onChange={onUpload}
        />
        {form.knowledgeFiles.length > 0 && (
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            {form.knowledgeFiles.map((file) => (
              <li key={file.id} className="flex items-center justify-between rounded-xl border border-border/60 px-3 py-2 text-sm dark:border-white/10">
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => onRemove(file.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

type ChannelStepProps = {
  form: HireAgentForm
  onChannelToggle: (channel: keyof HireAgentForm["channels"], value: boolean) => void
  onIntegrationToggle: (integration: keyof HireAgentForm["integrations"], value: boolean) => void
}

function ChannelStep({ form, onChannelToggle, onIntegrationToggle }: ChannelStepProps) {
  type ChannelKey = keyof HireAgentForm["channels"]
  type IntegrationKey = keyof HireAgentForm["integrations"]

  const pillClass = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition ${
      active ? "border-primary/70 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
    }`

  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm font-semibold text-foreground">Agent Type: {form.type}</p>
        <p className="text-xs text-muted-foreground">Auto-set based on the selected role.</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Channels</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {Object.entries(form.channels).map(([channel, checked]) => {
            const key = channel as ChannelKey
            const Icon = channelIconMap[key]
            return (
              <button key={channel} type="button" className={`${pillClass(checked)} flex items-center gap-2`} onClick={() => onChannelToggle(key, !checked)}>
                {Icon && <Icon className="h-4 w-4" />}
                {channelLabelMap[channel] ?? channel}
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Integrations</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {Object.entries(form.integrations).map(([integration, checked]) => {
            const key = integration as IntegrationKey
            return (
              <button key={integration} type="button" className={pillClass(checked)} onClick={() => onIntegrationToggle(key, !checked)}>
                {integrationLabelMap[integration] ?? integration}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
