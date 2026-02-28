'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Target, Mic, TrendingUp, DollarSign, Scale, ChevronRight, MapPin, Phone, MessageCircle, Mail, Clock, Facebook, Instagram, Linkedin, Youtube, Send } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

// ─── SERVICES ───────────────────────────────────────────────────
const services = [
  { icon: Target, color: 'bg-blue-50 text-blue-600', title: 'Job Placements', desc: 'Precision matching across 30+ industries with Pakistan\'s top employers. We verify every opportunity so you only see quality jobs.' },
  { icon: Mic, color: 'bg-purple-50 text-purple-600', title: 'Interview Preparation', desc: 'One-on-one mock interviews, industry-specific coaching, and proven scripts. Walk in confident, walk out with an offer.' },
  { icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', title: 'Skill Training & Development', desc: 'Practical workshops in leadership, digital tools, and technical skills. Earn certifications that get employers\' attention.' },
  { icon: DollarSign, color: 'bg-amber-50 text-amber-600', title: 'Payroll Management', desc: 'End-to-end payroll processing, salary structuring, and tax management. Accurate, compliant, and on-time — always.' },
  { icon: Scale, color: 'bg-red-50 text-red-600', title: 'Statutory Compliances', desc: 'EOBI, PESSI, Social Security, SESSI — we handle all labor law requirements so you can focus on growing your business.' },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-tag">What We Offer</p>
          <h2 className="section-heading mb-3">Complete Career Solutions</h2>
          <p className="text-slate-500">Five specialized services designed to accelerate your career at every stage of your professional journey.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="group card hover:shadow-lg hover:border-brand-100 transition-all duration-300 p-6 cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-syne font-bold text-brand-deep text-lg mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-brand-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            );
          })}

          {/* CTA card */}
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 text-white flex flex-col justify-between">
            <div>
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="font-syne font-bold text-xl mb-2">Ready to Start?</h3>
              <p className="text-blue-200 text-sm leading-relaxed">Get a free career consultation when you create your account today.</p>
            </div>
            <Link href="/auth/register" className="mt-6 inline-flex items-center gap-2 bg-accent hover:bg-amber-400 text-brand-deep font-bold text-sm px-5 py-3 rounded-xl transition-colors">
              Register Free <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default ServicesSection;

// ─── REVIEWS ────────────────────────────────────────────────────
const reviews = [
  { name: 'Ali Hassan', role: 'Frontend Dev', company: 'Systems Limited', stars: 5, text: 'Found my dream job in 3 weeks. The team was incredibly helpful and really understood what I was looking for.' },
  { name: 'Dr. Sara Malik', role: 'Medical Officer', company: 'Shifa Hospital', stars: 5, text: 'Professional, caring, and efficient. I had 3 interview offers within days of creating my profile.' },
  { name: 'Usman Tariq', role: 'Finance Manager', company: 'MCB Bank', stars: 5, text: 'The interview coaching session was a game-changer. Walked in confident and walked out with an offer.' },
  { name: 'Ayesha Raza', role: 'Senior Teacher', company: 'LGS Schools', stars: 5, text: 'Genuine people who actually care about your career. Got hired in 2 weeks. Highly recommend!' },
  { name: 'Babar Iqbal', role: 'Project Engineer', company: 'Nespak', stars: 5, text: 'Their industry connections are impressive. Got placed at exactly the company I wanted to work for.' },
  { name: 'Hina Khalid', role: 'UX Designer', company: 'NetSol Technologies', stars: 5, text: 'The skill training workshops helped me update my portfolio and present myself much better to employers.' },
  { name: 'Kamran Mirza', role: 'Data Analyst', company: 'Habib Bank Limited', stars: 5, text: 'From resume review to final offer — they guided me every single step. Cannot thank them enough!' },
];

const emojis = ['👨‍💻', '👩‍⚕️', '👨‍💼', '👩‍🏫', '👨‍🔧', '👩‍💻', '👨‍🎓'];

export function ReviewsSection() {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="page-container mb-10">
        <div className="text-center">
          <p className="section-tag">Success Stories</p>
          <h2 className="section-heading mb-3">Real People. Real Results.</h2>
          <p className="text-slate-500">We&apos;re proud of every placement. Here&apos;s what our candidates say.</p>
        </div>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 animate-review-scroll w-max">
          {[...reviews, ...reviews].map((r, i) => (
            <div key={i} className="w-72 card p-5 flex-shrink-0">
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {'★'.repeat(r.stars).split('').map((s, j) => <span key={j} className="text-base">{s}</span>)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4 italic">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-50 flex items-center justify-center text-lg flex-shrink-0">
                  {emojis[i % emojis.length]}
                </div>
                <div>
                  <div className="font-bold text-brand-deep text-sm">{r.name}</div>
                  <div className="text-xs text-slate-400">{r.role} · {r.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ────────────────────────────────────────────────────
export function ContactSection() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', service: 'Job Placement', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/contact', form);
      toast.success('Message sent! We\'ll be in touch within 24 hours.');
      setForm({ firstName: '', lastName: '', email: '', phone: '', service: 'Job Placement', message: '' });
    } catch {
      toast.error('Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

      Contactsection · TSX
      Copy

      {/* Map + Contact info */}
      <section className="relative py-24 bg-brand-deep overflow-hidden" id="contact">
        {/* Background decorative blobs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-brand-600/10 blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-yellow-500/5 blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />
        {/* Dot grid overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='16' cy='16' r='1.2' fill='white'/%3E%3C/svg%3E\")" }} />

        <div className="page-container relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-yellow-400 mb-3">
              <span className="w-6 h-px bg-yellow-400/50" />
              Get In Touch
              <span className="w-6 h-px bg-yellow-400/50" />
            </span>
            <h2 className="font-syne font-extrabold text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
              Visit Our <span className="text-gradient">Office</span>
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base max-w-md mx-auto">
              We&apos;re here Mon–Sat. Walk in or book an appointment — we&apos;d love to meet you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">

            {/* ── Left: Contact Cards ── */}
            <div className="flex flex-col gap-3">

              {/* Top row — Phone + WhatsApp */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { Icon: Phone, label: 'Call Us', value: '+91 7986500177', href: 'tel:+917986500177', accent: 'from-brand-500/20 to-brand-600/10', iconBg: 'bg-brand-500/20 text-brand-400' },
                  { Icon: MessageCircle, label: 'WhatsApp', value: '+91 7986500177', href: 'https://wa.me/917986500177', accent: 'from-emerald-500/20 to-emerald-600/10', iconBg: 'bg-emerald-500/20 text-emerald-400' },
                ].map(({ Icon, label, value, href, accent, iconBg }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={`group relative flex flex-col gap-3 p-4 rounded-2xl bg-gradient-to-br ${accent} border border-white/8 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 overflow-hidden`}>
                    <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">{label}</div>
                      <div className="text-white font-bold text-sm">{value}</div>
                    </div>
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-3 h-3 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                  </a>
                ))}
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border border-white/8 hover:border-yellow-400/20 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">Address</div>
                  <div className="text-white font-semibold text-sm leading-relaxed">
                    Near 22 No. Fatak, Opposite Khalsa College Women,<br className="hidden sm:block" /> Amritsar, Punjab 143002
                  </div>
                </div>
              </div>

              {/* Email + Hours */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { Icon: Mail, label: 'Email', value: 'asingh13134477@gmail.com', href: 'mailto:asingh13134477@gmail.com', iconBg: 'bg-purple-500/20 text-purple-400', accent: 'from-purple-500/15 to-purple-600/5' },
                  { Icon: Clock, label: 'Hours', value: 'Mon–Sat · 9AM – 6PM', href: null, iconBg: 'bg-sky-500/20 text-sky-400', accent: 'from-sky-500/15 to-sky-600/5' },
                ].map(({ Icon, label, value, href, iconBg, accent }) => {
                  const Wrapper = href ? 'a' : 'div';
                  const props = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};
                  return (
                    <Wrapper key={label} {...props}
                      className={`flex flex-col gap-3 p-4 rounded-2xl bg-gradient-to-br ${accent} border border-white/8 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5`}>
                      <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">{label}</div>
                        <div className="text-white font-semibold text-sm leading-snug break-all">{value}</div>
                      </div>
                    </Wrapper>
                  );
                })}
              </div>

              {/* Social row */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[10px] text-slate-600 uppercase tracking-widest mr-1">Follow</span>
                {[
                  { I: Facebook, h: '#', label: 'Facebook', hover: 'hover:bg-blue-600 hover:border-blue-500' },
                  { I: Instagram, h: '#', label: 'Instagram', hover: 'hover:bg-gradient-to-br hover:from-pink-500 hover:to-orange-400 hover:border-pink-400' },
                  { I: Linkedin, h: '#', label: 'LinkedIn', hover: 'hover:bg-sky-600 hover:border-sky-500' },
                  { I: MessageCircle, h: '#', label: 'WhatsApp', hover: 'hover:bg-emerald-600 hover:border-emerald-500' },
                  { I: Youtube, h: '#', label: 'YouTube', hover: 'hover:bg-red-600 hover:border-red-500' },
                ].map(({ I, h, label, hover }) => (
                  <a key={label} href={h} aria-label={label}
                    className={`w-9 h-9 rounded-xl border border-white/10 bg-white/5 ${hover} flex items-center justify-center transition-all duration-200 text-white/60 hover:text-white hover:-translate-y-0.5`}>
                    <I className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Right: Map ── */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 min-h-[380px] lg:min-h-0">
              {/* Gradient top overlay for blending */}
              <div className="absolute top-0 inset-x-0 h-6 bg-gradient-to-b from-brand-deep/60 to-transparent z-10 pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-brand-deep/60 to-transparent z-10 pointer-events-none" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4659.4231595825995!2d74.84126830544284!3d31.629135226698924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391964ce25f4bfad%3A0x1ba351550a0a02be!2s22%20NO%2C%2014%2C%20Phatak%20Rd%2C%20khalsa%20college%20Amritsar%2C%20Opposite%20To%20Khalsa%20College%20For%20Women%2C%20Guru%20Arjun%20Nagar%2C%20Joshipura%2C%20Amritsar%2C%20Punjab%20143002!5e1!3m2!1sen!2sin!4v1772267198415!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="absolute inset-0 w-full h-full grayscale contrast-[1.1] opacity-90"
                style={{ border: 0, minHeight: '380px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-slate-50" id="contact-form">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-tag">Get In Touch</p>
              <h2 className="section-heading mb-4">Let&apos;s Start<br />Your Journey</h2>
              <p className="text-slate-500 leading-relaxed mb-8">Whether you&apos;re a job seeker, employer, or just exploring — fill out the form and our team will respond within 24 hours.</p>
              {[
                { icon: '⚡', title: 'Quick Response', desc: 'We reply within 24 hours on business days' },
                { icon: '🔒', title: '100% Confidential', desc: 'Your information is safe with us' },
                { icon: '🎯', title: 'Free Consultation', desc: 'First session is always free' },
                { icon: '👥', title: 'Expert Team', desc: '12+ years of recruitment experience' },
              ].map(p => (
                <div key={p.title} className="flex items-start gap-4 mb-5">
                  <span className="text-2xl">{p.icon}</span>
                  <div><div className="font-bold text-brand-deep text-sm">{p.title}</div><div className="text-slate-500 text-sm">{p.desc}</div></div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="card p-8 space-y-4">
              <h3 className="font-syne font-bold text-xl text-brand-deep mb-2">Send Us a Message</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">First Name *</label><input className="input-field" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} placeholder="Ahmed" required /></div>
                <div><label className="label">Last Name *</label><input className="input-field" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} placeholder="Khan" required /></div>
              </div>
              <div><label className="label">Email *</label><input type="email" className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="ahmed@email.com" required /></div>
              <div><label className="label">Phone *</label><input type="tel" className="input-field" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+92 300 000 0000" required /></div>
              <div>
                <label className="label">Service</label>
                <select className="input-field" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                  {['Job Placement', 'Interview Preparation', 'Skill Training', 'Payroll Management', 'Statutory Compliances', 'General Enquiry'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label className="label">Message *</label><textarea rows={4} className="input-field resize-none" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us how we can help you..." required /></div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base disabled:opacity-60">
                {loading ? 'Sending...' : <><Send className="w-4 h-4" /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
