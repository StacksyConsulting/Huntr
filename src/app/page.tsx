import {
  Send,
  Phone,
  Users,
  Trophy,
  XCircle,
  TrendingUp,
} from "lucide-react";
import StatsCard from "@/components/StatsCard";
import DonutChart from "@/components/DonutChart";
import JobList from "@/components/JobList";
import { dashboardStats, jobs } from "@/data/mockData";

export default function Dashboard() {
  const donutSegments = [
    { label: "Applied", value: 14, color: "#3b82f6" },
    { label: "Screening", value: 18, color: "#06b6d4" },
    { label: "Interviewing", value: 12, color: "#f59e0b" },
    { label: "Offers", value: 3, color: "#10b981" },
    { label: "Rejected", value: 14, color: "#ef4444" },
  ];

  const totalActive = donutSegments.reduce((s, seg) => s + seg.value, 0) - 14;
  const successPercentage = Math.round(
    ((donutSegments[3].value) /
      (donutSegments[3].value + donutSegments[4].value)) *
      100
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Good morning! 👋
        </h1>
        <p className="mt-1 text-slate-500">
          Here&apos;s an overview of your job search progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatsCard
          label="Total Applied"
          value={dashboardStats.totalApplied}
          icon={<Send className="h-5 w-5" />}
          color="#3b82f6"
        />
        <StatsCard
          label="Screening Calls"
          value={dashboardStats.screeningCalls}
          icon={<Phone className="h-5 w-5" />}
          color="#06b6d4"
        />
        <StatsCard
          label="Interviews"
          value={dashboardStats.interviews}
          icon={<Users className="h-5 w-5" />}
          color="#f59e0b"
        />
        <StatsCard
          label="Panel Interviews"
          value={dashboardStats.panelInterviews}
          icon={<Users className="h-5 w-5" />}
          color="#8b5cf6"
        />
        <StatsCard
          label="Offers"
          value={dashboardStats.offers}
          icon={<Trophy className="h-5 w-5" />}
          color="#10b981"
        />
        <StatsCard
          label="Rejected"
          value={dashboardStats.rejected}
          icon={<XCircle className="h-5 w-5" />}
          color="#ef4444"
        />
      </div>

      {/* Donut Chart Section */}
      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Application Pipeline
            </h2>
            <p className="text-sm text-slate-500">
              Distribution across interview stages
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">
              {successPercentage}% offer rate
            </span>
          </div>
        </div>
        <DonutChart
          segments={donutSegments}
          centerValue={`${totalActive}`}
          centerLabel="Active"
        />
      </div>

      {/* Job List */}
      <JobList jobs={jobs} />
    </div>
  );
}
