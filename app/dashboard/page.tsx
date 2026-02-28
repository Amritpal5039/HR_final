'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { User, FileText, Bookmark, Settings, Briefcase, LogOut, ChevronRight, Loader2, MapPin, Clock } from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  pending:              'bg-slate-100 text-slate-600',
  reviewing:            'bg-amber-100 text-amber-700',
  shortlisted:          'bg-blue-100 text-blue-700',
  interview_scheduled:  'bg-purple-100 text-purple-700',
  offered:              'bg-emerald-100 text-emerald-700',
  hired:                'bg-emerald-600 text-white',
  rejected:             'bg-red-100 text-red-600',
  withdrawn:            'bg-slate-100 text-slate-400',
};
const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending', reviewing: 'Under Review', shortlisted: 'Shortlisted 🎉',
  interview_scheduled: 'Interview Scheduled', offered: 'Offer Received 🎉',
  hired: 'Hired! 🎊', rejected: 'Not Selected', withdrawn: 'Withdrawn',
};

export default function DashboardPage() {
  const router    = useRouter();
  const [user,    setUser   ] = useState<any>(null);
  const [apps,    setApps   ] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('ph_user');
    const token  = localStorage.getItem('ph_token');
    if (!stored || !token) { router.push('/auth/login'); return; }
    const u = JSON.parse(stored);
    setUser(u);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await axios.get('/api/applications');
      setApps(res.data.data.applications || []);
    } catch { toast.error('Failed to load applications'); }
    finally { setLoading(false); }
  };

  if (!user) return null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-16">
        <div className="page-container py-8">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="card p-5 mb-4">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-3 overflow-hidden border-2 border-brand-100">
                    {user.profilePhoto
                      ? <img src={user.profilePhoto} alt="" className="w-full h-full object-cover" />
                      : <User className="w-8 h-8 text-brand-400" />
                    }
                  </div>
                  <h2 className="font-syne font-bold text-brand-deep text-base">{user.firstName} {user.lastName}</h2>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>
                <nav className="space-y-1">
                  <Link href="/dashboard"          className="sidebar-link active"><Briefcase className="w-4 h-4" /> My Applications</Link>
                  <Link href="/dashboard/profile"  className="sidebar-link"><User className="w-4 h-4" /> Edit Profile</Link>
                  <Link href="/dashboard/saved-jobs" className="sidebar-link"><Bookmark className="w-4 h-4" /> Saved Jobs</Link>
                </nav>
              </div>
              <div className="card p-5">
                <h3 className="font-bold text-sm text-brand-deep mb-3">Quick Actions</h3>
                <Link href="/jobs" className="flex items-center justify-between text-sm text-slate-600 hover:text-brand-600 py-2 font-medium">
                  Browse Jobs <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/career-tips" className="flex items-center justify-between text-sm text-slate-600 hover:text-brand-600 py-2 font-medium">
                  Career Tips <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/resume-help" className="flex items-center justify-between text-sm text-slate-600 hover:text-brand-600 py-2 font-medium">
                  Resume Help <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Main */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h1 className="font-syne font-extrabold text-2xl text-brand-deep">My Applications</h1>
                  <p className="text-slate-500 text-sm mt-0.5">{apps.length} total applications</p>
                </div>
                <Link href="/jobs" className="btn-primary text-sm py-2">+ Find More Jobs</Link>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div>
              ) : apps.length === 0 ? (
                <div className="card p-16 text-center">
                  <div className="text-6xl mb-4">📋</div>
                  <h3 className="font-syne font-bold text-xl text-brand-deep mb-2">No applications yet</h3>
                  <p className="text-slate-500 text-sm mb-5">Start exploring and applying to jobs that match your skills and goals.</p>
                  <Link href="/jobs" className="btn-primary">Browse Jobs →</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {apps.map((app: any) => (
                    <div key={app._id} className="card p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-xl flex-shrink-0">🏢</div>
                          <div>
                            <h3 className="font-bold text-brand-deep">{app.jobId?.title || 'Job Title'}</h3>
                            <p className="text-sm text-slate-500">{app.jobId?.companyName}</p>
                            <div className="flex items-center gap-3 mt-1.5">
                              {app.jobId?.city && (
                                <span className="flex items-center gap-1 text-xs text-slate-400"><MapPin className="w-3 h-3" />{app.jobId.city}</span>
                              )}
                              <span className="flex items-center gap-1 text-xs text-slate-400">
                                <Clock className="w-3 h-3" />
                                Applied {new Date(app.appliedAt).toLocaleDateString('en-PK', { day:'numeric', month:'short', year:'numeric' })}
                              </span>
                            </div>
                          </div>
                        </div>
                        <span className={`status-badge text-xs flex-shrink-0 ${STATUS_STYLES[app.status] || 'bg-slate-100 text-slate-600'}`}>
                          {STATUS_LABELS[app.status] || app.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
