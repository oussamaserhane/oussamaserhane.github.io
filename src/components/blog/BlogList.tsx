import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { getVisibleBlogPosts } from '../../lib/blog';
import { Input } from '../ui/Input';
import { BlogCard } from './BlogCard';

function EmptyResearchNotes({compact=false}:{compact?:boolean}){ return compact?null:<p className="text-slate-500">No articles published.</p>; }

export function BlogList({featuredOnly=false}:{featuredOnly?:boolean}){
  const all=getVisibleBlogPosts();
  const source=featuredOnly?all.filter(post=>post.featured):all;
  const [q,setQ]=useState('');
  const fuse=useMemo(()=>new Fuse(source,{keys:['title','excerpt','tags','category'],threshold:.35}),[source]);
  const posts=q.trim()?fuse.search(q).map(result=>result.item):source;
  if(!source.length) return <EmptyResearchNotes compact={featuredOnly}/>;
  return <div>{!featuredOnly&&<Input value={q} onChange={event=>setQ(event.target.value)} placeholder="Search blog posts, tags, or topics…" aria-label="Search blog posts"/>}{posts.length?<div className={`${featuredOnly?'':'mt-6'} grid gap-5 md:grid-cols-2 xl:grid-cols-3`}>{posts.map(post=><BlogCard key={post.slug} post={post}/>)}</div>:<div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-6 text-sm text-slate-500">No posts match this search.</div>}</div>;
}
