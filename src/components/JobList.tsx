"use client";

import Link from "next/link";
import { Job } from "@/types";
import {
  ArrowRight,
  Briefcase,
  MapPin,
  Calendar,
  CircleDot,
} from "lucide-react";

const statusConfig: Record<
  string,
  { label: string; className: string }
> = {
  applied: {
    label: "Applied",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  screening: {
    label: "Screening",
    className: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  interviewing: {
    label: "Interviewing",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  offer: {
    label: "Offer",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  accepted: {
    label: "Accepted",
    className: "bg-green-50 text-green-700 border-green-200",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-50 text-red-700 border-red-200",
  },
};

function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.applied;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      <CircleDot className="h-3 w-3" />
      {config.label}
    </span>
  );
}

function getCurrentStage(job: Job): string {
  const current = job.stages.find((s) => s.status === "current");
  if (current) return current.title;
  const lastCompleted = [...job.stages]
    .reverse()
    .find((s) => s.status === "completed");
  return lastCompleted ? lastCompleted.title : "Applied";
}

export default function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Active Applications
        </h2>
        <p className="text-sm text-slate-500">
          Click on any application to view the full interview pipeline
        </p>
      </div>
      <div className="divide-y divide-slate-100">
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50"
          >
            <div className="flex items-center gap-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: job.companyColor }}
              >
                {job.company.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-slate-900">
                    {job.position}
                  </h3>
                  <StatusBadge status={job.status} />
                </div>
                <div className="mt-1 flex items-center gap-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Applied {job.appliedDate}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-700">
                  {getCurrentStage(job)}
                </p>
                {job.salary && (
                  <p className="text-xs text-slate-400">{job.salary}</p>
                )}
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
