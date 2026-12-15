export function youtubeEmbedUrl(input:string){
  if(!input||input==='TO_BE_ADDED') return '';
  try{
    const url=new URL(input);
    let id='';
    if(url.hostname==='youtu.be') id=url.pathname.split('/').filter(Boolean)[0]||'';
    else if(url.hostname.includes('youtube.com')){
      if(url.pathname==='/watch') id=url.searchParams.get('v')||'';
      else if(url.pathname.startsWith('/embed/')) id=url.pathname.split('/')[2]||'';
      else if(url.pathname.startsWith('/shorts/')) id=url.pathname.split('/')[2]||'';
    }
    return id?`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`:'';
  }catch{return '';}
}
