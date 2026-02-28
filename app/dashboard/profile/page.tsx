'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { User, Briefcase, Bookmark, Camera, X, Upload, Loader2, Save, ChevronRight } from 'lucide-react';

const CITIES    = ['Karachi','Lahore','Islamabad','Rawalpindi','Peshawar','Quetta','Faisalabad','Multan','Sialkot'];

export default function ProfilePage() {
  const router = useRouter();
  const [authUser, setAuthUser] = useState<any>(null);
  const [form,     setForm    ] = useState({
    firstName:'', lastName:'', phone:'', city:'', bio:'',
    jobTitle:'', expectedSalary:'', yearsExperience:'0',
    skills:'', linkedinUrl:'', portfolioUrl:'',
  });
  const [photo,    setPhoto   ] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState('');
  const [resume,   setResume  ] = useState<File | null>(null);
  const [loading,  setLoading ] = useState(false);
  const [saving,   setSaving  ] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ph_user');
    const token  = localStorage.getItem('ph_token');
    if (!stored || !token) { router.push('/auth/login'); return; }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setLoading(true);
    axios.get('/api/users/me').then(r => {
      const u = r.data.data;
      setAuthUser(u);
      setForm({
        firstName: u.firstName || '', lastName: u.lastName || '',
        phone: u.phone || '', city: u.city || '', bio: u.bio || '',
        jobTitle: u.jobTitle || '', expectedSalary: u.expectedSalary?.toString() || '',
        yearsExperience: u.yearsExperience?.toString() || '0',
        skills: (u.skills || []).join(', '),
        linkedinUrl: u.linkedinUrl || '', portfolioUrl: u.portfolioUrl || '',
      });
      setPhotoUrl(u.profilePhoto || '');
    }).catch(() => router.push('/auth/login')).finally(() => setLoading(false));
  }, []);

  const upd = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const { getRootProps: getPhotoProps, getInputProps: getPhotoInputProps } = useDropzone({
    accept: { 'image/*': ['.jpg','.jpeg','.png','.webp'] },
    maxSize: 2 * 1024 * 1024,
    onDrop: ([file]) => { if (file) { setPhoto(file); setPhotoUrl(URL.createObjectURL(file)); } },
  });

  const { getRootProps: getResumeProps, getInputProps: getResumeInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
    maxSize: 5 * 1024 * 1024,
    onDrop: ([file]) => { if (file) setResume(file); },
  });

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/me', {
        ...form,
        expectedSalary:  form.expectedSalary  ? parseInt(form.expectedSalary)  : undefined,
        yearsExperience: form.yearsExperience ? parseInt(form.yearsExperience) : 0,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      });

      if (photo) {
        const fd = new FormData();
        fd.append('photo', photo);
        const r = await axios.post('/api/users/profile-photo', fd);
        const u = { ...JSON.parse(localStorage.getItem('ph_user') || '{}'), profilePhoto: r.data.data.url };
        localStorage.setItem('ph_user', JSON.stringify(u));
      }

      if (resume) {
        const fd = new FormData();
        fd.append('resume', resume);
        await axios.post('/api/upload/resume', fd);
        toast.success('Resume uploaded!');
      }

      // Update localStorage
      const stored = JSON.parse(localStorage.getItem('ph_user') || '{}');
      localStorage.setItem('ph_user', JSON.stringify({ ...stored, firstName: form.firstName, lastName: form.lastName, profilePhoto: photoUrl }));

      toast.success('Profile updated successfully!');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <><Navbar /><div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div><Footer /></>
  );

  return (
    <><Navbar />
    <main className="min-h-screen bg-slate-50 pt-16">
      <div className="page-container py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-5">
              <div className="text-center mb-4">
                <div className="w-20 h-20 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-3 overflow-hidden border-2 border-brand-100">
                  {photoUrl ? <img src={photoUrl} alt="" className="w-full h-full object-cover" /> : <User className="w-8 h-8 text-brand-400" />}
                </div>
                <h2 className="font-syne font-bold text-brand-deep text-base">{authUser?.firstName} {authUser?.lastName}</h2>
                <p className="text-sm text-slate-500">{authUser?.email}</p>
              </div>
              <nav className="space-y-1">
                <Link href="/dashboard" className="sidebar-link"><Briefcase className="w-4 h-4" /> My Applications</Link>
                <Link href="/dashboard/profile" className="sidebar-link active"><User className="w-4 h-4" /> Edit Profile</Link>
                <Link href="/dashboard/saved-jobs" className="sidebar-link"><Bookmark className="w-4 h-4" /> Saved Jobs</Link>
              </nav>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center justify-between">
              <h1 className="font-syne font-extrabold text-2xl text-brand-deep">Edit Profile</h1>
              <button onClick={handleSave} disabled={saving} className="btn-primary gap-2 disabled:opacity-60">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
              </button>
            </div>

            {/* Profile Photo */}
            <div className="card p-6">
              <h2 className="form-section-title">Profile Photo</h2>
              <div className="flex items-center gap-5">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 overflow-hidden flex items-center justify-center flex-shrink-0">
                  {photoUrl ? <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" /> : <User className="w-10 h-10 text-slate-300" />}
                </div>
                <div>
                  <div {...getPhotoProps()} className="border-2 border-dashed border-slate-200 rounded-xl px-6 py-4 cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition-all text-center">
                    <input {...getPhotoInputProps()} />
                    <Camera className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-sm font-medium text-slate-600">Upload new photo</p>
                    <p className="text-xs text-slate-400">JPG/PNG · Max 2MB</p>
                  </div>
                  {photo && <button onClick={() => { setPhoto(null); setPhotoUrl(authUser?.profilePhoto || ''); }} className="mt-2 text-xs text-red-500 hover:text-red-600 flex items-center gap-1"><X className="w-3 h-3" /> Remove</button>}
                </div>
              </div>
            </div>

            {/* Personal Info */}
            <div className="card p-6">
              <h2 className="form-section-title">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">First Name</label><input className="input-field" value={form.firstName} onChange={e => upd('firstName', e.target.value)} /></div>
                <div><label className="label">Last Name</label><input className="input-field" value={form.lastName} onChange={e => upd('lastName', e.target.value)} /></div>
                <div><label className="label">Phone</label><input type="tel" className="input-field" value={form.phone} onChange={e => upd('phone', e.target.value)} /></div>
                <div><label className="label">City</label>
                  <select className="input-field" value={form.city} onChange={e => upd('city', e.target.value)}>
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-span-2"><label className="label">Bio / About Me</label><textarea rows={3} className="input-field resize-none" value={form.bio} onChange={e => upd('bio', e.target.value)} placeholder="A short professional summary..." /></div>
              </div>
            </div>

            {/* Professional Info */}
            <div className="card p-6">
              <h2 className="form-section-title">Professional Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Current / Last Job Title</label><input className="input-field" value={form.jobTitle} onChange={e => upd('jobTitle', e.target.value)} placeholder="Software Developer" /></div>
                <div><label className="label">Years of Experience</label>
                  <select className="input-field" value={form.yearsExperience} onChange={e => upd('yearsExperience', e.target.value)}>
                    <option value="0">Fresh Graduate</option>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}+ year{n > 1 ? 's' : ''}</option>)}
                    <option value="15">10+ years</option>
                  </select>
                </div>
                <div><label className="label">Expected Salary (PKR/mo)</label><input type="number" className="input-field" value={form.expectedSalary} onChange={e => upd('expectedSalary', e.target.value)} placeholder="100000" /></div>
                <div><label className="label">LinkedIn Profile</label><input type="url" className="input-field" value={form.linkedinUrl} onChange={e => upd('linkedinUrl', e.target.value)} placeholder="https://linkedin.com/in/..." /></div>
                <div><label className="label">Portfolio / Website</label><input type="url" className="input-field" value={form.portfolioUrl} onChange={e => upd('portfolioUrl', e.target.value)} placeholder="https://yoursite.com" /></div>
                <div className="col-span-2"><label className="label">Skills (comma separated)</label><input className="input-field" value={form.skills} onChange={e => upd('skills', e.target.value)} placeholder="Python, React, Project Management..." /></div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="card p-6">
              <h2 className="form-section-title">Update Resume</h2>
              <div {...getResumeProps()} className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${resume ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 hover:border-brand-400 hover:bg-brand-50'}`}>
                <input {...getResumeInputProps()} />
                {resume ? (
                  <div className="flex items-center justify-center gap-3">
                    <ChevronRight className="w-5 h-5 text-emerald-500" />
                    <div className="text-left">
                      <p className="font-semibold text-emerald-700 text-sm">{resume.name}</p>
                      <p className="text-xs text-emerald-600">{(resume.size / 1024 / 1024).toFixed(2)} MB · Ready to upload</p>
                    </div>
                    <button onClick={e => { e.stopPropagation(); setResume(null); }}><X className="w-4 h-4 text-slate-400 hover:text-red-500" /></button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-9 h-9 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600 text-sm">Drop new resume or click to browse</p>
                    <p className="text-xs text-slate-400 mt-1">PDF, DOC, DOCX · Max 5MB</p>
                  </>
                )}
              </div>
            </div>

            <div className="flex justify-end pb-8">
              <button onClick={handleSave} disabled={saving} className="btn-primary py-3 px-8 text-base disabled:opacity-60">
                {saving ? 'Saving...' : 'Save All Changes →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer /></>
  );
}
