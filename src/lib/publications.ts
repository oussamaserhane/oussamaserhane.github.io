import type { Publication } from '../types';

const sourceModules=import.meta.glob('/src/content/publications/publications.md',{
  query:'?raw', import:'default', eager:true,
}) as Record<string,string>;
const raw=Object.values(sourceModules)[0]??'';

function clean(value:string){ return value.trim().replace(/^['"]|['"]$/g,''); }
function field(block:string,name:string){
  const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const match=block.match(new RegExp(`^\\s*-\\s*\\*\\*${escaped}:\\*\\*\\s*(.+)$`,'im'));
  return match?clean(match[1]):'';
}
function splitAuthors(value:string){ return value.split(';').map(v=>v.trim()).filter(Boolean); }
function splitTags(value:string){ return value.split(',').map(v=>v.trim()).filter(Boolean); }

function parsePublications(text:string):Publication[]{
  const result:Publication[]=[];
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
      doi:field(block,'DOI')||'TO_BE_ADDED',
      pdf:field(block,'PDF')||'TO_BE_ADDED',
      googleScholar:field(block,'Scholar')||'TO_BE_ADDED',
      tags:splitTags(field(block,'Tags')),
    });
  }
  return result.sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title));
}

const publications=parsePublications(raw);
export function getPublications(){ return publications; }
