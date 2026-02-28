'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft, Plus, X } from 'lucide-react';

const INDUSTRIES = ['Technology/IT','Banking/Finance','Healthcare','Engineering','Education','Sales/Marketing','Logistics','Manufacturing','Telecommunications','Retail','Construction','Media/Advertising'];
const CITIES     = ['Karachi','Lahore','Islamabad','Rawalpindi','Peshawar','Quetta','Faisalabad','Multan','Sialkot','Hyderabad'];

export default function NewJobPage() {
  const router  = useRouter();
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading,   setLoading  ] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [reqInput,   setReqInput  ] = useState('');
  const [form, setForm] = useState({
    title: '', companyId: '', description: '', industry: '', role: '', city: '',
    jobType: 'full_time', workMode: 'onsite',
    salaryMin: '', salaryMax: '', salaryVisible: true,
    experienceMin: '0', educationLevel: 'bachelors',
    skills: [] as string[], requirements: [] as string[],
    gender: 'any', isFeatured: false, isUrgent: false,
    expiresAt: '',
  });

  useEffect(() => {
    const token = localStorage.getItem('ph_admin_token');
    if (!token) { router.push('/admin/login'); return; }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    axios.get('/api/admin/companies').then(r => setCompanies(r.data.data.companies || [])).catch(() => {});
  }, []);

  const upd = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));
  const addSkill  = () => { const s = skillInput.trim(); if (s && !form.skills.includes(s)) { upd('skills', [...form.skills, s]); setSkillInput(''); } };
  const addReq    = () => { const r = reqInput.trim();   if (r) { upd('requirements', [...form.requirements, r]); setReqInput(''); } };

  const handleSubmit = async (status: 'draft' | 'active') => {
    if (!form.title || !form.companyId || !form.description || !form.city || !form.industry) {
      toast.error('Please fill all required fields'); return;
    }
    setLoading(true);
    try {
      const selectedCompany = companies.find(c => c._id === form.companyId);
      await axios.post('/api/jobs', {
        ...form,
        companyName:  selectedCompany?.name || '',
        salaryMin:    form.salaryMin    ? parseInt(form.salaryMin)    : undefined,
        salaryMax:    form.salaryMax    ? parseInt(form.salaryMax)    : undefined,
        experienceMin: parseInt(form.experienceMin) || 0,
        expiresAt:    form.expiresAt || undefined,
        status,
      });
      toast.success(status === 'active' ? 'Job posted successfully!' : 'Saved as draft');
      router.push('/admin/jobs');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin/jobs" className="text-slate-400 hover:text-brand-600"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="font-syne font-extrabold text-xl text-brand-deep">Post New Job</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleSubmit('draft')} disabled={loading} className="btn-secondary text-sm disabled:opacity-60">Save Draft</button>
          <button onClick={() => handleSubmit('active')} disabled={loading} className="btn-primary text-sm disabled:opacity-60">
            {loading ? 'Publishing...' : 'Publish Job →'}
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {/* Basic Info */}
        <div className="card p-6">
          <h2 className="form-section-title">Basic Information</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="col-span-2">
              <label className="label">Job Title *</label>
              <input className="input-field" value={form.title} onChange={e => upd('title', e.target.value)} placeholder="e.g. Senior Frontend Developer" />
            </div>
            <div>
              <label className="label">Company *</label>
              <select className="input-field" value={form.companyId} onChange={e => upd('companyId', e.target.value)}>
                <option value="">Select Company</option>
                {companies.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Industry *</label>
              <select className="input-field" value={form.industry} onChange={e => upd('industry', e.target.value)}>
                <option value="">Select Industry</option>
                {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Role / Department *</label>
              <input className="input-field" value={form.role} onChange={e => upd('role', e.target.value)} placeholder="e.g. Software Engineering" />
            </div>
            <div>
              <label className="label">City *</label>
              <select className="input-field" value={form.city} onChange={e => upd('city', e.target.value)}>
                <option value="">Select City</option>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Job Description *</label>
            <textarea rows={6} className="input-field resize-none" value={form.description} onChange={e => upd('description', e.target.value)} placeholder="Describe the role, responsibilities, and what makes this opportunity great..." />
          </div>
        </div>

        {/* Job Details */}
        <div className="card p-6">
          <h2 className="form-section-title">Job Details</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="label">Job Type</label>
              <select className="input-field" value={form.jobType} onChange={e => upd('jobType', e.target.value)}>
                <option value="full_time">Full-time</option>
                <option value="part_time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="label">Work Mode</label>
              <select className="input-field" value={form.workMode} onChange={e => upd('workMode', e.target.value)}>
                <option value="onsite">On-site</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="label">Experience Min (yrs)</label>
              <input type="number" min="0" max="20" className="input-field" value={form.experienceMin} onChange={e => upd('experienceMin', e.target.value)} />
            </div>
            <div>
              <label className="label">Min Salary (PKR/mo)</label>
              <input type="number" className="input-field" value={form.salaryMin} onChange={e => upd('salaryMin', e.target.value)} placeholder="e.g. 80000" />
            </div>
            <div>
              <label className="label">Max Salary (PKR/mo)</label>
              <input type="number" className="input-field" value={form.salaryMax} onChange={e => upd('salaryMax', e.target.value)} placeholder="e.g. 150000" />
            </div>
            <div>
              <label className="label">Education Level</label>
              <select className="input-field" value={form.educationLevel} onChange={e => upd('educationLevel', e.target.value)}>
                <option value="any">Any</option>
                <option value="matric">Matric</option>
                <option value="intermediate">Intermediate</option>
                <option value="bachelors">Bachelor&apos;s</option>
                <option value="masters">Master&apos;s</option>
                <option value="phd">PhD</option>
              </select>
            </div>
            <div>
              <label className="label">Gender</label>
              <select className="input-field" value={form.gender} onChange={e => upd('gender', e.target.value)}>
                <option value="any">Any</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="label">Expires At</label>
              <input type="date" className="input-field" value={form.expiresAt} onChange={e => upd('expiresAt', e.target.value)} />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex gap-5 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isFeatured} onChange={e => upd('isFeatured', e.target.checked)} className="accent-brand-600 w-4 h-4" />
              <span className="text-sm font-semibold text-slate-700">Featured Job</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isUrgent} onChange={e => upd('isUrgent', e.target.checked)} className="accent-red-500 w-4 h-4" />
              <span className="text-sm font-semibold text-slate-700">Urgent Hiring</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.salaryVisible} onChange={e => upd('salaryVisible', e.target.checked)} className="accent-brand-600 w-4 h-4" />
              <span className="text-sm font-semibold text-slate-700">Show Salary</span>
            </label>
          </div>
        </div>

        {/* Skills */}
        <div className="card p-6">
          <h2 className="form-section-title">Required Skills</h2>
          <div className="flex gap-2 mb-3">
            <input className="input-field flex-1" value={skillInput} onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              placeholder="Type a skill and press Enter or Add" />
            <button onClick={addSkill} className="btn-secondary text-sm px-4">Add</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.skills.map(s => (
              <span key={s} className="inline-flex items-center gap-1.5 bg-brand-50 text-brand-700 border border-brand-100 px-3 py-1.5 rounded-lg text-sm font-medium">
                {s}
                <button onClick={() => upd('skills', form.skills.filter(x => x !== s))}><X className="w-3 h-3" /></button>
              </span>
            ))}
            {form.skills.length === 0 && <span className="text-xs text-slate-400">No skills added yet</span>}
          </div>
        </div>

        {/* Requirements */}
        <div className="card p-6">
          <h2 className="form-section-title">Requirements & Qualifications</h2>
          <div className="flex gap-2 mb-3">
            <input className="input-field flex-1" value={reqInput} onChange={e => setReqInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addReq())}
              placeholder="Add a requirement (e.g. 3+ years of React experience)" />
            <button onClick={addReq} className="btn-secondary text-sm px-4"><Plus className="w-4 h-4" /></button>
          </div>
          <ul className="space-y-2">
            {form.requirements.map((r, i) => (
              <li key={i} className="flex items-start gap-2 bg-slate-50 rounded-lg p-2.5">
                <span className="text-brand-500 font-bold text-sm mt-0.5">•</span>
                <span className="flex-1 text-sm text-slate-700">{r}</span>
                <button onClick={() => upd('requirements', form.requirements.filter((_, j) => j !== i))}>
                  <X className="w-3.5 h-3.5 text-slate-400 hover:text-red-500" />
                </button>
              </li>
            ))}
            {form.requirements.length === 0 && <li className="text-xs text-slate-400">No requirements added yet</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
