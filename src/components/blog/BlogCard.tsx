import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../../types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export function BlogCard({post}:{post:BlogPost}){
  return <Card className="group h-full overflow-hidden p-0">
    {post.cover?<img src={post.cover} alt="" className="aspect-[16/9] w-full border-b border-slate-200 object-cover transition duration-500 group-hover:scale-[1.02]" loading="lazy"/>:<div className="blog-card-placeholder" aria-hidden="true"/>}
    <div className="p-5">
      <div className="flex flex-wrap items-center gap-2"><Badge className="text-orange-700">{post.category}</Badge>{import.meta.env.DEV&&<Badge>{post.status}</Badge>}</div>
      <h3 className="mt-4 font-display text-xl font-bold text-slate-950">{post.title}</h3>
      {post.excerpt&&<p className="mt-3 text-sm leading-6 text-slate-500">{post.excerpt}</p>}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><Clock size={14}/>{post.readingMinutes} min read{post.date?` · ${post.date}`:''}</div>
      {post.tags.length>0&&<div className="mt-4 flex flex-wrap gap-2">{post.tags.map(tag=><Badge key={tag}>{tag}</Badge>)}</div>}
      <Link to={`/blog/${post.slug}`} className="focus-ring mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-700">Read post <ArrowRight size={15}/></Link>
    </div>
  </Card>;
}
