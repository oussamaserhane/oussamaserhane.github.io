import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { getPublications } from '../../lib/publications';
import { PublicationFilters } from './PublicationFilters';
import { PublicationCard } from './PublicationCard';

export function PublicationsList({limit,searchable=true,compact=false}:{limit?:number;searchable?:boolean;compact?:boolean}){
  const data=getPublications();
  const [query,setQuery]=useState('');
  const [year,setYear]=useState('all');
  const years=useMemo(()=>[...new Set(data.map(p=>p.year).filter(Boolean))].sort((a,b)=>b-a),[data]);
  const fuse=useMemo(()=>new Fuse(data,{keys:['title','authors','venue','tags'],threshold:.32}),[data]);
  const searched=query.trim()?fuse.search(query).map(r=>r.item):data;
  const filtered=searched.filter(p=>year==='all'||String(p.year)===year);
  const shown=typeof limit==='number'?filtered.slice(0,limit):filtered;
  return <div>{searchable&&<><PublicationFilters query={query} setQuery={setQuery} year={year} setYear={setYear} years={years}/><p className="mt-4 text-sm text-slate-500">{filtered.length} publication{filtered.length===1?'':'s'}</p></>}<div className={`${searchable?'mt-5':''} grid gap-4`}>{shown.map(p=><PublicationCard key={p.title} p={p} compact={compact}/>)}</div></div>;
}
