import { Search } from 'lucide-react';
import { Input } from '../ui/Input';

export function PublicationFilters({query,setQuery,year,setYear,years}:{query:string;setQuery:(s:string)=>void;year:string;setYear:(s:string)=>void;years:number[]}){
  return <div className="grid gap-3 md:grid-cols-[1fr_180px]">
    <label className="relative"><span className="sr-only">Search publications</span><Search className="absolute left-3.5 top-3.5 text-slate-500" size={17}/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title, venue, author, tag…" className="pl-10"/></label>
    <select value={year} onChange={e=>setYear(e.target.value)} className="focus-ring rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"><option value="all">All years</option>{years.map(y=><option key={y} value={String(y)}>{y}</option>)}</select>
  </div>;
}
