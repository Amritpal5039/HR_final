'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Target, Mic, TrendingUp, DollarSign, Scale, ChevronRight, MapPin, Phone, MessageCircle, Mail, Clock, Facebook, Instagram, Linkedin, Youtube, Send } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

// ─── SERVICES ───────────────────────────────────────────────────
const services = [
  { icon: Target,   color: 'bg-blue-50 text-blue-600',  title: 'Job Placements', desc: 'Precision matching across 30+ industries with Pakistan\'s top employers. We verify every opportunity so you only see quality jobs.' },
  { icon: Mic,      color: 'bg-purple-50 text-purple-600', title: 'Interview Preparation', desc: 'One-on-one mock interviews, industry-specific coaching, and proven scripts. Walk in confident, walk out with an offer.' },
  { icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', title: 'Skill Training & Development', desc: 'Practical workshops in leadership, digital tools, and technical skills. Earn certifications that get employers\' attention.' },
  { icon: DollarSign, color: 'bg-amber-50 text-amber-600', title: 'Payroll Management', desc: 'End-to-end payroll processing, salary structuring, and tax management. Accurate, compliant, and on-time — always.' },
  { icon: Scale,    color: 'bg-red-50 text-red-600',    title: 'Statutory Compliances', desc: 'EOBI, PESSI, Social Security, SESSI — we handle all labor law requirements so you can focus on growing your business.' },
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
  { name: 'Ali Hassan',    role: 'Frontend Dev',     company: 'Systems Limited',   stars: 5, text: 'Found my dream job in 3 weeks. The team was incredibly helpful and really understood what I was looking for.' },
  { name: 'Dr. Sara Malik',role: 'Medical Officer',  company: 'Shifa Hospital',    stars: 5, text: 'Professional, caring, and efficient. I had 3 interview offers within days of creating my profile.' },
  { name: 'Usman Tariq',   role: 'Finance Manager',  company: 'MCB Bank',          stars: 5, text: 'The interview coaching session was a game-changer. Walked in confident and walked out with an offer.' },
  { name: 'Ayesha Raza',   role: 'Senior Teacher',   company: 'LGS Schools',       stars: 5, text: 'Genuine people who actually care about your career. Got hired in 2 weeks. Highly recommend!' },
  { name: 'Babar Iqbal',   role: 'Project Engineer', company: 'Nespak',            stars: 5, text: 'Their industry connections are impressive. Got placed at exactly the company I wanted to work for.' },
  { name: 'Hina Khalid',   role: 'UX Designer',      company: 'NetSol Technologies',stars: 5, text: 'The skill training workshops helped me update my portfolio and present myself much better to employers.' },
  { name: 'Kamran Mirza',  role: 'Data Analyst',     company: 'Habib Bank Limited', stars: 5, text: 'From resume review to final offer — they guided me every single step. Cannot thank them enough!' },
];

const emojis = ['👨‍💻','👩‍⚕️','👨‍💼','👩‍🏫','👨‍🔧','👩‍💻','👨‍🎓'];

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
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', service:'Job Placement', message:'' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/contact', form);
      toast.success('Message sent! We\'ll be in touch within 24 hours.');
      setForm({ firstName:'', lastName:'', email:'', phone:'', service:'Job Placement', message:'' });
    } catch {
      toast.error('Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Map + Contact info */}
      <section className="py-20 bg-brand-deep text-white" id="contact">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-2">Find Us</p>
              <h2 className="font-syne font-extrabold text-3xl md:text-4xl text-white mb-3">Visit Our Office</h2>
              <p className="text-slate-400 mb-8">We&apos;re here Mon–Sat. Walk in or book an appointment — we&apos;d love to meet you.</p>

              <div className="space-y-3">
                {[
                  { Icon: MapPin,         label: 'Address',        value: 'Office 4, 2nd Floor, Business Centre, Main Boulevard, Lahore' },
                  { Icon: Phone,          label: 'Phone',          value: '+92 42 111 000 000' },
                  { Icon: MessageCircle,  label: 'WhatsApp',       value: '+92 300 000 0000' },
                  { Icon: Mail,           label: 'Email',          value: 'info@theplacementhub.pk' },
                  { Icon: Clock,          label: 'Hours',          value: 'Monday–Saturday · 9:00 AM – 6:00 PM' },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                    <Icon className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
                      <div className="text-white/85 font-medium text-sm">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-6">
                {[{ I: Facebook, h: '#' },{ I: Instagram, h: '#' },{ I: Linkedin, h: '#' },{ I: MessageCircle, h: '#' },{ I: Youtube, h: '#' }].map(({ I, h }, i) => (
                  <a key={i} href={h} className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 hover:bg-brand-600 hover:border-brand-500 flex items-center justify-center transition-all">
                    <I className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="h-80 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-slate-500 gap-2">
              <span className="text-5xl">🗺️</span>
              <p className="text-sm">Google Maps Embed</p>
              <p className="text-xs text-center px-6 opacity-60">
                Replace with: &lt;iframe src=&quot;https://maps.google.com/maps?q=...&quot; /&gt;
              </p>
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
                { icon: '⚡', title: 'Quick Response',    desc: 'We reply within 24 hours on business days' },
                { icon: '🔒', title: '100% Confidential', desc: 'Your information is safe with us' },
                { icon: '🎯', title: 'Free Consultation', desc: 'First session is always free' },
                { icon: '👥', title: 'Expert Team',       desc: '12+ years of recruitment experience' },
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
                <div><label className="label">First Name *</label><input className="input-field" value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} placeholder="Ahmed" required /></div>
                <div><label className="label">Last Name *</label><input className="input-field" value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} placeholder="Khan" required /></div>
              </div>
              <div><label className="label">Email *</label><input type="email" className="input-field" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="ahmed@email.com" required /></div>
              <div><label className="label">Phone *</label><input type="tel" className="input-field" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+92 300 000 0000" required /></div>
              <div>
                <label className="label">Service</label>
                <select className="input-field" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                  {['Job Placement','Interview Preparation','Skill Training','Payroll Management','Statutory Compliances','General Enquiry'].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label className="label">Message *</label><textarea rows={4} className="input-field resize-none" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us how we can help you..." required /></div>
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
