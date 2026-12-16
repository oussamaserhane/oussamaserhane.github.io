// Each talk is a self-contained Markdown document with optional local photos.
export interface Talk {
  slug:string; title:string; excerpt:string; date:string; event:string; organizer:string;
  location:string; category:string; eventLink:string; cover:string; content:string;
  status:'draft'|'published'; tags:string[]; assetDirectory:string;
}
const documents=import.meta.glob('/src/content/talks/*/index.md',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
const images=import.meta.glob('/src/content/talks/**/*.{png,jpg,jpeg,webp,gif,svg,avif,PNG,JPG,JPEG,WEBP}',{query:'?url',import:'default',eager:true}) as Record<string,string>;
const safeLink=(s:string)=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?s:'';}catch{return '';}};
export function resolveTalkAsset(directory:string,source:string):string {
  if(!source)return '';
  if(/^https?:\/\//i.test(source))return safeLink(source);
  if(source.startsWith('/images/'))return source;
  let decoded=source;try{decoded=decodeURI(source);}catch{/* Keep original path. */}
  const segments:string[]=[];
  for(const part of (directory+'/'+decoded).split('/')){if(!part||part==='.')continue;if(part==='..')segments.pop();else segments.push(part);}
  return images['/'+segments.join('/')]||'';
}
function parseTalk(path:string,raw:string):Talk|null {
  const parts=path.split('/');const slug=parts[parts.length-2]||'';
  if(!slug||slug.startsWith('_'))return null;
  const match=raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if(!match)return null;
  const m:Record<string,string>={};
  for(const line of match[1].split(/\r?\n/)){const i=line.indexOf(':');if(i>0&&!line.trim().startsWith('#'))m[line.slice(0,i).trim()]=line.slice(i+1).trim().replace(/^(["'])(.*)\1$/,'$2');}
  const directory=path.slice(0,path.lastIndexOf('/'));
  const content=match[2].trim();
  const date=m.date||'';
  const validDate=/^\d{4}-\d{2}-\d{2}$/.test(date)&&!Number.isNaN(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date;
  const complete=Boolean(m.title&&m.excerpt&&m.event&&validDate&&content);
  return {slug,title:m.title||slug,excerpt:m.excerpt||'',date,event:m.event||'',organizer:m.organizer||'',location:m.location||'',category:m.category||'Talk',eventLink:safeLink(m.eventLink||''),cover:resolveTalkAsset(directory,m.cover||''),content,status:m.status==='published'&&complete?'published':'draft',tags:(m.tags||'').split(',').map(t=>t.trim()).filter(Boolean),assetDirectory:directory};
}
const talks=Object.entries(documents).map(([p,r])=>parseTalk(p,r)).filter((t):t is Talk=>t!==null).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));
export function getVisibleTalks(){return import.meta.env.DEV?talks:talks.filter(t=>t.status==='published');}
export function getTalk(slug:string|undefined){return getVisibleTalks().find(t=>t.slug===slug);}
