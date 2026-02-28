import SearchBar from '@/components/jobs/SearchBar';

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1.5' fill='white'/%3E%3C/svg%3E\")" }} />

      <div className="page-container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm text-white/90 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6 animate-fade-down">
            <span className="text-accent">✦</span>
            Pakistan&apos;s Trusted Career Partner Since 2012
          </div>

          {/* Heading */}
          <h1 className="font-syne font-extrabold text-white text-5xl md:text-6xl lg:text-7xl leading-[1.06] mb-5 animate-fade-up">
            Launch Your Career
            <span className="block text-gradient">With Confidence</span>
          </h1>

          {/* Subheading */}
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up delay-100">
            Expert job placements, interview coaching, skill development, payroll management,
            and statutory compliance — everything your career needs under one roof.
          </p>

          {/* Search */}
          <div className="max-w-3xl mx-auto animate-fade-up delay-200">
            <SearchBar variant="hero" />
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-14 animate-fade-up delay-300">
            {[
              { num: '5,200+', label: 'Successful Placements' },
              { num: '850+',   label: 'Employer Partners', accent: true },
              { num: '98%',    label: 'Satisfaction Rate' },
              { num: '12+',    label: 'Years of Excellence' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className={`font-syne font-extrabold text-3xl ${s.accent ? 'text-accent' : 'text-white'}`}>{s.num}</div>
                <div className="text-white/45 text-xs uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
