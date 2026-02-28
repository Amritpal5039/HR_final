'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Faisalabad', 'Multan', 'Sialkot', 'Hyderabad'];

interface SearchBarProps {
  initialKeyword?: string;
  initialCity?: string;
  onSearch?: (keyword: string, city: string) => void;
  variant?: 'hero' | 'page';
}

export default function SearchBar({ initialKeyword = '', initialCity = '', onSearch, variant = 'hero' }: SearchBarProps) {
  const router = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [city, setCity] = useState(initialCity);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(keyword, city);
    } else {
      const params = new URLSearchParams();
      if (keyword) params.set('keyword', keyword);
      if (city) params.set('city', city);
      router.push(`/jobs?${params.toString()}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const trendingSearches = ['Software Engineer', 'Accountant', 'HR Manager', 'Sales Executive', 'Data Analyst', 'Civil Engineer'];

  return (
    <div className="w-full">
      <div className={`flex flex-col md:flex-row items-center overflow-hidden transition-all duration-300 ${variant === 'hero'
        ? 'bg-white/10 backdrop-blur-md rounded-2xl md:rounded-full border border-white/20 shadow-2xl p-1.5'
        : 'bg-white rounded-xl border-2 border-slate-200 focus-within:border-brand-400 shadow-sm p-1'
        }`}>
        {/* Keyword */}
        <div className="flex items-center gap-3 w-full md:flex-1 px-4 py-3 md:py-1">
          <Search className={`w-5 h-5 flex-shrink-0 ${variant === 'hero' ? 'text-white/70' : 'text-brand-400'}`} />
          <input
            type="text" value={keyword}
            onChange={e => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Job title, skills..."
            className={`flex-1 text-base outline-none bg-transparent font-manrope w-full ${variant === 'hero'
              ? 'text-white placeholder:text-white/50'
              : 'text-slate-800 placeholder:text-slate-400'
              }`}
          />
        </div>

        {/* Divider (Desktop Only) */}
        <div className={`hidden md:block w-px h-8 flex-shrink-0 ${variant === 'hero' ? 'bg-white/20' : 'bg-slate-200'}`} />

        {/* Divider (Mobile Only) */}
        <div className={`md:hidden w-full h-px ${variant === 'hero' ? 'bg-white/10' : 'bg-slate-100'}`} />

        {/* City */}
        <div className="flex items-center gap-3 w-full md:w-auto px-4 py-3 md:py-1 min-w-0">
          <MapPin className={`w-5 h-5 flex-shrink-0 ${variant === 'hero' ? 'text-white/70' : 'text-slate-400'}`} />
          <select
            value={city} onChange={e => setCity(e.target.value)}
            className={`flex-1 md:w-40 text-base outline-none bg-transparent font-manrope cursor-pointer appearance-none ${variant === 'hero'
              ? 'text-white [&>option]:text-slate-800'
              : 'text-slate-600'
              }`}
          >
            <option value="">All Cities</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Button */}
        <button onClick={handleSearch}
          className={`w-full md:w-auto flex items-center justify-center gap-2 font-bold px-8 py-4 md:py-3.5 transition-all whitespace-nowrap font-syne text-sm ${variant === 'hero'
            ? 'bg-brand-600 hover:bg-brand-500 text-white rounded-xl md:rounded-full mt-2 md:mt-0 shadow-lg shadow-brand-600/30'
            : 'bg-brand-600 hover:bg-brand-700 text-white rounded-lg mt-2 md:mt-0'
            }`}>
          <Search className="w-4 h-4" /> Find Jobs
        </button>
      </div>

      {/* Trending tags (hero only) */}
      {variant === 'hero' && (
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 animate-fade-up delay-300">
          <span className="text-white/50 text-xs font-medium">Trending:</span>
          {trendingSearches.map(term => (
            <button key={term} onClick={() => { setKeyword(term); handleSearch(); }}
              className="text-xs text-white/70 hover:text-white border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-all font-medium backdrop-blur-sm">
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
