import { useMemo, useState } from 'react';
import projectsJson from '../../data/projects.json';
import type { Project } from '../../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function ProjectsGrid({featuredOnly=false}:{featuredOnly?:boolean}){
  const all=projectsJson as Project[];
  const source=featuredOnly?all.filter(p=>p.featured):all;
  const categories=useMemo(()=>['All',...new Set(source.map(p=>p.category.split('/')[0].trim()))],[source]);
  const [category,setCategory]=useState('All');
  const data=category==='All'?source:source.filter(p=>p.category.startsWith(category));
  const [selected,setSelected]=useState<Project|null>(null);
  return <>{!featuredOnly&&<div className="mb-6 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`focus-ring rounded-full border px-3 py-1.5 text-xs font-medium transition ${category===c?'border-orange-300 bg-blue-50 text-orange-700':'border-slate-200 text-slate-500 hover:text-slate-800'}`}>{c}</button>)}</div>}<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.map(p=><ProjectCard key={p.title} p={p} onOpen={()=>setSelected(p)}/>)}</div><ProjectModal project={selected} open={Boolean(selected)} onOpenChange={o=>!o&&setSelected(null)}/></>;
}
