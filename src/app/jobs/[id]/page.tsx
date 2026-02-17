import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  CircleDot,
} from "lucide-react";
import { getJob, jobs } from "@/data/mockData";
import PipelineFlow from "@/components/PipelineFlow";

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

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJob(id);

  if (!job) {
    notFound();
  }

  const config = statusConfig[job.status] || statusConfig.applied;
  const completedStages = job.stages.filter(
    (s) => s.status === "completed"
  ).length;
  const totalStages = job.stages.length;
  const progressPercent = Math.round((completedStages / totalStages) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Job Header */}
      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-xl text-lg font-bold text-white"
              style={{ backgroundColor: job.companyColor }}
            >
              {job.company.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {job.position}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  {job.company}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Applied {job.appliedDate}
                </span>
                {job.salary && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {job.salary}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${config.className}`}
            >
              <CircleDot className="h-3.5 w-3.5" />
              {config.label}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-500">Interview Progress</span>
            <span className="font-medium text-slate-700">
              {completedStages} of {totalStages} stages completed
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Pipeline Flow */}
      <div className="mb-8">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Interview Pipeline
          </h2>
          <p className="text-sm text-slate-500">
            Click on any stage to view details
          </p>
        </div>
        <PipelineFlow stages={job.stages} />
      </div>
    </div>
  );
}
