import { Link, useParams } from 'react-router-dom';
import type { BlogPost } from '../types';
import { Badge } from '../components/ui/Badge';
import { BlogPostContent } from '../components/blog/BlogPostContent';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { getBlogPost } from '../lib/blog';

export default function BlogPostPage(){
  const {slug}=useParams();
  const post=getBlogPost(slug) as BlogPost|undefined;
  if(!post) return <SectionWrapper><p className="text-slate-700">Post not found. <Link to="/blog" className="text-orange-700">Back to blog</Link></p></SectionWrapper>;
  return <>
    <div className="mx-auto max-w-4xl px-5 pt-16 md:px-8 md:pt-24">
      <div className="flex flex-wrap gap-2"><Badge>{post.category}</Badge>{import.meta.env.DEV&&<Badge>{post.status}</Badge>}</div>
      <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">{post.title}</h1>
      {post.excerpt&&<p className="mt-5 text-lg leading-8 text-slate-500">{post.excerpt}</p>}
      <p className="mt-4 text-sm text-slate-500">{post.date||'Draft'} · {post.readingMinutes} min read</p>
      {post.cover&&<img src={post.cover} alt="" className="mt-8 aspect-[16/7] w-full rounded-2xl border border-slate-200 object-cover"/>}
    </div>

<section className="mx-auto w-full max-w-4xl px-5 py-14 md:px-8 md:py-20">
  <BlogPostContent
    content={post.content}
    assetDirectory={post.assetDirectory}
  />
</section>
  </>;
}
