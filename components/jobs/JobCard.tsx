'use client';
import Link from 'next/link';
import { MapPin, Clock, Briefcase, Monitor, DollarSign, Bookmark } from 'lucide-react';

interface JobCardProps {
  job: {
    _id: string; slug?: string; title: string;
    companyName: string; city: string; jobType: string; workMode: string;
    salaryMin?: number; salaryMax?: number; salaryVisible?: boolean;
    description: string; skills: string[]; isUrgent?: boolean; isFeatured?: boolean;
    createdAt: string;
  };
}

const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: 'Full-time', part_time: 'Part-time',
  contract: 'Contract', freelance: 'Freelance', internship: 'Internship',
};
const WORK_MODE_LABELS: Record<string, string> = {
  onsite: 'On-site', remote: 'Remote', hybrid: 'Hybrid',
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7)  return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function formatSalary(min?: number, max?: number): string {
  if (!min && !max) return 'Competitive';
  const fmt = (n: number) => n >= 1000 ? `${(n/1000).toFixed(0)}K` : `${n}`;
  if (min && max) return `PKR ${fmt(min)}–${fmt(max)}/mo`;
  if (min) return `PKR ${fmt(min)}+/mo`;
  return `Up to PKR ${fmt(max!)}/mo`;
}

export default function JobCard({ job }: JobCardProps) {
  const href = `/jobs/${job.slug || job._id}`;
  return (
    <div className="card hover:shadow-md hover:border-brand-200 transition-all duration-200 group relative overflow-hidden">
      {/* featured/urgent strip */}
      {job.isFeatured && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-500 to-brand-400" />
      )}
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-xl flex-shrink-0">
              🏢
            </div>
            <div>
              <h3 className="font-syne font-bold text-brand-deep text-base leading-tight line-clamp-1 group-hover:text-brand-600 transition-colors">
                {job.title}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">{job.companyName}</p>
            </div>
          </div>
          <button className="p-1.5 rounded-lg hover:bg-brand-50 text-slate-300 hover:text-brand-400 transition-colors flex-shrink-0">
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 line-clamp-2 mb-3 leading-relaxed">{job.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
            <MapPin className="w-3 h-3" />{job.city}
          </span>
          <span className="inline-flex items-center gap-1 text-xs bg-brand-50 text-brand-600 px-2.5 py-1 rounded-lg font-medium">
            <Briefcase className="w-3 h-3" />{JOB_TYPE_LABELS[job.jobType] || job.jobType}
          </span>
          <span className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
            <Monitor className="w-3 h-3" />{WORK_MODE_LABELS[job.workMode] || job.workMode}
          </span>
          {job.isUrgent && (
            <span className="text-xs bg-red-50 text-red-600 px-2.5 py-1 rounded-lg font-bold">🔴 Urgent</span>
          )}
        </div>

        {/* Skills */}
        {job.skills?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {job.skills.slice(0, 3).map(s => (
              <span key={s} className="text-xs bg-slate-50 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-md">{s}</span>
            ))}
            {job.skills.length > 3 && (
              <span className="text-xs text-slate-400 px-1 py-0.5">+{job.skills.length - 3}</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <div className="flex items-center gap-1 text-sm font-bold text-emerald-600">
              <DollarSign className="w-3.5 h-3.5" />
              {job.salaryVisible !== false ? formatSalary(job.salaryMin, job.salaryMax) : 'Competitive'}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
              <Clock className="w-3 h-3" />{timeAgo(job.createdAt)}
            </div>
          </div>
          <Link href={href} className="btn-primary text-xs py-2 px-4">
            View & Apply
          </Link>
        </div>
      </div>
    </div>
  );
}
