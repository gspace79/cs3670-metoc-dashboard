import { DashboardHeader } from "@/components/dashboard-header"
import { CapabilityCard, type Status } from "@/components/capability-card"

interface CapabilityLine {
  id: string
  capabilityNumber: string
  name: string
  status: Status
  pmContact: string
}

const capabilityLines: CapabilityLine[] = [
  {
    id: "1",
    capabilityNumber: "CL-001",
    name: "Operational Command Support",
    status: "on-track",
    pmContact: "CDR J. Mitchell",
  },
  {
    id: "2",
    capabilityNumber: "CL-002",
    name: "Environmental Intelligence",
    status: "at-risk",
    pmContact: "LCDR S. Rodriguez",
  },
  {
    id: "3",
    capabilityNumber: "CL-003",
    name: "Infrastructure and Data Services",
    status: "on-track",
    pmContact: "CDR A. Thompson",
  },
  {
    id: "4",
    capabilityNumber: "CL-004",
    name: "Modeling and Prediction",
    status: "delayed",
    pmContact: "LCDR M. Chen",
  },
  {
    id: "5",
    capabilityNumber: "CL-005",
    name: "Training and Education",
    status: "on-track",
    pmContact: "CDR K. Williams",
  },
  {
    id: "6",
    capabilityNumber: "CL-006",
    name: "Interagency Support",
    status: "at-risk",
    pmContact: "LCDR D. Patel",
  },
]

export default function Dashboard() {
  const statusCounts = {
    onTrack: capabilityLines.filter((c) => c.status === "on-track").length,
    atRisk: capabilityLines.filter((c) => c.status === "at-risk").length,
    delayed: capabilityLines.filter((c) => c.status === "delayed").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Status Summary */}
        <div className="mb-8 flex flex-wrap items-center gap-6 rounded-lg border bg-card p-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Portfolio Status
          </h2>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[oklch(0.6_0.15_145)]" aria-hidden="true" />
              <span className="text-sm font-medium">{statusCounts.onTrack} On Track</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[oklch(0.75_0.15_85)]" aria-hidden="true" />
              <span className="text-sm font-medium">{statusCounts.atRisk} At Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[oklch(0.55_0.2_25)]" aria-hidden="true" />
              <span className="text-sm font-medium">{statusCounts.delayed} Delayed</span>
            </div>
          </div>
        </div>

        {/* Capability Cards Grid */}
        <section aria-labelledby="capability-lines-heading">
          <h2
            id="capability-lines-heading"
            className="text-lg font-semibold text-foreground mb-4"
          >
            Capability Lines
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilityLines.map((capability) => (
              <CapabilityCard
                key={capability.id}
                capabilityNumber={capability.capabilityNumber}
                name={capability.name}
                status={capability.status}
                pmContact={capability.pmContact}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-xs text-muted-foreground text-center">
            OPNAV N2N6E1 — Oceanography, Navigation, Meteorology &amp; Precise Time Requirements
          </p>
        </div>
      </footer>
    </div>
  )
}
