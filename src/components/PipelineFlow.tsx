"use client";

import { useState } from "react";
import { Stage } from "@/types";
import {
  Send,
  Phone,
  Code,
  Users,
  Trophy,
  XCircle,
  ChevronRight,
  Linkedin,
  Clock,
  MapPin,
  Target,
  StickyNote,
  User,
} from "lucide-react";

const stageIcons: Record<string, typeof Send> = {
  application: Send,
  screening: Phone,
  phone_interview: Phone,
  technical: Code,
  panel_interview: Users,
  final_interview: Users,
  offer: Trophy,
  rejected: XCircle,
};

const stageColors: Record<
  string,
  { bg: string; border: string; icon: string; ring: string }
> = {
  completed: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: "text-emerald-600",
    ring: "ring-emerald-500",
  },
  current: {
    bg: "bg-blue-50",
    border: "border-blue-300",
    icon: "text-blue-600",
    ring: "ring-blue-500",
  },
  upcoming: {
    bg: "bg-slate-50",
    border: "border-slate-200",
    icon: "text-slate-400",
    ring: "ring-slate-300",
  },
  skipped: {
    bg: "bg-slate-50",
    border: "border-dashed border-slate-200",
    icon: "text-slate-300",
    ring: "ring-slate-200",
  },
};

function ConnectorLine({ status }: { status: "completed" | "upcoming" }) {
  return (
    <div className="flex items-center">
      <div
        className={`hidden h-0.5 w-8 sm:block lg:w-12 ${
          status === "completed" ? "bg-emerald-300" : "bg-slate-200"
        }`}
      />
      <ChevronRight
        className={`hidden h-4 w-4 sm:block ${
          status === "completed" ? "text-emerald-400" : "text-slate-300"
        }`}
      />
    </div>
  );
}

export default function PipelineFlow({ stages }: { stages: Stage[] }) {
  const [selectedStage, setSelectedStage] = useState<string | null>(() => {
    const current = stages.find((s) => s.status === "current");
    return current?.id || null;
  });

  const selected = stages.find((s) => s.id === selectedStage);

  return (
    <div>
      {/* Pipeline Steps */}
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-0">
        {stages.map((stage, index) => {
          const Icon = stageIcons[stage.type] || Send;
          const colors = stageColors[stage.status];
          const isSelected = selectedStage === stage.id;

          return (
            <div key={stage.id} className="flex items-center">
              {index > 0 && (
                <ConnectorLine
                  status={
                    stage.status === "completed" || stage.status === "current"
                      ? "completed"
                      : "upcoming"
                  }
                />
              )}
              <button
                onClick={() =>
                  setSelectedStage(isSelected ? null : stage.id)
                }
                className={`relative flex flex-col items-center gap-2 rounded-xl border-2 px-4 py-3 transition-all sm:px-5 sm:py-4 ${
                  colors.bg
                } ${colors.border} ${
                  isSelected
                    ? `ring-2 ${colors.ring} shadow-md`
                    : "hover:shadow-sm"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    stage.status === "completed"
                      ? "bg-emerald-100"
                      : stage.status === "current"
                      ? "bg-blue-100"
                      : "bg-slate-100"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${colors.icon}`} />
                </div>
                <div className="text-center">
                  <p
                    className={`text-xs font-semibold sm:text-sm ${
                      stage.status === "upcoming"
                        ? "text-slate-400"
                        : "text-slate-800"
                    }`}
                  >
                    {stage.title}
                  </p>
                  {stage.date && (
                    <p className="mt-0.5 text-xs text-slate-400">
                      {stage.date}
                    </p>
                  )}
                </div>
                {stage.status === "current" && (
                  <span className="absolute -top-2 right--2 flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-blue-500" />
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Stage Detail Panel */}
      {selected && selected.details && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                selected.status === "completed"
                  ? "bg-emerald-100"
                  : selected.status === "current"
                  ? "bg-blue-100"
                  : "bg-slate-100"
              }`}
            >
              {(() => {
                const Icon = stageIcons[selected.type] || Send;
                return (
                  <Icon
                    className={`h-4 w-4 ${
                      stageColors[selected.status].icon
                    }`}
                  />
                );
              })()}
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                {selected.title}
              </h3>
              {selected.date && (
                <p className="text-sm text-slate-500">{selected.date}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {selected.details.interviewerName && (
              <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-3">
                <User className="mt-0.5 h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Interviewer
                  </p>
                  <p className="text-sm font-medium text-slate-900">
                    {selected.details.interviewerName}
                  </p>
                  {selected.details.interviewerTitle && (
                    <p className="text-xs text-slate-500">
                      {selected.details.interviewerTitle}
                    </p>
                  )}
                  {selected.details.interviewerLinkedIn && (
                    <a
                      href={selected.details.interviewerLinkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800"
                    >
                      <Linkedin className="h-3 w-3" />
                      LinkedIn Profile
                    </a>
                  )}
                </div>
              </div>
            )}

            {selected.details.purpose && (
              <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-3">
                <Target className="mt-0.5 h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Purpose
                  </p>
                  <p className="text-sm text-slate-700">
                    {selected.details.purpose}
                  </p>
                </div>
              </div>
            )}

            {selected.details.duration && (
              <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-3">
                <Clock className="mt-0.5 h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Duration
                  </p>
                  <p className="text-sm text-slate-700">
                    {selected.details.duration}
                  </p>
                </div>
              </div>
            )}

            {selected.details.location && (
              <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-3">
                <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Location
                  </p>
                  <p className="text-sm text-slate-700">
                    {selected.details.location}
                  </p>
                </div>
              </div>
            )}

            {selected.details.desiredNextStep && (
              <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-3">
                <ChevronRight className="mt-0.5 h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-xs font-medium text-blue-600">
                    Desired Next Step
                  </p>
                  <p className="text-sm font-medium text-blue-800">
                    {selected.details.desiredNextStep}
                  </p>
                </div>
              </div>
            )}

            {selected.details.notes && (
              <div className="flex items-start gap-3 rounded-lg bg-amber-50 p-3 sm:col-span-2">
                <StickyNote className="mt-0.5 h-4 w-4 text-amber-500" />
                <div>
                  <p className="text-xs font-medium text-amber-600">Notes</p>
                  <p className="text-sm text-amber-900">
                    {selected.details.notes}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
