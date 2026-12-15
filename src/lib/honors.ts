import type { HonorItem } from '../types';

const sourceModules=import.meta.glob('/src/content/honors/honors.md',{
  query:'?raw', import:'default', eager:true,
}) as Record<string,string>;
const raw=Object.values(sourceModules)[0]??'';

function field(block:string,name:string){
  const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const match=block.match(new RegExp(`^\\s*-\\s*\\*\\*${escaped}:\\*\\*\\s*(.+)$`,'im'));
  return match?match[1].trim():'';
}
function parseHonors(text:string):HonorItem[]{
  const result:HonorItem[]=[];
  const sections=text.split(/^##\s+/m).slice(1);
  for(const section of sections){
    const newline=section.indexOf('\n');
    const title=(newline>=0?section.slice(0,newline):section).trim();
    const block=newline>=0?section.slice(newline+1):'';
    result.push({
      title,
      year:Number(field(block,'Year'))||0,
      category:field(block,'Category'),
      location:field(block,'Location'),
      organization:field(block,'Organization'),
      description:field(block,'Description'),
    });
  }
  return result.sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title));
}
const honors=parseHonors(raw);
export function getHonors(){ return honors; }
