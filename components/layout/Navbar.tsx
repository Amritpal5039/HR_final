'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Briefcase, ChevronDown, User, LogOut, LayoutDashboard } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

interface AuthUser {
  _id: string; firstName: string; lastName: string;
  email: string; profilePhoto?: string;
}

export default function Navbar() {
  const pathname  = usePathname();
  const router    = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user,     setUser    ] = useState<AuthUser | null>(null);
  const [userMenu, setUserMenu] = useState(false);
  const [scrolled, setScrolled ] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ph_user');
    if (stored) { try { setUser(JSON.parse(stored)); } catch {} }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      localStorage.removeItem('ph_user');
      localStorage.removeItem('ph_token');
      setUser(null);
      toast.success('Logged out successfully');
      router.push('/');
    } catch {
      localStorage.clear();
      router.push('/');
    }
  };

  const navLinks = [
    { href: '/jobs',         label: 'Find Jobs'    },
    { href: '/career-tips',  label: 'Career Tips'  },
    { href: '/resume-help',  label: 'Resume Help'  },
    { href: '/#services',    label: 'Services'     },
    { href: '/#contact',     label: 'Contact'      },
  ];

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100' : 'bg-white/90 backdrop-blur-md'
    }`}>
      <div className="page-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="font-syne font-extrabold text-brand-deep text-base">
              The Placement <span className="text-brand-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href}
                className={`nav-link px-3 py-2 rounded-lg ${isActive(l.href) ? 'active text-brand-600 bg-brand-50' : ''}`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden lg:flex items-center gap-2">
            {user ? (
              <div className="relative">
                <button onClick={() => setUserMenu(!userMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center overflow-hidden">
                    {user.profilePhoto
                      ? <img src={user.profilePhoto} alt="" className="w-full h-full object-cover" />
                      : <span className="text-brand-600 font-bold text-sm">{user.firstName[0]}</span>
                    }
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{user.firstName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
                {userMenu && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 animate-fade-down">
                    <Link href="/dashboard" onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-slate-50 text-slate-700 transition-colors">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link href="/dashboard/profile" onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-slate-50 text-slate-700 transition-colors">
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <hr className="my-1 border-slate-100" />
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-red-50 text-red-600 w-full transition-colors">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="btn-ghost text-sm">Sign In</Link>
                <Link href="/auth/register" className="btn-primary text-sm py-2 px-4">Register Free</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-4 space-y-1 animate-fade-down">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive(l.href) ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
                }`}>{l.label}</Link>
            ))}
            <hr className="border-slate-100 my-2" />
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-slate-600">Dashboard</Link>
                <button onClick={handleLogout} className="block px-4 py-2.5 text-sm font-semibold text-red-600 w-full text-left">Sign Out</button>
              </>
            ) : (
              <div className="flex gap-2 px-2 pt-2">
                <Link href="/auth/login" className="btn-secondary flex-1 text-sm text-center py-2">Sign In</Link>
                <Link href="/auth/register" className="btn-primary flex-1 text-sm text-center py-2">Register</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
