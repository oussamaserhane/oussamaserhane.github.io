import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../../types';
import { isRealLink } from '../../lib/utils';
import { Badge } from '../ui/Badge';

export function ProjectModal({project,open,onOpenChange}:{project:Project|null;open:boolean;onOpenChange:(o:boolean)=>void}){
  if(!project)return null;
  return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md"/><Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[88vh] w-[min(93vw,820px)] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-3xl border border-slate-200 bg-white shadow-2xl">
    {project.image&&<img src={project.image} alt="" className="aspect-[16/7] w-full border-b border-slate-200 object-cover"/>}
    <div className="p-6 md:p-8"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-orange-600">{project.category}</p><Dialog.Title className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950">{project.title}</Dialog.Title><Dialog.Description className="mt-4 text-sm leading-7 text-slate-500">{project.description}</Dialog.Description><div className="mt-5 flex flex-wrap gap-2">{project.tags.map(t=><Badge key={t}>{t}</Badge>)}</div>{isRealLink(project.link)&&<a href={project.link} target="_blank" rel="noreferrer" className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2.5 text-sm font-bold text-white">Open project <ArrowUpRight size={15}/></a>}</div>
    <Dialog.Close className="focus-ring absolute right-4 top-4 rounded-full border border-slate-200 bg-black/40 p-2 text-slate-700 backdrop-blur"><X size={18}/></Dialog.Close>
  </Dialog.Content></Dialog.Portal></Dialog.Root>;
}
