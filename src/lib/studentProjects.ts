import type { StudentProject } from '../types';

const projectFiles=import.meta.glob('/src/content/student-projects/*/index.md',{
  query:'?raw', import:'default', eager:true,
}) as Record<string,string>;
const assetFiles=import.meta.glob('/src/content/student-projects/**/*.{png,jpg,jpeg,webp,gif,svg,avif}',{
  query:'?url', import:'default', eager:true,
}) as Record<string,string>;

function stripQuotes(value:string){
  const v=value.trim();
  if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'"))) return v.slice(1,-1);
  return v;
}
function parseTags(value:string|undefined){ return value?value.replace(/^\[/,'').replace(/\]$/,'').split(',').map(v=>stripQuotes(v).trim()).filter(Boolean):[]; }
function parseBoolean(value:string|undefined){ return value?.toLowerCase()==='true'; }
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
    const t=line.trim(); if(!t||t.startsWith('#')) continue; const i=t.indexOf(':'); if(i<0) continue;
    meta[t.slice(0,i).trim()]=stripQuotes(t.slice(i+1).trim());
  }
  return {meta,content:match[2].trim()};
}
function slugFromPath(path:string){ const p=path.split('/').filter(Boolean); return p[p.length-2]||''; }
function validOptionalLink(value:string|undefined){ if(!value||value==='TO_BE_ADDED') return ''; return value; }
export function resolveStudentProjectAsset(assetDirectory:string,source:string){
  if(!source) return '';
  if(/^(https?:|data:|blob:)/i.test(source)||source.startsWith('/images/')) return source;
  const key=source.startsWith('/src/')?normalizeVirtualPath(source):normalizeVirtualPath(`${assetDirectory}/${source}`);
  return assetFiles[key]??source;
}
function parseProject(sourcePath:string,raw:string):StudentProject|null{
  const slug=slugFromPath(sourcePath); if(!slug||slug.startsWith('_')) return null;
  const {meta,content}=parseFrontmatter(raw); const assetDirectory=sourcePath.slice(0,sourcePath.lastIndexOf('/'));
  return {
    slug,
    title:meta.title||slug.replace(/-/g,' '),
    excerpt:meta.excerpt||'',
    date:meta.date||'',
    status:meta.status?.toLowerCase()==='published'?'published':'draft',
    category:meta.category||'Student Project',
    tags:parseTags(meta.tags),
    featured:parseBoolean(meta.featured),
    cover:meta.cover?resolveStudentProjectAsset(assetDirectory,meta.cover):'',
    youtube:validOptionalLink(meta.youtube),
    projectLink:validOptionalLink(meta.projectLink),
    content,
    sourcePath,
    assetDirectory,
  };
}
const projects=Object.entries(projectFiles).map(([p,r])=>parseProject(p,r)).filter((p):p is StudentProject=>Boolean(p)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
export function getAllStudentProjects(){ return projects; }
export function getVisibleStudentProjects(){ return import.meta.env.DEV?projects:projects.filter(p=>p.status==='published'); }
export function getStudentProject(slug:string|undefined){
  if(!slug) return undefined; const p=projects.find(x=>x.slug===slug); if(!p) return undefined;
  return import.meta.env.DEV||p.status==='published'?p:undefined;
}
