import { useMemo, useState } from 'react';
import { Braces, FileText, Image, Sigma } from 'lucide-react';
import Fuse from 'fuse.js';
import { getVisibleBlogPosts } from '../../lib/blog';
import { Input } from '../ui/Input';
import { BlogCard } from './BlogCard';

function EmptyResearchNotes({compact=false}:{compact?:boolean}){
  return <div className="glass overflow-hidden rounded-3xl p-6 md:p-8">
    <p className="text-[10px] font-bold uppercase tracking-[.22em] text-orange-600">Blog</p>
    <div className="mt-4 grid gap-7 md:grid-cols-[1fr_.9fr] md:items-center">
      <div><h3 className="font-display text-2xl font-bold text-slate-950 md:text-3xl">Scientific blog infrastructure is ready.</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">Posts are plain Markdown files. Each post can keep its figures beside the article file, and the site automatically discovers the post from its front matter.</p>{!compact&&<p className="mt-4 text-xs text-slate-500">No published posts are available yet.</p>}</div>
      <div className="grid grid-cols-4 gap-3">{[[Sigma,'Math'],[Braces,'Code'],[Image,'Figures'],[FileText,'Refs']].map(([Icon,label])=>{const I=Icon as typeof Sigma;return <div key={String(label)} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center"><I className="mx-auto text-orange-600" size={20}/><p className="mt-2 text-[11px] font-medium text-slate-500">{label as string}</p></div>})}</div>
    </div>
  </div>;
}

export function BlogList({featuredOnly=false}:{featuredOnly?:boolean}){
  const all=getVisibleBlogPosts();
  const source=featuredOnly?all.filter(post=>post.featured):all;
  const [q,setQ]=useState('');
  const fuse=useMemo(()=>new Fuse(source,{keys:['title','excerpt','tags','category'],threshold:.35}),[source]);
  const posts=q.trim()?fuse.search(q).map(result=>result.item):source;
  if(!source.length) return <EmptyResearchNotes compact={featuredOnly}/>;
  return <div>{!featuredOnly&&<Input value={q} onChange={event=>setQ(event.target.value)} placeholder="Search blog posts, tags, or topics…" aria-label="Search blog posts"/>}{posts.length?<div className={`${featuredOnly?'':'mt-6'} grid gap-5 md:grid-cols-2 xl:grid-cols-3`}>{posts.map(post=><BlogCard key={post.slug} post={post}/>)}</div>:<div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-6 text-sm text-slate-500">No posts match this search.</div>}</div>;
}
