import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type StatProps = {
  label: string
  value: string
  description?: string
}

export function StatCard({ label, value, description }: StatProps) {
  return (
    <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm dark:border-white/5">
      <CardHeader>
        <CardDescription className="text-xs uppercase tracking-wider text-muted-foreground">{label}</CardDescription>
        <CardTitle className="text-3xl font-semibold text-foreground">{value}</CardTitle>
      </CardHeader>
      {description ? (
        <CardContent>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      ) : null}
    </Card>
  )
}
