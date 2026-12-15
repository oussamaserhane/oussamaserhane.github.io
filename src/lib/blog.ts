import type { BlogPost } from '../types';

const rootPostModules = import.meta.glob('/src/content/blogs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const folderPostModules = import.meta.glob('/src/content/blogs/*/index.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const rootAssetModules = import.meta.glob('/src/content/blogs/*.{png,jpg,jpeg,webp,gif,svg,avif}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const nestedAssetModules = import.meta.glob('/src/content/blogs/**/*.{png,jpg,jpeg,webp,gif,svg,avif}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const postModules: Record<string, string> = {...rootPostModules, ...folderPostModules};
const assetModules: Record<string, string> = {...rootAssetModules, ...nestedAssetModules};

function stripQuotes(value:string){
  const trimmed=value.trim();
  if((trimmed.startsWith('"')&&trimmed.endsWith('"'))||(trimmed.startsWith("'")&&trimmed.endsWith("'"))){
    return trimmed.slice(1,-1);
  }
  return trimmed;
}

function parseBoolean(value:string|undefined, fallback=false){
  if(value===undefined) return fallback;
  return value.trim().toLowerCase()==='true';
}

function parseTags(value:string|undefined){
  if(!value) return [];
  const normalized=value.trim().replace(/^\[/,'').replace(/\]$/,'');
  return normalized.split(',').map(tag=>stripQuotes(tag)).map(tag=>tag.trim()).filter(Boolean);
}

function normalizeVirtualPath(path:string){
  const leading=path.startsWith('/');
  const stack:string[]=[];
  for(const part of path.split('/')){
    if(!part||part==='.') continue;
    if(part==='..'){ stack.pop(); continue; }
    stack.push(part);
  }
  return `${leading?'/':''}${stack.join('/')}`;
}

export function resolveBlogAsset(assetDirectory:string, source:string){
  if(!source) return '';
  if(/^(https?:|data:|blob:)/i.test(source)||source.startsWith('/images/')) return source;
  const key=source.startsWith('/src/')?normalizeVirtualPath(source):normalizeVirtualPath(`${assetDirectory}/${source}`);
  return assetModules[key]??source;
}

function deriveSlug(sourcePath:string){
  const parts=sourcePath.split('/').filter(Boolean);
  const filename=parts.length?parts[parts.length-1]:'';
  if(filename==='index.md') return parts.length>1?parts[parts.length-2]:'';
  return filename.replace(/\.md$/i,'');
}

function parsePost(sourcePath:string, raw:string):BlogPost|null{
  const match=raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if(!match) return null;

  const metadata:Record<string,string>={};
  for(const line of match[1].split(/\r?\n/)){
    const trimmed=line.trim();
    if(!trimmed||trimmed.startsWith('#')) continue;
    const separator=trimmed.indexOf(':');
    if(separator<0) continue;
    const key=trimmed.slice(0,separator).trim();
    const value=trimmed.slice(separator+1).trim();
    metadata[key]=stripQuotes(value);
  }

  const slug=deriveSlug(sourcePath);
  if(!slug||slug.startsWith('_')) return null;

  const content=match[2].trim();
  const assetDirectory=sourcePath.slice(0,sourcePath.lastIndexOf('/'));
  const wordCount=content.replace(/[`*_#+>\[\]()|]/g,' ').split(/\s+/).filter(Boolean).length;
  const readingMinutes=Number(metadata.readingMinutes)||Math.max(1,Math.ceil(wordCount/220));
  const status=metadata.status?.toLowerCase()==='published'?'published':'draft';
  const cover=metadata.cover ? resolveBlogAsset(assetDirectory,metadata.cover) : '';

  return {
    slug,
    title: metadata.title||slug.replace(/-/g,' '),
    excerpt: metadata.excerpt||metadata.summary||'',
    date: metadata.date||'',
    updated: metadata.updated||'',
    status,
    category: metadata.category||'Blog',
    tags: parseTags(metadata.tags),
    readingMinutes,
    featured: parseBoolean(metadata.featured),
    cover,
    content,
    sourcePath,
    assetDirectory,
  };
}

function dateScore(value:string){
  const timestamp=Date.parse(value);
  return Number.isNaN(timestamp)?0:timestamp;
}

const posts=Object.entries(postModules)
  .map(([sourcePath,raw])=>parsePost(sourcePath,raw))
  .filter((post):post is BlogPost=>Boolean(post))
  .sort((a,b)=>dateScore(b.date)-dateScore(a.date)||a.title.localeCompare(b.title));

export function getAllBlogPosts(){ return posts; }
export function getVisibleBlogPosts(){ return import.meta.env.DEV?posts:posts.filter(post=>post.status==='published'); }
export function getBlogPost(slug:string|undefined){
  if(!slug) return undefined;
  const post=posts.find(item=>item.slug===slug);
  if(!post) return undefined;
  return import.meta.env.DEV||post.status==='published'?post:undefined;
}
