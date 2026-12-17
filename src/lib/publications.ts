import type { Publication } from '../types';

export type PublicationWithMedia = Publication & { cover: string; publishedAt: string };
const sourceModules=import.meta.glob('/src/content/publications/publications.md',{
  query:'?raw', import:'default', eager:true,
}) as Record<string,string>;
const assets=import.meta.glob('/src/content/publications/**/*.{png,jpg,jpeg,webp,gif,svg,avif,PNG,JPG,JPEG,WEBP}',{
  query:'?url', import:'default', eager:true,
}) as Record<string,string>;
const raw=Object.values(sourceModules)[0]??'';

function clean(value:string){ return value.trim().replace(/^['"]|['"]$/g,''); }
function field(block:string,name:string){
  const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const match=block.match(new RegExp(`^[ \t]*-[ \t]*\\*\\*${escaped}:\\*\\*[ \t]*(.*)$`,'im'));
  return match?clean(match[1]):'';
}
function splitAuthors(value:string){ return value.split(';').map(v=>v.trim()).filter(Boolean); }
function splitTags(value:string){ return value.split(',').map(v=>v.trim()).filter(Boolean); }
function coverAsset(value:string){
  if(/^https?:\/\//i.test(value)||value.startsWith('/images/')) return value;
  const rel=value.replace(/^\.\//,'');
  if(!rel||rel.split('/').includes('..')) return '';
  return assets['/src/content/publications/'+rel]||'';
}
function parsePublications(text:string):PublicationWithMedia[]{
  const result:PublicationWithMedia[]=[];
  const sections=text.split(/^##\s+/m).slice(1);
  for(const section of sections){
    const newline=section.indexOf('\n');
    const title=(newline>=0?section.slice(0,newline):section).trim();
    const block=newline>=0?section.slice(newline+1):'';
    const year=Number(field(block,'Year'))||0;
    result.push({
      title,
      authors:splitAuthors(field(block,'Authors')),
      venue:field(block,'Venue'),
      year,
      doi:field(block,'DOI')||'',
      pdf:field(block,'PDF')||'',
      googleScholar:field(block,'Scholar')||'',
      tags:splitTags(field(block,'Tags')),
      cover:coverAsset(field(block,'Cover')||field(block,'Image')),
      publishedAt:field(block,'Date'),
    });
  }
  return result.sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title));
}
const publications=parsePublications(raw);
export function getPublications(){ return publications; }
