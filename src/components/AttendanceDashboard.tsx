
"use client"

import { Users, CheckCircle, Clock, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Stats {
  total: number;
  present: number;
  late: number;
  absent: number;
}

export function AttendanceDashboard({ stats }: { stats: Stats }) {
  const items = [
    { label: "Total", value: stats.total, icon: Users, color: "text-primary" },
    { label: "Present", value: stats.present, icon: CheckCircle, color: "text-present" },
    { label: "Late", value: stats.late, icon: Clock, color: "text-late" },
    { label: "Absent", value: stats.absent, icon: XCircle, color: "text-absent" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {items.map((item) => (
        <Card key={item.label} className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
          <CardContent className="p-4 flex flex-col items-center justify-center space-y-2">
            <item.icon className={`h-6 w-6 ${item.color}`} />
            <div className="text-2xl font-bold font-headline">{item.value}</div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
