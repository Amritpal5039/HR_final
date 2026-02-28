'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  ArrowLeft, Search, Download, Eye, ChevronDown,
  MapPin, Briefcase, Star, FileText, User
} from 'lucide-react';

const STATUSES = [
  { value: '', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'interview_scheduled', label: 'Interview' },
  { value: 'offered', label: 'Offered' },
  { value: 'hired', label: 'Hired' },
  { value: 'rejected', label: 'Rejected' },
];

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-slate-100 text-slate-600',
  reviewing: 'bg-amber-100 text-amber-700',
  shortlisted: 'bg-blue-100 text-blue-700',
  interview_scheduled: 'bg-purple-100 text-purple-700',
  offered: 'bg-emerald-100 text-emerald-700',
  hired: 'bg-emerald-600 text-white',
  rejected: 'bg-red-100 text-red-600',
};

export default function AdminApplicantsPage() {
  const router = useRouter();
  const [apps,    setApps   ] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [status,  setStatus ] = useState('');
  const [search,  setSearch ] = useState('');
  const [page,    setPage   ] = useState(1);
  const [total,   setTotal  ] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('ph_admin_token');
    if (!token) { router.push('/admin/login'); return; }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchApplicants();
  }, [status, page]);

  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const params: any = { page, limit: 15 };
      if (status) params.status = status;
      if (search) params.search = search;
      const res = await axios.get('/api/admin/applicants/list', { params });
      setApps(res.data.data.applications || []);
      setTotal(res.data.data.total || 0);
    } catch { toast.error('Failed to load applicants'); }
    finally { setLoading(false); }
  };

  const updateStatus = async (appId: string, newStatus: string, note?: string) => {
    setUpdating(true);
    try {
      await axios.patch(`/api/admin/applicants/${appId}/status`, { status: newStatus, note });
      toast.success('Status updated successfully');
      if (selected?._id === appId) setSelected((s: any) => ({ ...s, status: newStatus }));
      fetchApplicants();
    } catch { toast.error('Failed to update status'); }
    finally { setUpdating(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Simple sidebar */}
      <aside className="w-16 bg-brand-deep flex flex-col items-center py-4 gap-4">
        <Link href="/admin" className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
          <Briefcase className="w-4 h-4 text-white" />
        </Link>
        <Link href="/admin" title="Dashboard" className="p-2 text-white/40 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-syne font-extrabold text-xl text-brand-deep">Applicants</h1>
            <p className="text-xs text-slate-500">{total} total applications</p>
          </div>
          <div className="flex gap-3">
            <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }} className="input-field text-sm py-2 w-40">
              {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && fetchApplicants()}
                className="input-field text-sm py-2 pl-9 w-56" placeholder="Search name, email..." />
            </div>
          </div>
        </div>

        <div className="flex h-[calc(100vh-65px)]">
          {/* List */}
          <div className={`${selected ? 'w-1/2' : 'w-full'} overflow-y-auto border-r border-slate-100`}>
            {loading ? (
              <div className="flex items-center justify-center h-40">
                <div className="animate-spin w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full" />
              </div>
            ) : apps.length === 0 ? (
              <div className="text-center py-20 text-slate-400">No applications found</div>
            ) : apps.map(app => (
              <div key={app._id}
                onClick={() => setSelected(selected?._id === app._id ? null : app)}
                className={`p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${selected?._id === app._id ? 'bg-brand-50 border-l-2 border-l-brand-600' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {app.userId?.profilePhoto
                        ? <img src={app.userId.profilePhoto} className="w-full h-full object-cover" />
                        : <User className="w-4 h-4 text-brand-400" />
                      }
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-brand-deep">{app.applicantSnapshot?.firstName} {app.applicantSnapshot?.lastName}</div>
                      <div className="text-xs text-slate-500 truncate">{app.applicantSnapshot?.email}</div>
                    </div>
                  </div>
                  <span className={`status-badge ${STATUS_STYLES[app.status] || 'bg-slate-100 text-slate-600'} whitespace-nowrap flex-shrink-0`}>
                    {app.status?.replace('_', ' ')}
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-500 flex items-center gap-2">
                  <Briefcase className="w-3 h-3" />
                  <span className="truncate">{app.jobId?.title} · {app.jobId?.companyName}</span>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {total > 15 && (
              <div className="flex items-center justify-center gap-2 p-4">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40">Prev</button>
                <span className="text-sm text-slate-500">Page {page} of {Math.ceil(total / 15)}</span>
                <button onClick={() => setPage(p => p + 1)} disabled={page >= Math.ceil(total / 15)} className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40">Next</button>
              </div>
            )}
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="w-1/2 overflow-y-auto bg-white p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-syne font-bold text-lg text-brand-deep">Applicant Details</h2>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
              </div>

              {/* Profile */}
              <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-4 mb-5">
                <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center text-2xl overflow-hidden flex-shrink-0">
                  {selected.userId?.profilePhoto
                    ? <img src={selected.userId.profilePhoto} className="w-full h-full object-cover" />
                    : '👤'
                  }
                </div>
                <div>
                  <div className="font-syne font-bold text-brand-deep">{selected.applicantSnapshot?.firstName} {selected.applicantSnapshot?.lastName}</div>
                  <div className="text-sm text-slate-500">{selected.applicantSnapshot?.email}</div>
                  <div className="text-sm text-slate-500">{selected.applicantSnapshot?.phone}</div>
                </div>
              </div>

              {/* Job applied for */}
              <div className="bg-brand-50 border border-brand-100 rounded-xl p-3 mb-5">
                <div className="text-xs text-brand-600 font-bold uppercase tracking-wider mb-1">Applied For</div>
                <div className="font-semibold text-brand-deep">{selected.jobId?.title}</div>
                <div className="text-sm text-slate-500">{selected.jobId?.companyName} · {selected.jobId?.city}</div>
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: 'City',        value: selected.applicantSnapshot?.city || '—' },
                  { label: 'Experience',  value: `${selected.applicantSnapshot?.yearsExperience || 0} years` },
                  { label: 'Job Title',   value: selected.applicantSnapshot?.jobTitle || '—' },
                  { label: 'Applied',     value: new Date(selected.appliedAt).toLocaleDateString() },
                ].map(i => (
                  <div key={i.label} className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-0.5">{i.label}</div>
                    <div className="font-semibold text-sm text-brand-deep">{i.value}</div>
                  </div>
                ))}
              </div>

              {/* Skills */}
              {selected.applicantSnapshot?.skills?.length > 0 && (
                <div className="mb-5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Skills</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.applicantSnapshot.skills.map((s: string) => (
                      <span key={s} className="text-xs bg-brand-50 text-brand-700 border border-brand-100 px-2.5 py-1 rounded-lg font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Cover letter */}
              {selected.coverLetter && (
                <div className="mb-5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cover Letter</div>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-4">{selected.coverLetter}</p>
                </div>
              )}

              {/* Resume */}
              {selected.resumeId?.filePath && (
                <a href={selected.resumeId.filePath} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 hover:bg-blue-100 transition-colors">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-blue-700 text-sm">{selected.resumeId.fileName}</div>
                    <div className="text-xs text-blue-500">Click to view / download</div>
                  </div>
                  <Download className="w-4 h-4 text-blue-500 ml-auto" />
                </a>
              )}

              {/* Status Update */}
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Update Status</div>
                <div className="flex flex-wrap gap-1.5">
                  {['reviewing','shortlisted','interview_scheduled','offered','hired','rejected'].map(s => (
                    <button key={s} disabled={updating || selected.status === s}
                      onClick={() => updateStatus(selected._id, s)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all disabled:opacity-40 ${
                        selected.status === s
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'border-slate-200 text-slate-600 hover:border-brand-400 hover:text-brand-600'
                      }`}>
                      {s.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
