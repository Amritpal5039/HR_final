import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Career Tips — The Placement Hub' };
const articles = [
  { tag: 'Interviews',    emoji: '🤝', title: '10 Interview Questions Every Employer Asks in Pakistan', excerpt: 'Prepare confidently for the most common HR and technical interview questions across all major industries.', time: '8 min read' },
  { tag: 'Salary',        emoji: '💰', title: 'How to Negotiate Your Salary Without Losing the Offer', excerpt: 'A step-by-step negotiation script with real examples from Pakistani employers across banking, tech, and more.', time: '6 min read' },
  { tag: 'Fresh Graduate',emoji: '🎓', title: 'Your First Job After University: A Complete Action Plan', excerpt: 'From your final semester to your first paycheck — a realistic roadmap for fresh graduates entering the market.', time: '10 min read' },
  { tag: 'Career Switch', emoji: '🔄', title: "Switching Careers at 30, 40, or 50: It's Not Too Late", excerpt: 'Real stories and practical steps from professionals who successfully changed industries and thrived.', time: '9 min read' },
  { tag: 'LinkedIn',      emoji: '🌐', title: 'LinkedIn Optimization: Get Headhunted Without Applying', excerpt: "Recruiters search LinkedIn every day. Here's how to ensure they find and contact you first.", time: '7 min read' },
  { tag: 'Leadership',    emoji: '👑', title: 'How to Move From Contributor to Manager in 2 Years', excerpt: 'The skills, behaviors, and conversations that accelerate your path to leadership faster.', time: '11 min read' },
];
export default function CareerTipsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="hero-gradient py-20 px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">✦ Career Resources</div>
          <h1 className="font-syne font-extrabold text-white text-4xl md:text-5xl mb-4">Career Tips to Get Ahead</h1>
          <p className="text-white/60 max-w-xl mx-auto">Expert guidance and actionable advice to navigate your career journey with confidence.</p>
        </div>
        <section className="page-container py-16">
          {/* Featured */}
          <div className="card mb-10 overflow-hidden grid md:grid-cols-2">
            <div className="bg-brand-50 h-48 md:h-auto flex items-center justify-center text-7xl">🎯</div>
            <div className="p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">Featured · Job Search</span>
              <h2 className="font-syne font-extrabold text-brand-deep text-xl md:text-2xl mt-4 mb-3 leading-tight">The Complete 2025 Job Search Playbook for Pakistan</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">A comprehensive guide covering everything from crafting the perfect application to following up after interviews — proven steps that helped 5,000+ candidates succeed.</p>
              <div className="flex items-center gap-4 text-xs text-slate-400 mb-5">
                <span>📅 January 2025</span><span>⏱ 12 min read</span><span>👁 8,420 views</span>
              </div>
              <a href="#" className="btn-primary text-sm">Read Full Guide →</a>
            </div>
          </div>
          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map(a => (
              <div key={a.title} className="card hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group overflow-hidden">
                <div className="h-36 bg-brand-50 flex items-center justify-center text-5xl group-hover:bg-brand-100 transition-colors">{a.emoji}</div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">{a.tag}</span>
                  <h3 className="font-syne font-bold text-brand-deep text-base mt-3 mb-2 leading-snug group-hover:text-brand-600 transition-colors">{a.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{a.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">{a.time}</span>
                    <span className="text-brand-600 font-bold text-sm">Read →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <div className="bg-brand-600 py-16 text-center text-white">
          <h2 className="font-syne font-extrabold text-3xl mb-3">📬 Get Career Tips in Your Inbox</h2>
          <p className="text-white/60 mb-6">Weekly insights and job alerts every Tuesday morning.</p>
          <div className="flex gap-3 max-w-sm mx-auto px-4">
            <input className="flex-1 px-4 py-3 rounded-xl text-slate-800 text-sm outline-none font-manrope" placeholder="your@email.com" />
            <button className="bg-accent text-brand-deep font-bold px-5 py-3 rounded-xl text-sm hover:bg-amber-400 transition-colors whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
