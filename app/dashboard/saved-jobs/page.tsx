'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { User, Briefcase, Bookmark } from 'lucide-react';

export default function SavedJobsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ph_user');
    const token  = localStorage.getItem('ph_token');
    if (!stored || !token) { router.push('/auth/login'); return; }
    setUser(JSON.parse(stored));
  }, []);

  if (!user) return null;

  return (
    <><Navbar />
    <main className="min-h-screen bg-slate-50 pt-16">
      <div className="page-container py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="card p-5">
              <div className="text-center mb-4">
                <div className="w-20 h-20 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-3 overflow-hidden border-2 border-brand-100">
                  {user.profilePhoto ? <img src={user.profilePhoto} alt="" className="w-full h-full object-cover" /> : <User className="w-8 h-8 text-brand-400" />}
                </div>
                <h2 className="font-syne font-bold text-brand-deep text-base">{user.firstName} {user.lastName}</h2>
                <p className="text-sm text-slate-500">{user.email}</p>
              </div>
              <nav className="space-y-1">
                <Link href="/dashboard" className="sidebar-link"><Briefcase className="w-4 h-4" /> My Applications</Link>
                <Link href="/dashboard/profile" className="sidebar-link"><User className="w-4 h-4" /> Edit Profile</Link>
                <Link href="/dashboard/saved-jobs" className="sidebar-link active"><Bookmark className="w-4 h-4" /> Saved Jobs</Link>
              </nav>
            </div>
          </div>
          <div className="lg:col-span-3">
            <h1 className="font-syne font-extrabold text-2xl text-brand-deep mb-6">Saved Jobs</h1>
            <div className="card p-12 text-center">
              <Bookmark className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <h3 className="font-syne font-bold text-brand-deep text-lg mb-2">No Saved Jobs Yet</h3>
              <p className="text-slate-500 text-sm mb-6">Browse jobs and click the bookmark icon to save ones you like for later.</p>
              <Link href="/jobs" className="btn-primary">Browse Jobs →</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer /></>
  );
}
