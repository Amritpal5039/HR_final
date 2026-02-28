import SearchBar from '@/components/jobs/SearchBar';

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] lg:w-[600px] lg:h-[600px] rounded-full bg-brand-500/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[150px] h-[150px] sm:w-[250px] sm:h-[250px] lg:w-[400px] lg:h-[400px] rounded-full bg-accent/5 blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1.5' fill='white'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="w-full max-w-4xl mx-auto relative z-10 py-12 sm:py-16 md:py-20 px-5 sm:px-6 lg:px-8">
        <div className="text-center w-full">

          {/* Heading — clamp() scales fluidly with viewport width, no overflow */}
          <h1
            className="font-syne font-extrabold text-white leading-[1.15] mb-6 sm:mb-8 animate-fade-up"
            style={{ fontSize: 'clamp(1.75rem, 8vw, 3.75rem)' }}
          >
            Launch Your Career
            <span className="block text-gradient mt-1">With Confidence</span>
          </h1>

          {/* Search Bar */}
          <div className="w-full mb-8 sm:mb-10 animate-fade-up delay-100">
            <SearchBar variant="hero" />
          </div>

          {/* Subheading */}
          <p className="text-white/60 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 animate-fade-up delay-200">
            Expert job placements, interview coaching, skill development, payroll management,
            and statutory compliance — everything your career needs under one roof.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 sm:gap-8 lg:gap-10 mt-8 sm:mt-10 animate-fade-up delay-300">
            {[
              { num: '5,200+', label: 'Successful Placements' },
              { num: '850+', label: 'Employer Partners', accent: true },
              { num: '98%', label: 'Satisfaction Rate' },
              { num: '12+', label: 'Years of Excellence' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className={`font-syne font-extrabold text-xl sm:text-2xl md:text-3xl ${
                    s.accent ? 'text-accent' : 'text-white'
                  }`}
                >
                  {s.num}
                </div>
                <div className="text-white/45 text-[10px] sm:text-xs uppercase tracking-wider mt-1.5 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
