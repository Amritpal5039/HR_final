import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Resume Help — The Placement Hub' };

const dos = [
  { tip: 'Quantify your achievements', detail: '"Increased sales by 35% in Q3 2024" beats "responsible for sales growth" every time.' },
  { tip: 'Tailor to each job', detail: 'Mirror keywords from the job description to pass ATS scanners used by most companies.' },
  { tip: 'Use a clean single-column layout', detail: 'Easy to scan and ATS-friendly. Fancy multi-column designs confuse parsing software.' },
  { tip: 'Lead with a strong 3-line summary', detail: 'Who you are + years of experience + your key value proposition for this role.' },
  { tip: 'Keep it 1–2 pages maximum', detail: 'Fresh graduates: 1 page. Experienced professionals: maximum 2 pages.' },
];
const donts = [
  { tip: 'Never include your photo', detail: 'In modern hiring, photos introduce bias and are not expected by professional recruiters.' },
  { tip: 'Avoid vague buzzwords', detail: '"Hardworking team player" means nothing. Back every claim with concrete evidence.' },
  { tip: 'No tables, graphics, or text boxes', detail: 'ATS software skips content inside these elements entirely.' },
  { tip: 'Never lie or exaggerate', detail: 'Background checks are standard. A discovered lie ends your candidacy immediately.' },
  { tip: 'Proofread before sending', detail: 'Spelling errors signal carelessness. Always have someone else review before applying.' },
];
const sections = [
  { num: '01', title: 'Contact Information', desc: 'Name, phone, professional email, city, LinkedIn. Skip the full home address.', example: 'Ahmed Khan · Lahore · +92 300 000 0000 · ahmed@email.com' },
  { num: '02', title: 'Professional Summary', desc: '2–3 sentences: who you are, years of experience, key strength, and what you want next.', example: '"Results-driven Software Engineer with 5 years building scalable web apps. Specializing in React and Node.js."' },
  { num: '03', title: 'Work Experience', desc: 'Reverse chronological. Job title, company, dates, location. 3–5 bullets per role with action verbs + results.', example: '"Led migration from PHP to React, reducing load time by 60% and improving retention by 22%."' },
  { num: '04', title: 'Education', desc: 'Degree, institution, graduation year, GPA (if above 3.0/4.0). Add coursework only if you\'re a fresh grad.', example: 'BS Computer Science · FAST-NUCES Lahore · 2022 · CGPA: 3.6/4.0' },
  { num: '05', title: 'Skills', desc: 'List technical and soft skills. 8–12 items max — be selective.', example: 'Technical: Python, SQL, Power BI · Professional: Team Leadership, Client Management' },
  { num: '06', title: 'Certifications', desc: 'Include issuing body and year. PMP, CPA, Google/Microsoft certs carry real weight.', example: 'Project Management Professional (PMP) · PMI · 2023' },
];

export default function ResumeHelpPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <div className="hero-gradient py-20 px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">✦ Free Resume Guide</div>
          <h1 className="font-syne font-extrabold text-white text-4xl md:text-5xl mb-4">Build a Resume That Gets You Hired</h1>
          <p className="text-white/60 max-w-xl mx-auto mb-8">Expert tips, before/after examples, ATS optimization, and section guides used by 5,000+ candidates placed by The Placement Hub.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href="#sections" className="bg-accent text-brand-deep font-bold px-6 py-3 rounded-xl hover:bg-amber-400 transition-colors">View Section Guide →</a>
            <a href="/#contact-form" className="bg-white/10 border border-white/20 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors">Book Resume Review</a>
          </div>
        </div>

        {/* Dos & Donts */}
        <section className="py-16 bg-slate-50">
          <div className="page-container">
            <div className="text-center mb-10">
              <p className="section-tag">Resume Fundamentals</p>
              <h2 className="section-heading">The Essential Do&apos;s &amp; Don&apos;ts</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6" style={{ borderTop: '4px solid #22c55e' }}>
                <h3 className="font-syne font-bold text-emerald-700 text-lg mb-5">✅ Do These Things</h3>
                {dos.map((d, i) => (
                  <div key={i} className="flex items-start gap-3 mb-4 bg-emerald-50 rounded-xl p-3">
                    <span className="text-emerald-500 font-extrabold flex-shrink-0 mt-0.5">✓</span>
                    <div><div className="font-bold text-sm text-slate-800">{d.tip}</div><div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{d.detail}</div></div>
                  </div>
                ))}
              </div>
              <div className="card p-6" style={{ borderTop: '4px solid #ef4444' }}>
                <h3 className="font-syne font-bold text-red-600 text-lg mb-5">❌ Avoid These Mistakes</h3>
                {donts.map((d, i) => (
                  <div key={i} className="flex items-start gap-3 mb-4 bg-red-50 rounded-xl p-3">
                    <span className="text-red-500 font-extrabold flex-shrink-0 mt-0.5">✗</span>
                    <div><div className="font-bold text-sm text-slate-800">{d.tip}</div><div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{d.detail}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sections Guide */}
        <section className="py-16 bg-white" id="sections">
          <div className="page-container">
            <div className="text-center mb-10">
              <p className="section-tag">What to Include</p>
              <h2 className="section-heading">Building Each Section Right</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sections.map(s => (
                <div key={s.num} className="card p-5 hover:border-brand-200 hover:shadow-md transition-all">
                  <div className="font-syne font-extrabold text-3xl text-brand-50 text-brand-200 mb-1">{s.num}</div>
                  <h3 className="font-syne font-bold text-brand-deep text-base mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{s.desc}</p>
                  <div className="bg-brand-50 rounded-lg p-3 text-xs text-brand-600 italic leading-relaxed">{s.example}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before / After */}
        <section className="py-16 bg-brand-deep">
          <div className="page-container">
            <div className="text-center mb-10">
              <h2 className="font-syne font-extrabold text-white text-3xl">See the Difference</h2>
              <p className="text-slate-400 mt-2">Same experience, completely different impact. This is how wording changes everything.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
              <div className="bg-red-900/30 border border-red-500/30 rounded-2xl p-5">
                <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-4">❌ Before (Weak)</div>
                <div className="space-y-3 text-white/60 text-sm leading-relaxed">
                  <p className="line-through opacity-60">Responsible for managing the sales team and handling customer complaints.</p>
                  <p className="line-through opacity-60">Helped with company social media accounts and posting content.</p>
                  <p className="line-through opacity-60">Was involved in training new employees.</p>
                </div>
              </div>
              <div className="bg-emerald-900/30 border border-emerald-500/30 rounded-2xl p-5">
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">✅ After (Strong)</div>
                <div className="space-y-3 text-white/85 text-sm leading-relaxed">
                  <p><span className="bg-emerald-500/20 text-emerald-300 px-1 rounded">Led</span> a team of 8 associates, growing quarterly revenue by PKR 4.2M (+38%) in FY2024.</p>
                  <p><span className="bg-emerald-500/20 text-emerald-300 px-1 rounded">Grew</span> company Instagram from 2K to <span className="bg-emerald-500/20 text-emerald-300 px-1 rounded">28K followers</span> in 6 months.</p>
                  <p><span className="bg-emerald-500/20 text-emerald-300 px-1 rounded">Onboarded 15+ new hires,</span> cutting ramp-up time from 6 to 3 weeks.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-brand-600 py-14 text-center text-white">
          <h2 className="font-syne font-extrabold text-3xl mb-3">Want Expert Eyes on Your Resume?</h2>
          <p className="text-white/60 mb-6">Our consultants provide personalized feedback — free with every registration.</p>
          <a href="/auth/register" className="bg-accent text-brand-deep font-bold px-8 py-3.5 rounded-xl text-base hover:bg-amber-400 transition-colors">Register &amp; Get Free Resume Review →</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
