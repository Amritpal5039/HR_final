'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, Briefcase, Users, Building2, MessageSquare,
  LogOut, ChevronRight, TrendingUp, Clock, User, Plus,
  FileText, Eye, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  pending:             'bg-slate-100 text-slate-600',
  reviewing:           'bg-amber-100 text-amber-700',
  shortlisted:         'bg-blue-100 text-blue-700',
  interview_scheduled: 'bg-purple-100 text-purple-700',
  offered:             'bg-emerald-100 text-emerald-700',
  hired:               'bg-emerald-600 text-white',
  rejected:            'bg-red-100 text-red-600',
};
const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending', reviewing: 'Reviewing', shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview', offered: 'Offered', hired: 'Hired', rejected: 'Rejected',
};

interface Stats {
  totalUsers: number; totalJobs: number; activeJobs: number;
  totalApplications: number; pendingApplications: number; newEnquiries: number;
}

export default function AdminDashboard() {
  const router  = useRouter();
  const [admin,  setAdmin ] = useState<any>(null);
  const [stats,  setStats ] = useState<Stats | null>(null);
  const [recentApps,  setRecentApps ] = useState<any[]>([]);
  const [recentJobs,  setRecentJobs ] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('ph_admin');
    const token  = localStorage.getItem('ph_admin_token');
    if (!stored || !token) { router.push('/admin/login'); return; }
    const a = JSON.parse(stored);
    setAdmin(a);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('/api/admin/stats');
      const d = res.data.data;
      setStats(d.stats);
      setRecentApps(d.recentApplications || []);
      setRecentJobs(d.recentJobs || []);
    } catch { toast.error('Failed to load dashboard data'); }
    finally { setLoading(false); }
  };

  const handleLogout = () => {
    localStorage.removeItem('ph_admin');
    localStorage.removeItem('ph_admin_token');
    router.push('/admin/login');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-deep text-white flex flex-col flex-shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <div className="font-syne font-extrabold text-sm">The Placement</div>
              <div className="text-brand-400 text-xs font-bold">Hub Admin</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <Link href="/admin" className="sidebar-link active"><LayoutDashboard className="w-4 h-4" /> Dashboard</Link>
          <Link href="/admin/jobs" className="sidebar-link"><Briefcase className="w-4 h-4" /> Job Posts</Link>
          <Link href="/admin/applicants" className="sidebar-link"><Users className="w-4 h-4" /> Applicants</Link>
          <Link href="/admin/companies" className="sidebar-link"><Building2 className="w-4 h-4" /> Companies</Link>
          <Link href="/admin/staff" className="sidebar-link"><User className="w-4 h-4" /> Staff Users</Link>
          <Link href="/admin/enquiries" className="sidebar-link"><MessageSquare className="w-4 h-4" /> Enquiries
            {(stats?.newEnquiries ?? 0) > 0 && <span className="ml-auto bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{stats?.newEnquiries}</span>}
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center text-sm">{admin?.firstName?.[0]}{admin?.lastName?.[0]}</div>
            <div className="min-w-0">
              <div className="font-semibold text-sm truncate">{admin?.firstName} {admin?.lastName}</div>
              <div className="text-brand-400 text-xs capitalize">{admin?.roleName?.replace('_', ' ')}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors py-2 px-2 rounded-lg hover:bg-white/5">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="font-syne font-extrabold text-xl text-brand-deep">Dashboard</h1>
            <p className="text-xs text-slate-500 mt-0.5">Welcome back, {admin?.firstName}</p>
          </div>
          <Link href="/admin/jobs/new" className="btn-primary text-sm gap-2">
            <Plus className="w-4 h-4" /> Post New Job
          </Link>
        </div>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            {[
              { label: 'Total Users',       value: stats?.totalUsers,          icon: Users,       color: 'text-blue-600',   bg: 'bg-blue-50'   },
              { label: 'Total Jobs',         value: stats?.totalJobs,           icon: Briefcase,   color: 'text-slate-600',  bg: 'bg-slate-50'  },
              { label: 'Active Jobs',        value: stats?.activeJobs,          icon: TrendingUp,  color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Applications',       value: stats?.totalApplications,   icon: FileText,    color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Pending Review',     value: stats?.pendingApplications, icon: Clock,       color: 'text-amber-600',  bg: 'bg-amber-50'  },
              { label: 'New Enquiries',      value: stats?.newEnquiries,        icon: MessageSquare,color: 'text-red-600',  bg: 'bg-red-50'    },
            ].map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="card p-4">
                  <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-2`}>
                    <Icon className={`w-4 h-4 ${s.color}`} />
                  </div>
                  <div className={`font-syne font-extrabold text-2xl ${s.color}`}>{s.value ?? '—'}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Applications */}
            <div className="card">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h2 className="font-syne font-bold text-brand-deep">Recent Applications</h2>
                <Link href="/admin/applicants" className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">View all <ChevronRight className="w-3 h-3" /></Link>
              </div>
              <div className="divide-y divide-slate-50">
                {recentApps.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm">No applications yet</div>
                ) : recentApps.map((app: any) => (
                  <div key={app._id} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-brand-deep truncate">
                        {app.applicantSnapshot?.firstName} {app.applicantSnapshot?.lastName}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{app.jobId?.title} · {app.jobId?.companyName}</div>
                    </div>
                    <span className={`status-badge ${STATUS_STYLES[app.status] || 'bg-slate-100 text-slate-600'} whitespace-nowrap`}>
                      {STATUS_LABELS[app.status] || app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Jobs */}
            <div className="card">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h2 className="font-syne font-bold text-brand-deep">Recent Job Posts</h2>
                <Link href="/admin/jobs" className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">View all <ChevronRight className="w-3 h-3" /></Link>
              </div>
              <div className="divide-y divide-slate-50">
                {recentJobs.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm">No jobs posted yet</div>
                ) : recentJobs.map((job: any) => (
                  <div key={job._id} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-brand-deep truncate">{job.title}</div>
                      <div className="text-xs text-slate-500">{job.companyName} · {job.city}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-slate-400">{job.totalApplicants || 0} apps</span>
                      <span className={`status-badge ${job.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                        {job.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
