import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkCustomFormatting } from '../../lib/remarkCustomFormatting';
import { YouTubeEmbed } from './YouTubeEmbed';

type Segment={type:'markdown';value:string}|{type:'youtube';value:string};

function splitYouTubeDirectives(content:string,enabled:boolean):Segment[]{
  if(!enabled) return [{type:'markdown',value:content}];
  const segments:Segment[]=[];
  const re=/^\s*::youtube\[(https?:\/\/[^\]]+)\]\s*$/gm;
  let cursor=0; let match:RegExpExecArray|null;
  while((match=re.exec(content))){
    if(match.index>cursor) segments.push({type:'markdown',value:content.slice(cursor,match.index)});
    segments.push({type:'youtube',value:match[1]});
    cursor=re.lastIndex;
  }
  if(cursor<content.length) segments.push({type:'markdown',value:content.slice(cursor)});
  return segments.length?segments:[{type:'markdown',value:content}];
}

export function MarkdownContent({
  content,
  resolveAsset,
  enableYouTube=false,
}:{
  content:string;
  resolveAsset?:(source:string)=>string;
  enableYouTube?:boolean;
}){
  const segments=splitYouTubeDirectives(content,enableYouTube);
  return <article className="prose-scientific">
    {segments.map((segment,index)=>segment.type==='youtube'
      ? <YouTubeEmbed key={`youtube-${index}`} url={segment.value}/>
      : <ReactMarkdown
          key={`markdown-${index}`}
          remarkPlugins={[remarkGfm,remarkMath,remarkCustomFormatting]}
          rehypePlugins={[rehypeKatex]}
          components={{
            img:({src,alt,...props})=><figure className="blog-figure"><img {...props} src={resolveAsset?resolveAsset(src??''):(src??'')} alt={alt??''}/>{alt&&<figcaption>{alt}</figcaption>}</figure>,
            a:({href,children,...props})=><a {...props} href={href} target={href?.startsWith('http')?'_blank':undefined} rel={href?.startsWith('http')?'noreferrer':undefined}>{children}</a>,
          }}
        >{segment.value}</ReactMarkdown>
    )}
  </article>;
}
