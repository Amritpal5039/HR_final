'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard, Phone } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

interface AuthUser {
  _id: string; firstName: string; lastName: string;
  email: string; profilePhoto?: string;
}

// Facebook SVG icon
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

// Instagram SVG icon
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userMenu, setUserMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ph_user');
    if (stored) { try { setUser(JSON.parse(stored)); } catch { } }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    if (!userMenu) return;
    const handler = () => setUserMenu(false);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [userMenu]);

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
    { href: '/jobs', label: 'Find Jobs' },
    { href: '/career-tips', label: 'Career Tips' },
    { href: '/resume-help', label: 'Resume Help' },
    { href: '/#services', label: 'Services' },
    { href: '/#contact', label: 'Contact' },
  ];

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  const PHONE = '+91 7986500177';
  const PHONE_HREF = 'tel:+917986500177';
  const FACEBOOK_URL = 'https://facebook.com/theplacementhub'; // demo
  const INSTAGRAM_URL = 'https://instagram.com/theplacementhub'; // demo

  return (
    <>
      {/* ── Top utility bar (hidden on mobile) ── */}
      <div className="hidden lg:block bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white text-xs">
        <div className="page-container flex items-center justify-between h-9 px-4">
          {/* Phone */}
          <a
            href={PHONE_HREF}
            className="flex items-center gap-1.5 text-slate-300 hover:text-yellow-400 transition-colors font-medium tracking-wide"
          >
            <Phone className="w-3 h-3" />
            {PHONE}
          </a>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <span className="text-slate-500 text-[10px] uppercase tracking-widest">Follow us</span>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-6 h-6 rounded-full bg-slate-700 hover:bg-blue-600 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200"
            >
              <FacebookIcon />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-6 h-6 rounded-full bg-slate-700 hover:bg-gradient-to-br hover:from-pink-500 hover:to-orange-400 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-xl shadow-md border-b border-slate-100'
            : 'bg-white/95 backdrop-blur-md border-b border-slate-100/60'
        }`}
      >
        <div className="page-container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-9 h-9 rounded-xl overflow-hidden ring-2 ring-yellow-400/30 group-hover:ring-yellow-400/70 transition-all duration-200 flex-shrink-0">
                <Image src="/images/logo.jpeg" alt="The Placement Hub Logo" width={36} height={36} className="object-cover w-full h-full" />
              </div>
              {/* Brand name hidden on mobile (sm and below), visible lg+ */}
              <span className="hidden lg:block font-syne font-extrabold text-yellow-500 text-base leading-tight">
                The Placement Hub
              </span>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 group
                    ${isActive(l.href)
                      ? 'text-brand-600 bg-brand-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-yellow-500" />
                  )}
                </Link>
              ))}
            </div>

            {/* ── Desktop Right: Social + Phone + Auth ── */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Auth */}
              {user ? (
                <div className="relative" onClick={e => e.stopPropagation()}>
                  <button
                    onClick={() => setUserMenu(!userMenu)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center overflow-hidden ring-2 ring-yellow-300/50">
                      {user.profilePhoto
                        ? <img src={user.profilePhoto} alt="" className="w-full h-full object-cover" />
                        : <span className="text-yellow-600 font-bold text-sm">{user.firstName[0]}</span>
                      }
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{user.firstName}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${userMenu ? 'rotate-180' : ''}`} />
                  </button>
                  {userMenu && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 py-1.5 animate-fade-down z-50">
                      <Link href="/dashboard" onClick={() => setUserMenu(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-slate-50 text-slate-700 transition-colors rounded-lg mx-1">
                        <LayoutDashboard className="w-4 h-4 text-brand-500" /> Dashboard
                      </Link>
                      <Link href="/dashboard/profile" onClick={() => setUserMenu(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-slate-50 text-slate-700 transition-colors rounded-lg mx-1">
                        <User className="w-4 h-4 text-brand-500" /> My Profile
                      </Link>
                      <div className="my-1.5 border-t border-slate-100" />
                      <button onClick={handleLogout}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-red-50 text-red-500 w-full transition-colors rounded-lg mx-1">
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/auth/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors">
                    Sign In
                  </Link>
                  <Link href="/auth/register"
                    className="text-sm font-bold px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-900 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                    Register Free
                  </Link>
                </div>
              )}
            </div>

            {/* ── Mobile Right: phone icon + social + hamburger ── */}
            <div className="flex lg:hidden items-center gap-1.5">
              {/* Phone icon (mobile) */}
              <a
                href={PHONE_HREF}
                aria-label="Call us"
                className="p-2 rounded-lg text-slate-500 hover:text-yellow-500 hover:bg-yellow-50 transition-colors"
              >
                <Phone className="w-4.5 h-4.5" />
              </a>

              {/* Facebook (mobile) */}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                <FacebookIcon />
              </a>

              {/* Instagram (mobile) */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg text-slate-500 hover:text-pink-500 hover:bg-pink-50 transition-colors"
              >
                <InstagramIcon />
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors ml-0.5"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
              </button>
            </div>
          </div>

          {/* ── Mobile Menu Dropdown ── */}
          {menuOpen && (
            <div className="lg:hidden border-t border-slate-100 py-3 space-y-0.5 animate-fade-down pb-4">
              {navLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive(l.href)
                      ? 'bg-yellow-50 text-yellow-600 border border-yellow-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-yellow-500" />}
                </Link>
              ))}

              <div className="border-t border-slate-100 mt-3 pt-3 px-2">
                {/* Phone number in mobile menu */}
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-3.5 h-3.5 text-yellow-600" />
                  </div>
                  <span>{PHONE}</span>
                </a>
              </div>

              <div className="px-2 pt-1">
                {user ? (
                  <div className="space-y-0.5">
                    <Link href="/dashboard" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link href="/dashboard/profile" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 w-full"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2 pt-1">
                    <Link href="/auth/login" className="flex-1 text-sm font-semibold text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">
                      Sign In
                    </Link>
                    <Link href="/auth/register"
                      className="flex-1 text-sm font-bold text-center py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-900 transition-colors shadow-sm">
                      Register Free
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}