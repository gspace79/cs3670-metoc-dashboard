"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"

export type Status = "on-track" | "at-risk" | "delayed"

interface CapabilityCardProps {
  name: string
  status: Status
  pmContact: string
  capabilityNumber: string
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  "on-track": {
    label: "On Track",
    className: "bg-[oklch(0.6_0.15_145)] text-white hover:bg-[oklch(0.55_0.15_145)]",
  },
  "at-risk": {
    label: "At Risk",
    className: "bg-[oklch(0.75_0.15_85)] text-[oklch(0.3_0.1_85)] hover:bg-[oklch(0.7_0.15_85)]",
  },
  delayed: {
    label: "Delayed",
    className: "bg-[oklch(0.55_0.2_25)] text-white hover:bg-[oklch(0.5_0.2_25)]",
  },
}

export function CapabilityCard({ name, status, pmContact, capabilityNumber }: CapabilityCardProps) {
  const statusInfo = statusConfig[status]

  return (
    <Card className="border-l-4 border-l-primary hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {capabilityNumber}
            </p>
            <CardTitle className="text-lg font-semibold leading-tight text-balance">
              {name}
            </CardTitle>
          </div>
          <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium">PM:</span>
          <span>{pmContact}</span>
        </div>
      </CardContent>
    </Card>
  )
}
