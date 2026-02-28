'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';

const CITIES = ['Karachi','Lahore','Islamabad','Rawalpindi','Peshawar','Quetta','Faisalabad','Multan','Sialkot','Hyderabad'];

interface SearchBarProps {
  initialKeyword?: string;
  initialCity?: string;
  onSearch?: (keyword: string, city: string) => void;
  variant?: 'hero' | 'page';
}

export default function SearchBar({ initialKeyword = '', initialCity = '', onSearch, variant = 'hero' }: SearchBarProps) {
  const router  = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [city,    setCity   ] = useState(initialCity);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(keyword, city);
    } else {
      const params = new URLSearchParams();
      if (keyword) params.set('keyword', keyword);
      if (city)    params.set('city', city);
      router.push(`/jobs?${params.toString()}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const trendingSearches = ['Software Engineer','Accountant','HR Manager','Sales Executive','Data Analyst','Civil Engineer'];

  return (
    <div className="w-full">
      <div className={`flex items-center overflow-hidden ${
        variant === 'hero'
          ? 'bg-white rounded-2xl shadow-2xl shadow-black/25'
          : 'bg-white rounded-xl border-2 border-slate-200 focus-within:border-brand-400 shadow-sm'
      }`}>
        {/* Keyword */}
        <div className="flex items-center gap-2 flex-1 px-4">
          <Search className="w-5 h-5 text-brand-400 flex-shrink-0" />
          <input
            type="text" value={keyword}
            onChange={e => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Job title, skills, or keywords..."
            className="flex-1 py-4 text-base outline-none bg-transparent text-slate-800 placeholder:text-slate-400 font-manrope"
          />
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-slate-200 flex-shrink-0" />

        {/* City */}
        <div className="flex items-center gap-2 px-4 min-w-0">
          <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <select
            value={city} onChange={e => setCity(e.target.value)}
            className="py-4 text-sm outline-none bg-transparent text-slate-600 font-manrope cursor-pointer"
          >
            <option value="">All Cities</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Button */}
        <button onClick={handleSearch}
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-4 transition-colors whitespace-nowrap font-syne text-sm flex items-center gap-2">
          <Search className="w-4 h-4" /> Find Jobs
        </button>
      </div>

      {/* Trending tags (hero only) */}
      {variant === 'hero' && (
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="text-white/50 text-xs font-medium">Trending:</span>
          {trendingSearches.map(term => (
            <button key={term} onClick={() => { setKeyword(term); handleSearch(); }}
              className="text-xs text-white/75 hover:text-white border border-white/20 hover:border-white/40 bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-all font-medium">
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
