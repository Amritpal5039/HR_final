'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  MapPin, Briefcase, Monitor, GraduationCap, Clock, DollarSign,
  Users, CheckCircle, ArrowLeft, AlertCircle, Send, Loader2
} from 'lucide-react';

const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: 'Full-time', part_time: 'Part-time',
  contract: 'Contract', freelance: 'Freelance', internship: 'Internship',
};
const WORK_MODE_LABELS: Record<string, string> = {
  onsite: 'On-site', remote: 'Remote', hybrid: 'Hybrid',
};

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today'; if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`; return `${Math.floor(days / 7)} weeks ago`;
}

export default function JobDetailPage() {
  const { id }    = useParams<{ id: string }>();
  const router    = useRouter();
  const [job,     setJob      ] = useState<any>(null);
  const [loading, setLoading  ] = useState(true);
  const [applied, setApplied  ] = useState(false);
  const [applying,setApplying ] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showForm,    setShowForm   ] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const res = await axios.get(`/api/jobs/${id}`);
      setJob(res.data.data);
    } catch { toast.error('Job not found'); router.push('/jobs'); }
    finally { setLoading(false); }
  };

  const handleApply = async () => {
    const token = localStorage.getItem('ph_token');
    if (!token) { router.push(`/auth/login?redirect=/jobs/${id}`); return; }

    setApplying(true);
    try {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      await axios.post('/api/applications', { jobId: job._id, coverLetter });
      setApplied(true);
      toast.success('Application submitted successfully! 🎉');
    } catch (err: any) {
      const msg = err.response?.data?.error || 'Failed to apply';
      if (msg.includes('already applied')) {
        setApplied(true);
        toast('You have already applied for this job', { icon: 'ℹ️' });
      } else {
        toast.error(msg);
      }
    } finally {
      setApplying(false);
    }
  };

  if (loading) return (
    <><Navbar /><div className="min-h-screen flex items-center justify-center pt-16">
      <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
    </div><Footer /></>
  );

  if (!job) return null;

  const salary = job.salaryVisible !== false
    ? (job.salaryMin || job.salaryMax)
      ? `PKR ${job.salaryMin ? (job.salaryMin/1000).toFixed(0)+'K' : ''}${job.salaryMin && job.salaryMax ? '–' : ''}${job.salaryMax ? (job.salaryMax/1000).toFixed(0)+'K' : ''}/mo`
      : 'Competitive'
    : 'Competitive';

  return (
    <><Navbar />
    <main className="min-h-screen bg-slate-50 pt-16">

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="page-container py-3 flex items-center gap-2 text-sm">
          <Link href="/jobs" className="text-brand-600 hover:text-brand-700 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Jobs
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-500 truncate">{job.title}</span>
        </div>
      </div>

      <div className="page-container py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-5">

            {/* Header Card */}
            <div className="card p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-2xl flex-shrink-0">🏢</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 flex-wrap">
                    <h1 className="font-syne font-extrabold text-2xl text-brand-deep leading-tight">{job.title}</h1>
                    {job.isUrgent   && <span className="text-xs font-bold bg-red-50 text-red-600 px-2 py-1 rounded-lg border border-red-100 mt-1">🔴 Urgent</span>}
                    {job.isFeatured && <span className="text-xs font-bold bg-brand-50 text-brand-600 px-2 py-1 rounded-lg border border-brand-100 mt-1">⭐ Featured</span>}
                  </div>
                  <p className="text-slate-600 font-semibold mt-0.5">{job.companyName}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg"><MapPin className="w-4 h-4" />{job.city}</span>
                <span className="inline-flex items-center gap-1.5 text-sm bg-brand-50 text-brand-600 px-3 py-1.5 rounded-lg"><Briefcase className="w-4 h-4" />{JOB_TYPE_LABELS[job.jobType] || job.jobType}</span>
                <span className="inline-flex items-center gap-1.5 text-sm bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg"><Monitor className="w-4 h-4" />{WORK_MODE_LABELS[job.workMode] || job.workMode}</span>
                <span className="inline-flex items-center gap-1.5 text-sm bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg font-bold"><DollarSign className="w-4 h-4" />{salary}</span>
                <span className="inline-flex items-center gap-1.5 text-sm bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg"><Clock className="w-4 h-4" />Posted {timeAgo(job.createdAt)}</span>
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="font-syne font-bold text-lg text-brand-deep mb-3">About the Role</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">{job.description}</p>
            </div>

            {/* Requirements */}
            {job.requirements?.length > 0 && (
              <div className="card p-6">
                <h2 className="font-syne font-bold text-lg text-brand-deep mb-4">Requirements</h2>
                <ul className="space-y-2.5">
                  {job.requirements.map((r: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Skills */}
            {job.skills?.length > 0 && (
              <div className="card p-6">
                <h2 className="font-syne font-bold text-lg text-brand-deep mb-4">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s: string) => (
                    <span key={s} className="text-sm bg-brand-50 text-brand-700 border border-brand-100 px-3 py-1.5 rounded-lg font-medium">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Apply form (expanded) */}
            {showForm && !applied && (
              <div className="card p-6">
                <h2 className="font-syne font-bold text-lg text-brand-deep mb-1">Apply for this Position</h2>
                <p className="text-sm text-slate-500 mb-4">Your profile and resume will be shared with the employer.</p>
                <label className="label">Cover Letter (Optional)</label>
                <textarea rows={5} className="input-field resize-none mb-4" value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  placeholder="Tell the employer why you're a great fit for this role..." />
                <div className="flex gap-3">
                  <button onClick={() => setShowForm(false)} className="btn-secondary flex-1 py-3">Cancel</button>
                  <button onClick={handleApply} disabled={applying} className="btn-primary flex-2 flex-1 py-3 disabled:opacity-60 gap-2">
                    {applying ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : <><Send className="w-4 h-4" /> Submit Application</>}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Apply Card */}
            <div className="card p-5">
              {applied ? (
                <div className="text-center py-2">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <h3 className="font-syne font-bold text-brand-deep text-lg mb-1">Application Submitted!</h3>
                  <p className="text-sm text-slate-500">We&apos;ll notify you when the employer reviews your profile.</p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-4 pb-4 border-b border-slate-100">
                    <div className="text-2xl font-syne font-extrabold text-emerald-600">{salary}</div>
                    <div className="text-xs text-slate-400 mt-0.5">per month · PKR</div>
                  </div>
                  <button onClick={() => setShowForm(true)} className="btn-primary w-full py-3.5 text-base gap-2 mb-3">
                    <Send className="w-4 h-4" /> Apply Now
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    No account? <Link href="/auth/register" className="text-brand-600 font-semibold">Register free →</Link>
                  </p>
                </>
              )}
            </div>

            {/* Job Info */}
            <div className="card p-5">
              <h3 className="font-syne font-bold text-brand-deep text-sm mb-3">Job Overview</h3>
              <div className="space-y-3">
                {[
                  { Icon: MapPin,        label: 'Location',   value: job.city },
                  { Icon: Briefcase,     label: 'Job Type',   value: JOB_TYPE_LABELS[job.jobType] },
                  { Icon: Monitor,       label: 'Work Mode',  value: WORK_MODE_LABELS[job.workMode] },
                  { Icon: GraduationCap, label: 'Education',  value: job.educationLevel || 'Any' },
                  { Icon: Users,         label: 'Experience', value: job.experienceMin ? `${job.experienceMin}+ yrs` : 'Any' },
                  { Icon: Users,         label: 'Applicants', value: `${job.totalApplicants || 0} applied` },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                      <Icon className="w-3.5 h-3.5" />{label}
                    </div>
                    <span className="text-sm font-semibold text-brand-deep capitalize">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Placement Hub Note */}
            <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-brand-600" />
                <span className="font-bold text-sm text-brand-700">Placed by The Placement Hub</span>
              </div>
              <p className="text-xs text-brand-600/70 leading-relaxed">
                This job is verified and managed by our team. Need help with your application?{' '}
                <Link href="/#contact-form" className="font-semibold underline">Contact us</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer /></>
  );
}
