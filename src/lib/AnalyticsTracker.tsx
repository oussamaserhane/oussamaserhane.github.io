import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsEndpoint, respectsPrivacy } from './portfolioServices';
let lastLocation='';
let first=true;
export function AnalyticsTracker(){
  const location=useLocation();
  useEffect(()=>{
    if(!import.meta.env.PROD||!analyticsEndpoint||respectsPrivacy()||/^\/(info|privacy)(\/|$)/.test(location.pathname))return;
    if(lastLocation===location.pathname)return;
    lastLocation=location.pathname;
    let referrer='';try{if(document.referrer){const u=new URL(document.referrer);if(u.origin!==window.location.origin)referrer=u.hostname.toLowerCase();}}catch{/* No referrer. */}
    const payload=JSON.stringify({path:location.pathname,referrer:first?referrer:'',entry:first});
    first=false;
    void fetch(`${analyticsEndpoint}/collect`,{method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});
  },[location.pathname]);
  return null;
}
