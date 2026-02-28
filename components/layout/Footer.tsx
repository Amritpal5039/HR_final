import Link from 'next/link';
import { Briefcase, MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-deep text-white">
      <div className="page-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="font-syne font-extrabold text-white text-base">
                The Placement <span className="text-brand-500">Hub</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Pakistan&apos;s trusted career consultancy. We connect talented professionals with leading employers through personalized placement, training, and HR services.
            </p>
            <div className="flex gap-2">
              {[
                { Icon: Facebook,   href: '#', label: 'Facebook'  },
                { Icon: Instagram,  href: '#', label: 'Instagram' },
                { Icon: Linkedin,   href: '#', label: 'LinkedIn'  },
                { Icon: MessageCircle, href: '#', label: 'WhatsApp' },
                { Icon: Youtube,    href: '#', label: 'YouTube'   },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 hover:bg-brand-600 hover:border-brand-600 flex items-center justify-center transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {['Job Placements','Interview Preparation','Skill Training & Development','Payroll Management','Statutory Compliances'].map(s => (
                <li key={s}><Link href="/#services" className="text-slate-400 hover:text-brand-400 text-sm transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/jobs',         label: 'Browse Jobs'    },
                { href: '/career-tips',  label: 'Career Tips'   },
                { href: '/resume-help',  label: 'Resume Help'   },
                { href: '/auth/register',label: 'Create Account' },
                { href: '/auth/login',   label: 'Sign In'       },
                { href: '/admin',        label: 'Admin Portal'  },
              ].map(({ href, label }) => (
                <li key={href}><Link href={href} className="text-slate-400 hover:text-brand-400 text-sm transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span>Office 4, 2nd Floor, Business Centre, Main Boulevard, Lahore</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="tel:+924211111111" className="hover:text-brand-400 transition-colors">+92 42 111 000 000</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <MessageCircle className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="https://wa.me/923000000000" className="hover:text-brand-400 transition-colors">+92 300 000 0000</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="mailto:info@theplacementhub.pk" className="hover:text-brand-400 transition-colors">info@theplacementhub.pk</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>Mon–Sat · 9:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="page-container py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <span>© {year} The Placement Hub. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-use"   className="hover:text-slate-300 transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
