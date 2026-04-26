import { Anchor } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-foreground/10">
            <Anchor className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Portfolio 85F — OPNAV N2N6E1
            </h1>
            <p className="text-sm text-primary-foreground/80 mt-0.5">
              Navy Requirements Officer Dashboard
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
