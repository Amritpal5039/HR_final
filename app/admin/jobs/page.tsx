'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Eye, ArrowLeft, Briefcase, Users, ToggleLeft, ToggleRight } from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  draft:  'bg-slate-100 text-slate-600',
  paused: 'bg-amber-50 text-amber-700',
  closed: 'bg-red-50 text-red-600',
  expired:'bg-slate-100 text-slate-400',
};

export default function AdminJobsPage() {
  const router  = useRouter();
  const [jobs,    setJobs  ] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page,    setPage  ] = useState(1);
  const [total,   setTotal ] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('ph_admin_token');
    if (!token) { router.push('/admin/login'); return; }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchJobs();
  }, [page]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/jobs', { params: { page, limit: 20 } });
      setJobs(res.data.data.jobs || []);
      setTotal(res.data.data.total || 0);
    } catch { toast.error('Failed to load jobs'); }
    finally { setLoading(false); }
  };

  const toggleStatus = async (jobId: string, current: string) => {
    const newStatus = current === 'active' ? 'paused' : 'active';
    try {
      await axios.patch(`/api/admin/jobs/${jobId}`, { status: newStatus });
      toast.success(`Job ${newStatus === 'active' ? 'activated' : 'paused'}`);
      fetchJobs();
    } catch { toast.error('Failed to update job status'); }
  };

  const deleteJob = async (jobId: string) => {
    if (!confirm('Delete this job post? This cannot be undone.')) return;
    try {
      await axios.delete(`/api/admin/jobs/${jobId}`);
      toast.success('Job deleted');
      fetchJobs();
    } catch { toast.error('Failed to delete job'); }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="text-slate-400 hover:text-brand-600"><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="font-syne font-extrabold text-xl text-brand-deep">Job Posts</h1>
            <p className="text-xs text-slate-500">{total} total</p>
          </div>
        </div>
        <Link href="/admin/jobs/new" className="btn-primary text-sm gap-2">
          <Plus className="w-4 h-4" /> Post New Job
        </Link>
      </div>

      <div className="p-6">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-5 py-3">Job Title</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-3">Company</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-3">City</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-3">Apps</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-3">Status</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-3">Posted</th>
                  <th className="text-right text-xs font-bold text-slate-400 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {jobs.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-12 text-slate-400">No jobs found. <Link href="/admin/jobs/new" className="text-brand-600 font-semibold">Post your first job →</Link></td></tr>
                ) : jobs.map(job => (
                  <tr key={job._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-sm text-brand-deep">{job.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{job.jobType?.replace('_', '-')} · {job.workMode}</div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-600">{job.companyName}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-500">{job.city}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-sm font-semibold text-brand-600">
                        <Users className="w-3.5 h-3.5" />{job.totalApplicants || 0}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`status-badge ${STATUS_STYLES[job.status] || 'bg-slate-100 text-slate-500'}`}>{job.status}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-400">{new Date(job.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/jobs/${job.slug || job._id}`} target="_blank"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-brand-600 transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button onClick={() => toggleStatus(job._id, job.status)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-amber-600 transition-colors" title="Toggle status">
                          {job.status === 'active' ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                        </button>
                        <button onClick={() => deleteJob(job._id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {total > 20 && (
          <div className="flex items-center justify-center gap-3 mt-6">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary text-sm disabled:opacity-40">← Prev</button>
            <span className="text-sm text-slate-500">Page {page} / {Math.ceil(total / 20)}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={page >= Math.ceil(total / 20)} className="btn-secondary text-sm disabled:opacity-40">Next →</button>
          </div>
        )}
      </div>
    </div>
  );
}
