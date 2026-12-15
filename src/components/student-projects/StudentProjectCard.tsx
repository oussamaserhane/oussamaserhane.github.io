import { ArrowRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { StudentProject } from '../../types';
import { Badge } from '../ui/Badge';

export function StudentProjectCard({project}:{project:StudentProject}){
  return <Link to={`/student-projects/${project.slug}`} className="focus-ring group block h-full">
    <article className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-lg">
      {project.cover&&<div className="relative"><img src={project.cover} alt="" loading="lazy" className="aspect-[16/9] w-full border-b border-slate-200 bg-slate-50 object-cover"/>{project.youtube&&<span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow"><PlayCircle size={14}/>Video</span>}</div>}
      <div className="p-5 md:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-orange-600">{project.category}{project.date?` · ${project.date}`:''}</p>
        <h2 className="mt-2 font-display text-xl font-bold leading-7 text-slate-950">{project.title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">{project.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-2">{project.tags.slice(0,4).map(tag=><Badge key={tag}>{tag}</Badge>)}</div>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">View project <ArrowRight size={14}/></span>
      </div>
    </article>
  </Link>;
}
