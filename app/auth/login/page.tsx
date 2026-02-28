'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Briefcase, Eye, EyeOff, Shield } from 'lucide-react';

export default function LoginPage() {
  const router    = useRouter();
  const [email,    setEmail   ] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'user'|'admin'>('user');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading ] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password, userType });
      const { accessToken, user } = res.data.data;
      localStorage.setItem('ph_token', accessToken);
      localStorage.setItem('ph_user',  JSON.stringify(user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      toast.success(`Welcome back, ${user.firstName}!`);
      router.push(userType === 'admin' ? '/admin' : '/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-2/5 hero-gradient flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center"><Briefcase className="w-4 h-4 text-white" /></div>
          <span className="font-syne font-extrabold text-white">The Placement <span className="text-accent">Hub</span></span>
        </Link>
        <div>
          <h2 className="font-syne font-extrabold text-4xl text-white leading-tight mb-4">Welcome<br />Back!</h2>
          <p className="text-white/60 leading-relaxed mb-8">Your next career move could be just one login away. Thousands of new opportunities are added every week.</p>
          {['Access your job applications','Track application status in real-time','Update your profile & resume','Get job alerts straight to your inbox'].map(f => (
            <div key={f} className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              <span className="text-white/70 text-sm">{f}</span>
            </div>
          ))}
        </div>
        <p className="text-white/30 text-xs">© 2025 The Placement Hub. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center"><Briefcase className="w-4 h-4 text-white" /></div>
              <span className="font-syne font-extrabold text-brand-deep">The Placement <span className="text-brand-600">Hub</span></span>
            </Link>
          </div>

          <h1 className="font-syne font-extrabold text-3xl text-brand-deep mb-1">Sign In</h1>
          <p className="text-slate-500 text-sm mb-6">Access your account and manage your career</p>

          {/* User type toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
            <button onClick={() => setUserType('user')}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${userType === 'user' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              Job Seeker
            </button>
            <button onClick={() => setUserType('admin')}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${userType === 'admin' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              <Shield className="w-3.5 h-3.5" /> Admin / Staff
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com" required autoComplete="email" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label" style={{marginBottom:0}}>Password</label>
                <Link href="/auth/forgot-password" className="text-xs font-semibold text-brand-600 hover:text-brand-700">Forgot password?</Link>
              </div>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} className="input-field pr-10" value={password}
                  onChange={e => setPassword(e.target.value)} placeholder="Your password" required autoComplete="current-password" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="accent-brand-600" />
              <label htmlFor="remember" className="text-sm text-slate-500 cursor-pointer">Remember me for 7 days</label>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base disabled:opacity-60 mt-2">
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-brand-600 font-bold hover:text-brand-700">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
