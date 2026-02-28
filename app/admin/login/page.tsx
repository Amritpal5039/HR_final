'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Briefcase, Eye, EyeOff, Shield } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email,    setEmail   ] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading ] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password, userType: 'admin' });
      const { accessToken, user } = res.data.data;
      localStorage.setItem('ph_admin_token', accessToken);
      localStorage.setItem('ph_admin', JSON.stringify(user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      toast.success(`Welcome back, ${user.firstName}!`);
      router.push('/admin');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-syne font-extrabold text-white text-2xl">Admin Portal</h1>
          <p className="text-white/50 text-sm mt-1">The Placement Hub — Staff Access</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/30">
          <div className="mb-5">
            <label className="label">Email Address</label>
            <input
              type="email" required
              value={email} onChange={e => setEmail(e.target.value)}
              className="input-field" placeholder="admin@theplacementhub.pk"
            />
          </div>
          <div className="mb-6">
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'} required
                value={password} onChange={e => setPassword(e.target.value)}
                className="input-field pr-10" placeholder="Your password"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link href="/" className="text-white/50 hover:text-white text-sm transition-colors">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
