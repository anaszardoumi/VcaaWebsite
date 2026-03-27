"use client";

import { FileText, Target, Zap, BarChart, TrendingUp } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  {
    id: 1,
    title: "Entry",
    date: "",
    content: "Founders submit applications through forms, pitch decks, and data rooms. VCAA ingests everything automatically.",
    category: "Process",
    icon: FileText,
    relatedIds: [2],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 2,
    title: "Positioning",
    date: "",
    content: "Applications are categorized by sector, stage, and thesis fit. Only relevant startups move forward.",
    category: "Process",
    icon: Target,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 85,
  },
  {
    id: 3,
    title: "Guided Focus",
    date: "",
    content: "AI agents highlight key insights, risks, and important metrics for faster evaluation.",
    category: "Process",
    icon: Zap,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 75,
  },
  {
    id: 4,
    title: "Clear Outcome",
    date: "",
    content: "Each startup receives a structured score with reasoning and confidence level.",
    category: "Process",
    icon: BarChart,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 60,
  },
  {
    id: 5,
    title: "Structured Growth",
    date: "",
    content: "Track startups over time with continuous monitoring and updates.",
    category: "Process",
    icon: TrendingUp,
    relatedIds: [4],
    status: "pending" as const,
    energy: 50,
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-6">
              The Process
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-6 sm:mb-8 text-balance">
              From complexity to structured clarity
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-lg mb-8">
              VCAA transforms unstructured startup applications into actionable intelligence. Our five-step process combines AI analysis with your fund's strategic vision to accelerate decision-making.
            </p>
            <div className="space-y-5 sm:space-y-6 max-w-lg">
              {timelineData.map((step) => (
                <div key={step.id} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
                    <step.icon size={18} className="text-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Orbital Timeline */}
          <div className="h-[440px] sm:h-[520px] lg:h-[600px] flex items-center justify-center">
            <RadialOrbitalTimeline timelineData={timelineData} />
          </div>
        </div>
      </div>
    </section>
  );
}
