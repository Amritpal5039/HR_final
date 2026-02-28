'use client';
import { useState } from 'react';
import { Filter, X } from 'lucide-react';

const INDUSTRIES = ['Technology/IT','Banking/Finance','Healthcare','Engineering','Education','Sales/Marketing','Logistics','Manufacturing','Telecommunications','Retail'];
const JOB_TYPES  = [{ value: 'full_time', label: 'Full-time' },{ value: 'part_time', label: 'Part-time' },{ value: 'contract', label: 'Contract' },{ value: 'freelance', label: 'Freelance' },{ value: 'internship', label: 'Internship' }];
const WORK_MODES = [{ value: 'onsite', label: 'On-site' },{ value: 'remote', label: 'Remote' },{ value: 'hybrid', label: 'Hybrid' }];
const EXP_LEVELS = [{ value: '0', label: 'Fresh Graduate' },{ value: '1', label: '1+ Years' },{ value: '3', label: '3+ Years' },{ value: '5', label: '5+ Years' },{ value: '10', label: '10+ Years' }];
const EDUCATION  = [{ value: 'matric', label: 'Matric' },{ value: 'intermediate', label: 'Intermediate' },{ value: 'bachelors', label: "Bachelor's" },{ value: 'masters', label: "Master's" },{ value: 'phd', label: 'PhD' }];

export interface FilterState {
  industry: string; jobType: string; workMode: string;
  experienceMin: string; educationLevel: string;
  salaryMin: string; salaryMax: string;
  isFeatured: boolean;
}

interface JobFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  activeCount: number;
}

export default function JobFilters({ filters, onChange, onClear, activeCount }: JobFiltersProps) {
  const update = (key: keyof FilterState, value: string | boolean) =>
    onChange({ ...filters, [key]: value });

  const checkToggle = (key: keyof FilterState, value: string) => {
    update(key, filters[key] === value ? '' : value);
  };

  return (
    <div className="card p-5 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-600" />
          <h3 className="font-syne font-bold text-brand-deep text-base">Filters</h3>
          {activeCount > 0 && (
            <span className="text-xs font-bold bg-brand-600 text-white px-2 py-0.5 rounded-full">{activeCount}</span>
          )}
        </div>
        {activeCount > 0 && (
          <button onClick={onClear} className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1">
            <X className="w-3 h-3" /> Clear All
          </button>
        )}
      </div>

      {/* Industry */}
      <FilterSection title="Industry">
        <select value={filters.industry} onChange={e => update('industry', e.target.value)} className="input-field text-sm py-2">
          <option value="">All Industries</option>
          {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
        </select>
      </FilterSection>

      {/* Job Type */}
      <FilterSection title="Job Type">
        <div className="flex flex-col gap-1.5">
          {JOB_TYPES.map(t => (
            <ChipButton key={t.value} active={filters.jobType === t.value} onClick={() => checkToggle('jobType', t.value)}>
              {t.label}
            </ChipButton>
          ))}
        </div>
      </FilterSection>

      {/* Work Mode */}
      <FilterSection title="Work Mode">
        <div className="flex gap-1.5">
          {WORK_MODES.map(m => (
            <ChipButton key={m.value} active={filters.workMode === m.value} onClick={() => checkToggle('workMode', m.value)}>
              {m.label}
            </ChipButton>
          ))}
        </div>
      </FilterSection>

      {/* Experience */}
      <FilterSection title="Experience">
        <div className="flex flex-col gap-1.5">
          {EXP_LEVELS.map(e => (
            <ChipButton key={e.value} active={filters.experienceMin === e.value} onClick={() => checkToggle('experienceMin', e.value)}>
              {e.label}
            </ChipButton>
          ))}
        </div>
      </FilterSection>

      {/* Education */}
      <FilterSection title="Education Level">
        <select value={filters.educationLevel} onChange={e => update('educationLevel', e.target.value)} className="input-field text-sm py-2">
          <option value="">Any Level</option>
          {EDUCATION.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
        </select>
      </FilterSection>

      {/* Salary */}
      <FilterSection title="Salary (PKR/month)" last>
        <div className="space-y-2">
          <input type="number" placeholder="Min salary" value={filters.salaryMin}
            onChange={e => update('salaryMin', e.target.value)} className="input-field text-sm py-2" />
          <input type="number" placeholder="Max salary" value={filters.salaryMax}
            onChange={e => update('salaryMax', e.target.value)} className="input-field text-sm py-2" />
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`py-3.5 ${!last ? 'border-b border-slate-100' : ''}`}>
      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{title}</p>
      {children}
    </div>
  );
}

function ChipButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all text-left w-full ${
      active ? 'bg-brand-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-brand-50 hover:text-brand-600'
    }`}>
      {children}
    </button>
  );
}
