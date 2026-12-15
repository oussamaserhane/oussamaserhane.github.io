import { Download, FileText } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MarkdownContent } from '../components/content/MarkdownContent';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { getTeachingModule, resolveTeachingAsset } from '../lib/teaching';

export default function TeachingModulePage(){
  const {slug}=useParams();
  const module=getTeachingModule(slug);
  if(!module) return <SectionWrapper><p className="text-slate-700">Module not found. <Link to="/teaching" className="text-orange-700">Back to teaching</Link></p></SectionWrapper>;
  return <>
    <div className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-4xl px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-16">
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-orange-600">Teaching · {module.shortTitle}</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-[-.03em] text-slate-950 md:text-5xl">{module.title}</h1>
      {module.excerpt&&<p className="mt-4 text-base leading-8 text-slate-500 md:text-lg">{module.excerpt}</p>}
    </div></div>
    <SectionWrapper className="max-w-4xl">
      <MarkdownContent content={module.content} resolveAsset={(source)=>resolveTeachingAsset(module.assetDirectory,source)}/>
      <div className="mt-10 border-t border-slate-200 pt-7">
        <h2 className="font-display text-2xl font-bold text-slate-950">Lecture downloads</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {module.resources.length?module.resources.map(resource=><a key={resource.sourcePath} href={resource.url} download className="focus-ring flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-700"><span className="inline-flex min-w-0 items-center gap-2"><FileText size={16}/><span className="truncate">{resource.name}</span></span><Download size={15}/></a>):<p className="text-sm text-slate-500">No PDFs have been added to this module folder yet.</p>}
        </div>
      </div>
    </SectionWrapper>
  </>;
}
