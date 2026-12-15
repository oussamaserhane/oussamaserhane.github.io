import { youtubeEmbedUrl } from '../../lib/youtube';

export function YouTubeEmbed({url,title='YouTube video'}:{url:string;title?:string}){
  const src=youtubeEmbedUrl(url);
  if(!src) return null;
  return <div className="my-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm">
    <div className="aspect-video">
      <iframe
        src={src}
        title={title}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  </div>;
}
