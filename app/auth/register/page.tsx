'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Briefcase, Upload, Eye, EyeOff, CheckCircle, User, GraduationCap, FileText, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Faisalabad', 'Multan', 'Sialkot'];
const EDUCATION = ['Matric', 'Intermediate', 'Bachelor\'s', 'Master\'s', 'PhD', 'Diploma', 'Other'];

type Step = 'personal' | 'qualifications' | 'resume';
const STEPS: { id: Step; label: string; icon: typeof User }[] = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'qualifications', label: 'Qualifications', icon: GraduationCap },
  { id: 'resume', label: 'Resume & Photo', icon: FileText },
];

interface FormData {
  firstName: string; lastName: string; email: string; phone: string;
  password: string; confirmPassword: string;
  dateOfBirth: string; gender: string; cnic: string; city: string;
  educationLevel: string; fieldOfStudy: string; institution: string;
  graduationYear: string; yearsExperience: string;
  skills: string; currentJobTitle: string; linkedinUrl: string;
  coverLetter: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('personal');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [resume, setResume] = useState<File | null>(null);
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '',
    dateOfBirth: '', gender: '', cnic: '', city: '',
    educationLevel: '', fieldOfStudy: '', institution: '', graduationYear: '',
    yearsExperience: '0', skills: '', currentJobTitle: '', linkedinUrl: '', coverLetter: '',
  });

  const upd = (field: keyof FormData, value: string) => setForm(f => ({ ...f, [field]: value }));

  // Photo dropzone
  const { getRootProps: getPhotoProps, getInputProps: getPhotoInputProps } = useDropzone({
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxSize: 2 * 1024 * 1024,
    onDrop: ([file]) => {
      if (file) { setPhoto(file); setPhotoUrl(URL.createObjectURL(file)); }
    },
  });

  // Resume dropzone
  const { getRootProps: getResumeProps, getInputProps: getResumeInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
    maxSize: 5 * 1024 * 1024,
    onDrop: ([file]) => { if (file) setResume(file); },
  });

  const goNext = () => {
    if (step === 'personal') {
      if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.password) {
        toast.error('Please fill all required fields'); return;
      }
      if (form.password !== form.confirmPassword) {
        toast.error('Passwords do not match'); return;
      }
      if (form.password.length < 8) {
        toast.error('Password must be at least 8 characters'); return;
      }
      setStep('qualifications');
    } else if (step === 'qualifications') {
      setStep('resume');
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // 1. Create account
      const regRes = await axios.post('/api/auth/register', {
        ...form,
        yearsExperience: parseInt(form.yearsExperience) || 0,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        linkedinUrl: form.linkedinUrl || undefined,
      });
      const { userId } = regRes.data.data;

      // 2. Login to get token
      const loginRes = await axios.post('/api/auth/login', { email: form.email, password: form.password, userType: 'user' });
      const token = loginRes.data.data.accessToken;
      localStorage.setItem('ph_token', token);
      localStorage.setItem('ph_user', JSON.stringify(loginRes.data.data.user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // 3. Upload photo if provided
      if (photo) {
        const fd = new FormData();
        fd.append('photo', photo);
        await axios.post('/api/users/profile-photo', fd).catch(() => { });
      }

      // 4. Upload resume if provided
      if (resume) {
        const fd = new FormData();
        fd.append('resume', resume);
        await axios.post('/api/upload/resume', fd).catch(() => { });
      }

      toast.success('Account created! Welcome to The Placement Hub 🎉');
      router.push('/dashboard');
    } catch (err: any) {
      if (err.response?.data?.error === 'Validation failed' && err.response?.data?.details) {
        // Find the first field error to show to the user
        const details = err.response.data.details;
        const firstErrorKey = Object.keys(details)[0];
        const firstErrorMessage = details[firstErrorKey]?.[0];
        toast.error(`${firstErrorKey}: ${firstErrorMessage}`);
      } else {
        const msg = err.response?.data?.error || 'Registration failed. Please try again.';
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const stepIdx = STEPS.findIndex(s => s.id === step);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-2/5 hero-gradient flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center"><Briefcase className="w-4 h-4 text-white" /></div>
          <span className="font-syne font-extrabold text-white">The Placement <span className="text-accent">Hub</span></span>
        </Link>
        <div>
          <h2 className="font-syne font-extrabold text-4xl text-white leading-tight mb-4">
            Your Career Journey<br />Starts Here
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">Join thousands of professionals who found their dream jobs through The Placement Hub.</p>
          {['5,200+ Successful Placements', '850+ Employer Partners', 'Free Career Consultation', 'Interview Coaching Included'].map(f => (
            <div key={f} className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-5 h-5 text-brand-400 flex-shrink-0" />
              <span className="text-white/80 text-sm">{f}</span>
            </div>
          ))}
        </div>
        <p className="text-white/30 text-xs">© 2025 The Placement Hub. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col justify-center p-6 md:p-12 overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center"><Briefcase className="w-4 h-4 text-white" /></div>
            <span className="font-syne font-extrabold text-brand-deep">The Placement <span className="text-brand-600">Hub</span></span>
          </Link>
          <Link href="/auth/login" className="text-sm font-semibold text-brand-600">Sign In</Link>
        </div>

        <div className="max-w-lg w-full mx-auto">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < stepIdx;
              const active = i === stepIdx;
              return (
                <div key={s.id} className="flex items-center gap-2 flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all ${done ? 'bg-emerald-500 text-white' : active ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                    {done ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`text-xs font-semibold hidden sm:block ${active ? 'text-brand-600' : done ? 'text-emerald-600' : 'text-slate-400'}`}>{s.label}</span>
                  {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < stepIdx ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
                </div>
              );
            })}
          </div>

          {/* Step: Personal */}
          {step === 'personal' && (
            <div className="animate-fade-up">
              <h1 className="font-syne font-extrabold text-2xl text-brand-deep mb-1">Personal Information</h1>
              <p className="text-slate-500 text-sm mb-6">Step 1 of 3 — Tell us about yourself</p>

              {/* Profile photo upload */}
              <div className="mb-6">
                <label className="label">Profile Photo</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {photoUrl
                      ? <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                      : <User className="w-8 h-8 text-slate-300" />
                    }
                  </div>
                  <div {...getPhotoProps()} className="flex-1 border-2 border-dashed border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition-all">
                    <input {...getPhotoInputProps()} />
                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-500 font-medium">Upload photo<br /><span className="text-slate-400">JPG/PNG · Max 2MB</span></p>
                  </div>
                  {photo && <button onClick={() => { setPhoto(null); setPhotoUrl(''); }}><X className="w-4 h-4 text-slate-400 hover:text-red-500" /></button>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">First Name *</label><input className="input-field" value={form.firstName} onChange={e => upd('firstName', e.target.value)} placeholder="Ahmed" /></div>
                <div><label className="label">Last Name *</label><input className="input-field" value={form.lastName} onChange={e => upd('lastName', e.target.value)} placeholder="Khan" /></div>
              </div>
              <div className="mb-4"><label className="label">Email Address *</label><input type="email" className="input-field" value={form.email} onChange={e => upd('email', e.target.value)} placeholder="ahmed@email.com" /></div>
              <div className="mb-4"><label className="label">Phone Number *</label><input type="tel" className="input-field" value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder="+92 300 000 0000" /></div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">Date of Birth</label><input type="date" className="input-field" value={form.dateOfBirth} onChange={e => upd('dateOfBirth', e.target.value)} /></div>
                <div><label className="label">Gender</label>
                  <select className="input-field" value={form.gender} onChange={e => upd('gender', e.target.value)}>
                    <option value="">Select</option>
                    <option value="male">Male</option><option value="female">Female</option>
                    <option value="other">Other</option><option value="prefer_not_to_say">Prefer not to say</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">City</label>
                  <select className="input-field" value={form.city} onChange={e => upd('city', e.target.value)}>
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label className="label">CNIC (optional)</label><input className="input-field" value={form.cnic} onChange={e => upd('cnic', e.target.value)} placeholder="XXXXX-XXXXXXX-X" /></div>
              </div>
              <div className="mb-4">
                <label className="label">Password *</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} className="input-field pr-10" value={form.password} onChange={e => upd('password', e.target.value)} placeholder="Min. 8 characters" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="mb-6"><label className="label">Confirm Password *</label><input type="password" className="input-field" value={form.confirmPassword} onChange={e => upd('confirmPassword', e.target.value)} placeholder="Repeat password" /></div>
              <button onClick={goNext} className="btn-primary w-full py-3.5 text-base">Continue →</button>
            </div>
          )}

          {/* Step: Qualifications */}
          {step === 'qualifications' && (
            <div className="animate-fade-up">
              <h1 className="font-syne font-extrabold text-2xl text-brand-deep mb-1">Your Qualifications</h1>
              <p className="text-slate-500 text-sm mb-6">Step 2 of 3 — Education & experience</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">Education Level</label>
                  <select className="input-field" value={form.educationLevel} onChange={e => upd('educationLevel', e.target.value)}>
                    <option value="">Select</option>{EDUCATION.map(e => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <div><label className="label">Field of Study</label><input className="input-field" value={form.fieldOfStudy} onChange={e => upd('fieldOfStudy', e.target.value)} placeholder="Computer Science" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">Institution</label><input className="input-field" value={form.institution} onChange={e => upd('institution', e.target.value)} placeholder="FAST NUCES" /></div>
                <div><label className="label">Graduation Year</label><input type="number" className="input-field" value={form.graduationYear} onChange={e => upd('graduationYear', e.target.value)} placeholder="2022" min="1990" max="2030" /></div>
              </div>
              <div className="mb-4"><label className="label">Years of Experience</label>
                <select className="input-field" value={form.yearsExperience} onChange={e => upd('yearsExperience', e.target.value)}>
                  <option value="0">Fresh Graduate (0)</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n}+ year{n > 1 ? 's' : ''}</option>)}
                  <option value="15">10+ years</option>
                </select>
              </div>
              <div className="mb-4"><label className="label">Skills (comma separated)</label><input className="input-field" value={form.skills} onChange={e => upd('skills', e.target.value)} placeholder="Python, Project Management, Excel..." /></div>
              <div className="mb-4"><label className="label">Current / Last Job Title</label><input className="input-field" value={form.currentJobTitle} onChange={e => upd('currentJobTitle', e.target.value)} placeholder="Software Developer at XYZ Co." /></div>
              <div className="mb-6"><label className="label">LinkedIn Profile (optional)</label><input type="url" className="input-field" value={form.linkedinUrl} onChange={e => upd('linkedinUrl', e.target.value)} placeholder="https://linkedin.com/in/username" /></div>
              <div className="flex gap-3">
                <button onClick={() => setStep('personal')} className="btn-secondary flex-1 py-3">← Back</button>
                <button onClick={goNext} className="btn-primary flex-2 flex-1 py-3">Continue →</button>
              </div>
            </div>
          )}

          {/* Step: Resume */}
          {step === 'resume' && (
            <div className="animate-fade-up">
              <h1 className="font-syne font-extrabold text-2xl text-brand-deep mb-1">Resume & Cover Letter</h1>
              <p className="text-slate-500 text-sm mb-6">Step 3 of 3 — Upload your CV to apply for jobs</p>

              <div className="mb-5">
                <label className="label">Upload Resume *</label>
                <div {...getResumeProps()} className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${resume ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 hover:border-brand-400 hover:bg-brand-50'
                  }`}>
                  <input {...getResumeInputProps()} />
                  {resume ? (
                    <div className="flex items-center justify-center gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-500" />
                      <div className="text-left">
                        <p className="font-semibold text-emerald-700 text-sm">{resume.name}</p>
                        <p className="text-xs text-emerald-600">{(resume.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <button onClick={e => { e.stopPropagation(); setResume(null); }}>
                        <X className="w-4 h-4 text-slate-400 hover:text-red-500" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                      <p className="font-semibold text-slate-600 text-sm mb-1">Drop your resume or click to browse</p>
                      <p className="text-xs text-slate-400">PDF, DOC, DOCX · Maximum 5MB</p>
                    </>
                  )}
                </div>
              </div>

              <div className="mb-5">
                <label className="label">Cover Letter (Optional)</label>
                <textarea rows={4} className="input-field resize-none" value={form.coverLetter} onChange={e => upd('coverLetter', e.target.value)} placeholder="Tell employers briefly why you're a great fit..." />
              </div>

              <div className="flex items-start gap-3 mb-6 text-sm">
                <input type="checkbox" id="terms" required className="mt-0.5 accent-brand-600" />
                <label htmlFor="terms" className="text-slate-500 leading-relaxed">
                  I agree to the <a href="/privacy-policy" className="text-brand-600 font-semibold">Privacy Policy</a> and <a href="/terms-of-use" className="text-brand-600 font-semibold">Terms of Use</a>. I confirm that all information provided is accurate.
                </label>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep('qualifications')} className="btn-secondary flex-1 py-3">← Back</button>
                <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1 py-3.5 text-base disabled:opacity-60">
                  {loading ? 'Creating Account...' : '🎉 Create Account'}
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account? <Link href="/auth/login" className="text-brand-600 font-bold hover:text-brand-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
