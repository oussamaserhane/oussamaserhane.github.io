import type { TeachingModule, TeachingResource } from '../types';

const moduleFiles = import.meta.glob('/src/content/teaching/*/index.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string,string>;

const pdfFiles = import.meta.glob('/src/content/teaching/**/*.pdf', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string,string>;

const imageFiles = import.meta.glob('/src/content/teaching/**/*.{png,jpg,jpeg,webp,gif,svg,avif}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string,string>;

function stripQuotes(value:string){
  const v=value.trim();
  if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'"))) return v.slice(1,-1);
  return v;
}
function normalizeVirtualPath(path:string){
  const leading=path.startsWith('/'); const stack:string[]=[];
  for(const part of path.split('/')){ if(!part||part==='.') continue; if(part==='..'){ stack.pop(); continue; } stack.push(part); }
  return `${leading?'/':''}${stack.join('/')}`;
}
function parseFrontmatter(raw:string){
  const match=raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if(!match) return {meta:{} as Record<string,string>,content:raw.trim()};
  const meta:Record<string,string>={};
  for(const line of match[1].split(/\r?\n/)){
    const trimmed=line.trim(); if(!trimmed||trimmed.startsWith('#')) continue;
    const i=trimmed.indexOf(':'); if(i<0) continue;
    meta[trimmed.slice(0,i).trim()]=stripQuotes(trimmed.slice(i+1).trim());
  }
  return {meta,content:match[2].trim()};
}
function humanize(filename:string){
  return filename.replace(/\.pdf$/i,'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim().replace(/\b\w/g,c=>c.toUpperCase());
}
function slugFromPath(path:string){ const p=path.split('/').filter(Boolean); return p[p.length-2]||''; }

function parseModule(sourcePath:string,raw:string):TeachingModule|null{
  const slug=slugFromPath(sourcePath); if(!slug||slug.startsWith('_')) return null;
  const {meta,content}=parseFrontmatter(raw);
  const assetDirectory=sourcePath.slice(0,sourcePath.lastIndexOf('/'));
  const resources:TeachingResource[]=Object.entries(pdfFiles)
    .filter(([path])=>path.startsWith(`${assetDirectory}/`) && path.slice(assetDirectory.length+1).indexOf('/')<0)
    .map(([path,url])=>({name:humanize(path.split('/').pop()||'PDF'),url,sourcePath:path}))
    .sort((a,b)=>a.name.localeCompare(b.name));
  return {
    slug,
    title:meta.title||humanize(slug),
    shortTitle:meta.shortTitle||meta.code||slug.toUpperCase(),
    code:meta.code||'',
    order:Number(meta.order)||99,
    level:meta.level||'',
    semester:meta.semester||'',
    excerpt:meta.excerpt||'',
    content,
    sourcePath,
    assetDirectory,
    resources,
  };
}

const modules=Object.entries(moduleFiles)
  .map(([path,raw])=>parseModule(path,raw))
  .filter((m):m is TeachingModule=>Boolean(m))
  .sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title));

export function resolveTeachingAsset(assetDirectory:string,source:string){
  if(!source) return '';
  if(/^(https?:|data:|blob:)/i.test(source)||source.startsWith('/images/')) return source;
  const key=source.startsWith('/src/')?normalizeVirtualPath(source):normalizeVirtualPath(`${assetDirectory}/${source}`);
  return imageFiles[key]??source;
}
export function getTeachingModules(){ return modules; }
export function getTeachingModule(slug:string|undefined){ return modules.find(m=>m.slug===slug); }
