import { Github, Play, Search, SkipBack, SkipForward, Sparkles, Star } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = ["Products", "Docs", "Pricing", "About us", "Blog"]
const chipStack = [
  { label: "MUI", color: "bg-sky-500/20 text-sky-200" },
  { label: "React", color: "bg-emerald-500/20 text-emerald-200" },
  { label: "CSS", color: "bg-teal-500/20 text-teal-200" },
  { label: "TypeScript", color: "bg-rose-500/20 text-rose-200" },
  { label: "JavaScript", color: "bg-amber-500/20 text-amber-200" },
]

const temperatureStops = [
  { label: "0C", value: 0 },
  { label: "20C", value: 20 },
  { label: "50C", value: 50 },
  { label: "80C", value: 80 },
  { label: "100C", value: 100 },
]

const calendar = ["S", "M", "T", "W", "T", "F", "S"]

const calendarRows = [
  ["", "", "", "", "", "", "1"],
  ["2", "3", "4", "5", "6", "7", "8"],
  ["9", "10", "11", "12", "13", "14", "15"],
  ["16", "17", "18", "19", "20", "21", "22"],
  ["23", "24", "25", "26", "27", "28", "29"],
  ["30", "31", "", "", "", "", ""],
]

export function DesignShowcase() {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-10 lg:px-10">
        <header className="flex flex-wrap items-center gap-4 rounded-full border border-border/60 bg-card/70 px-6 py-3 backdrop-blur dark:border-white/10 dark:bg-card/60">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white">
              M
            </div>
            <span className="text-foreground dark:text-white">MyUI</span>
          </div>
          <nav className="flex flex-1 flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <a key={item} className="font-medium text-muted-foreground transition hover:text-foreground" href="#">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1.5 text-sm text-muted-foreground sm:flex dark:border-white/10">
              <Search className="h-4 w-4" />
              <span>Search...</span>
            </div>
            <Button size="icon" variant="ghost" className="border border-border/70 dark:border-white/10">
              <Github className="h-5 w-5" />
            </Button>
            <ThemeToggle />
          </div>
        </header>

        <section className="grid flex-1 grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <div className="space-y-6">
              <Badge className="inline-flex items-center gap-2 border-0 bg-primary/10 text-[0.65rem] uppercase tracking-[0.3em] text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Joyful shipping
              </Badge>
              <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl dark:text-white">
                Move faster with intuitive React UI tools
              </h1>
              <p className="text-lg text-muted-foreground">
                Ship product UIs in hours, not weeks. Mix Tailwind, Radix primitives and our design tokens to build delightful experiences across dark and light modes.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="shadow-[0_25px_70px_rgba(59,130,246,0.45)]">
                Discover the Core libraries
              </Button>
              <Button size="lg" variant="ghost" className="text-foreground dark:text-white">
                Talk to sales
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-6 rounded-3xl border border-border/60 bg-white/70 p-6 text-sm text-muted-foreground dark:border-white/5 dark:bg-white/5">
              <div className="flex -space-x-3">
                {["LS", "AP", "BR", "DW"].map((initials) => (
                  <Avatar key={initials} className="border-2 border-card bg-muted">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${initials}`} alt="" />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground dark:text-white">25k+ teams</p>
                <p>scale their React design systems with MyUI</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-foreground dark:border-white/10 dark:text-white">
                <Star className="h-4 w-4 text-amber-300" />
                <span>4.9 out of 5 on developer love</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <PrimaryTaskCard />
            <div className="grid gap-6 sm:grid-cols-2">
              <InstallCard />
              <TechPills />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <CalendarCard />
              <TemperatureCard />
            </div>
            <PlayerCard />
          </div>
        </section>
      </div>
    </div>
  )
}

function PrimaryTaskCard() {
  return (
    <Card className="border-0 bg-gradient-to-br from-sky-600 via-blue-600 to-blue-700 text-white">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-sky-100">March 25th</p>
          <CardTitle className="text-white">Customize every button and chip instance primary color</CardTitle>
          <CardDescription className="text-sky-100">Assigned to Lucas Smith</CardDescription>
        </div>
        <Button size="sm" variant="ghost" className="text-white/80 hover:bg-white/20">
          60%
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" />
            <AvatarFallback>LS</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-white">Lucas Smith</p>
            <p className="text-xs text-white/70">Design systems lead</p>
          </div>
        </div>
        <Progress value={60} className="bg-white/20" />
        <Tabs defaultValue="joy">
          <TabsList className="bg-white/20 text-white">
            <TabsTrigger value="joy">Joy UI</TabsTrigger>
            <TabsTrigger value="material">Material UI</TabsTrigger>
            <TabsTrigger value="base">Base UI</TabsTrigger>
          </TabsList>
          <TabsContent value="joy" className="text-sm text-white/80">
            Install once. Theme forever. Modify any primitive token, and propagate it through forty plus React components.
          </TabsContent>
          <TabsContent value="material" className="text-sm text-white/80">
            Template ready data views with consistent hover, focus and press states out of the box.
          </TabsContent>
          <TabsContent value="base" className="text-sm text-white/80">
            Bring your own tokens and let Base UI wire up the interactive primitives for you.
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function InstallCard() {
  return (
    <Card className="bg-card/80">
      <CardHeader>
        <CardTitle className="text-foreground dark:text-white">Install library</CardTitle>
        <CardDescription>Production ready React primitives to launch features faster.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="rounded-2xl border border-border/60 bg-secondary/60 px-4 py-3 font-mono text-xs text-secondary-foreground dark:border-white/10 dark:bg-black/40 dark:text-slate-200">
          npm install @myui/react
        </div>
        <p className="text-muted-foreground">Copy the CLI command, run in your repo, and sync Figma tokens.</p>
      </CardContent>
    </Card>
  )
}

function TechPills() {
  return (
    <Card className="bg-card/80">
      <CardHeader>
        <CardTitle className="text-foreground dark:text-white">Stacks unlocked</CardTitle>
        <CardDescription>Swap color systems across every component.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {chipStack.map((chip) => (
          <span key={chip.label} className={`rounded-full px-3 py-1 text-xs font-semibold ${chip.color}`}>
            {chip.label}
          </span>
        ))}
      </CardContent>
    </Card>
  )
}

function CalendarCard() {
  return (
    <Card className="bg-card/80">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-foreground dark:text-white">
          January 2024
          <span className="text-sm font-normal text-muted-foreground">Sprint planning</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-3 text-center text-xs text-muted-foreground">
          {calendar.map((day) => (
            <span key={day} className="font-semibold uppercase tracking-wide">
              {day}
            </span>
          ))}
          {calendarRows.flat().map((day, index) => (
            <div
              key={`${day}-${index}`}
              className={`flex h-10 items-center justify-center rounded-full text-sm ${
                day === "9"
                  ? "bg-primary text-primary-foreground shadow-[0_15px_35px_rgba(59,130,246,0.45)]"
                  : day
                  ? "text-foreground/70 dark:text-white/80"
                  : "opacity-50"
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function TemperatureCard() {
  return (
    <Card className="bg-card/80">
      <CardHeader>
        <CardTitle className="text-foreground dark:text-white">Theme heatmap</CardTitle>
        <CardDescription>Adjust accent warmth for slider and toggle components.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue="joy">
          <TabsList className="w-full justify-between rounded-2xl bg-muted/30">
            <TabsTrigger className="flex-1" value="joy">
              Joy UI
            </TabsTrigger>
            <TabsTrigger className="flex-1" value="material">
              Material UI
            </TabsTrigger>
            <TabsTrigger className="flex-1" value="base">
              Base UI
            </TabsTrigger>
          </TabsList>
          <TabsContent value="joy" className="space-y-4">
            <Slider defaultValue={[50]} max={100} step={5} className="pt-4" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              {temperatureStops.map((stop) => (
                <span key={stop.value} className={stop.value === 50 ? "text-foreground dark:text-white" : ""}>
                  {stop.label}
                </span>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="material">Temperatures stay synced with Material tokens.</TabsContent>
          <TabsContent value="base">Apply Base UI slider tokens without rewriting CSS.</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function PlayerCard() {
  return (
    <Card className="bg-card/80">
      <CardHeader className="flex flex-row items-center gap-4">
        <img
          alt="Reptile"
          className="h-16 w-16 rounded-2xl object-cover"
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=200&q=80"
        />
        <div>
          <CardTitle className="text-foreground dark:text-white">Contemplative Reptile</CardTitle>
          <CardDescription>Sounds of nature - MyUI FM</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Progress value={35} />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>01:25</span>
          <span>03:54</span>
        </div>
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon">
            <SkipBack className="h-5 w-5" />
          </Button>
          <Button size="lg" className="rounded-full px-8 text-base">
            <Play className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <SkipForward className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
