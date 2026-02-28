'use client';
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/jobs/SearchBar';
import JobCard from '@/components/jobs/JobCard';
import JobFilters, { FilterState } from '@/components/jobs/JobFilters';
import { SlidersHorizontal, Loader2, ChevronLeft, ChevronRight, LayoutGrid, List } from 'lucide-react';

const EMPTY_FILTERS: FilterState = {
  industry: '', jobType: '', workMode: '', experienceMin: '',
  educationLevel: '', salaryMin: '', salaryMax: '', isFeatured: false,
};

interface PaginationData {
  total: number; page: number; limit: number; totalPages: number;
}

function JobsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [paging, setPaging] = useState<PaginationData>({ total: 0, page: 1, limit: 12, totalPages: 0 });
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [page, setPage] = useState(1);

  const activeFilterCount = Object.entries(filters).filter(([k, v]) => k !== 'isFeatured' && v !== '' && v !== false).length;

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = { page: String(page), limit: '12', sortBy };
      if (keyword) params.keyword = keyword;
      if (city) params.city = city;
      if (filters.industry) params.industry = filters.industry;
      if (filters.jobType) params.jobType = filters.jobType;
      if (filters.workMode) params.workMode = filters.workMode;
      if (filters.experienceMin) params.experienceMin = filters.experienceMin;
      if (filters.educationLevel) params.educationLevel = filters.educationLevel;
      if (filters.salaryMin) params.salaryMin = filters.salaryMin;
      if (filters.salaryMax) params.salaryMax = filters.salaryMax;

      const res = await axios.get('/api/jobs/search', { params });
      const { data, pagination } = res.data.data;
      setJobs(data || []);
      setPaging(pagination || { total: 0, page: 1, limit: 12, totalPages: 0 });
    } catch (err) {
      console.error(err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [keyword, city, filters, sortBy, page]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleSearch = (kw: string, ct: string) => {
    setKeyword(kw);
    setCity(ct);
    setPage(1);
    const p = new URLSearchParams();
    if (kw) p.set('keyword', kw);
    if (ct) p.set('city', ct);
    router.push(`/jobs?${p.toString()}`);
  };

  const clearFilters = () => { setFilters(EMPTY_FILTERS); setPage(1); };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        {/* Search Hero Bar */}
        <div className="bg-brand-deep pt-20 pb-8">
          <div className="page-container">
            <p className="text-white/50 text-sm font-medium mb-3">🔍 Search Jobs</p>
            <h1 className="font-syne font-extrabold text-2xl md:text-3xl text-white mb-5">
              Find Your Perfect Role
            </h1>
            <SearchBar variant="page" initialKeyword={keyword} initialCity={city} onSearch={handleSearch} />
          </div>
        </div>

        <div className="page-container py-8">
          <div className="flex gap-6">
            {/* Sidebar Filters — desktop */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <JobFilters filters={filters} onChange={f => { setFilters(f); setPage(1); }}
                onClear={clearFilters} activeCount={activeFilterCount} />
            </div>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Results header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="font-syne font-bold text-brand-deep text-lg">
                    {loading ? 'Searching...' : `${paging.total.toLocaleString()} Jobs Found`}
                  </h2>
                  {(keyword || city) && (
                    <p className="text-sm text-slate-500 mt-0.5">
                      {keyword && <span>Results for <strong>&ldquo;{keyword}&rdquo;</strong></span>}
                      {city && <span> in <strong>{city}</strong></span>}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden btn-secondary text-sm py-2 px-3 flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                  </button>
                  <select value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }}
                    className="text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none bg-white text-slate-600">
                    <option value="createdAt">Newest First</option>
                    <option value="salaryMax">Highest Salary</option>
                    <option value="totalApplicants">Most Applied</option>
                  </select>
                </div>
              </div>

              {/* Mobile filters */}
              {showFilters && (
                <div className="lg:hidden mb-5">
                  <JobFilters filters={filters} onChange={f => { setFilters(f); setPage(1); }}
                    onClear={clearFilters} activeCount={activeFilterCount} />
                </div>
              )}

              {/* Jobs grid */}
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
                </div>
              ) : jobs.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="font-syne font-bold text-brand-deep text-xl mb-2">No jobs found</h3>
                  <p className="text-slate-500 text-sm mb-5">Try different keywords or clear your filters</p>
                  <button onClick={clearFilters} className="btn-secondary text-sm">Clear Filters</button>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {jobs.map((job: any) => <JobCard key={job._id} job={job} />)}
                  </div>

                  {/* Pagination */}
                  {paging.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {Array.from({ length: Math.min(7, paging.totalPages) }, (_, i) => {
                        const p = i + 1;
                        return (
                          <button key={p} onClick={() => setPage(p)}
                            className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${p === page ? 'bg-brand-600 text-white' : 'border border-slate-200 hover:bg-slate-100 text-slate-600'
                              }`}>{p}</button>
                        );
                      })}
                      {paging.totalPages > 7 && <span className="text-slate-400">...</span>}
                      <button onClick={() => setPage(p => Math.min(paging.totalPages, p + 1))} disabled={page === paging.totalPages}
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { Suspense } from 'react';

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div>}>
      <JobsContent />
    </Suspense>
  );
}
