import { BookOpen, Download, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getTeachingModules } from '../../lib/teaching';
import { Card } from '../ui/Card';

export function TeachingSection(){
  const modules=getTeachingModules();
  return <div>
    <p className="max-w-3xl text-lg leading-8 text-slate-700">Teaching modules are maintained directly from folders. Each module has its own Markdown introduction and one or more downloadable PDF resources.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {modules.map(module=><Card key={module.slug} className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-600">{module.shortTitle}{module.code&&module.code!==module.shortTitle?` · ${module.code}`:''}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">{module.title}</h2>
          </div>
          <BookOpen size={20} className="mt-1 shrink-0 text-orange-600"/>
        </div>
        {module.excerpt&&<p className="mt-3 text-sm leading-6 text-slate-500">{module.excerpt}</p>}
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          {module.level&&module.level!=='TO_BE_ADDED'&&<span className="rounded-full bg-slate-100 px-2.5 py-1">{module.level}</span>}
          {module.semester&&module.semester!=='TO_BE_ADDED'&&<span className="rounded-full bg-slate-100 px-2.5 py-1">{module.semester}</span>}
        </div>
        <div className="mt-5 border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-slate-500">Lecture resources</p>
          <div className="mt-3 space-y-2">
            {module.resources.length?module.resources.map(resource=><a key={resource.sourcePath} href={resource.url} download className="focus-ring flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:border-orange-300 hover:text-orange-700"><span className="inline-flex min-w-0 items-center gap-2"><FileText size={15}/><span className="truncate">{resource.name}</span></span><Download size={14}/></a>):<p className="text-sm text-slate-500">No PDF resource added yet.</p>}
          </div>
        </div>
        <Link to={`/teaching/${module.slug}`} className="focus-ring mt-5 inline-flex items-center text-sm font-semibold text-orange-700 hover:text-orange-800">View module introduction →</Link>
      </Card>)}
    </div>
  </div>;
}
