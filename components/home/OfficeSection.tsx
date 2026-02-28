import { CheckCircle, Users } from 'lucide-react';

export default function OfficeSection() {
  return (
    <section className="py-20 bg-slate-50" id="about">
      <div className="page-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photos */}
          <div className="relative h-[520px]">
            {/* Main office photo */}
            <div className="absolute top-0 left-0 w-3/4 h-[360px] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-700 to-brand-900 shadow-2xl shadow-brand-900/30">
              <div className="w-full h-full flex flex-col items-center justify-center text-white/40 gap-3">
                <span className="text-6xl">🏢</span>
                <span className="text-sm font-medium">Office Photo</span>
                <span className="text-xs opacity-60">Replace with actual office photo in /public/images/office.jpg</span>
              </div>
              {/* Would be: <Image src="/images/office.jpg" fill className="object-cover" alt="The Placement Hub Office" /> */}
            </div>

            {/* Owner photo */}
            <div className="absolute bottom-0 right-0 w-[52%] h-[240px] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-gradient-to-br from-accent/80 to-amber-600">
              <div className="w-full h-full flex flex-col items-center justify-center text-white/60 gap-2">
                <span className="text-5xl">👤</span>
                <span className="text-xs font-medium text-center px-2">Owner / Director Photo<br/>/public/images/owner.jpg</span>
              </div>
              {/* <Image src="/images/owner.jpg" fill className="object-cover" alt="Owner" /> */}
            </div>

            {/* Floating status badge */}
            <div className="absolute top-5 right-0 translate-x-1 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2.5 border border-slate-100">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-slow" />
              <span className="text-xs font-bold text-slate-700 whitespace-nowrap">Actively Placing Candidates</span>
            </div>

            {/* Experience badge */}
            <div className="absolute bottom-28 left-0 -translate-x-3 bg-brand-600 rounded-2xl px-4 py-3 shadow-xl text-white">
              <div className="font-syne font-extrabold text-2xl leading-none">12+</div>
              <div className="text-brand-200 text-xs mt-0.5">Years Experience</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="section-tag">Who We Are</p>
            <h2 className="section-heading mb-4">
              Where Great<br />Careers Begin
            </h2>

            {/* Owner card */}
            <div className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-slate-100 shadow-sm mb-6">
              <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center text-2xl flex-shrink-0">
                👤
              </div>
              <div>
                <div className="font-bold text-brand-deep">[Owner Name]</div>
                <div className="text-sm text-slate-500">Founder & Managing Director</div>
                <div className="text-xs text-brand-600 font-semibold mt-0.5">The Placement Hub, Lahore</div>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-4 text-sm">
              With over a decade of experience in HR consulting and recruitment, The Placement Hub
              has helped thousands of professionals find rewarding careers. We believe every individual
              deserves the opportunity to grow — and we make that happen through personalized guidance,
              industry connections, and world-class training programs.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6 text-sm">
              From fresh graduates to senior executives, we&apos;ve successfully placed candidates across
              banking, technology, healthcare, engineering, and more.
            </p>

            {/* Services quick list */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {['Job Placements','Interview Preparation','Skill Training','Payroll Management','Statutory Compliances','Free Consultation'].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-brand-500 flex-shrink-0" />
                  <span>{s}</span>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2">
              {['✓ SECP Registered','✓ ISO Certified','✓ Member FPCCI','✓ 12+ Years Active'].map(c => (
                <span key={c} className="text-xs font-bold bg-brand-50 text-brand-700 px-3 py-1.5 rounded-lg border border-brand-100">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
