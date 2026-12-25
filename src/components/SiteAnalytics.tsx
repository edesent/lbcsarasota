"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Choice = "granted" | "denied";
type AnalyticsWindow = Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:string]:unknown};
const KEY = "public-site-analytics-consent-v1";

export default function SiteAnalytics({measurementId,allowedPaths,adultOnly=false}:{measurementId:string;allowedPaths:string[];adultOnly?:boolean}) {
  const pathname = usePathname();
  const [choice,setChoice] = useState<Choice | null | undefined>(undefined);
  const [open,setOpen] = useState(false);
  const eligible = allowedPaths.includes(pathname);
  useEffect(()=>{try {const saved=localStorage.getItem(KEY);setChoice(saved==="granted"||saved==="denied"?saved:null);}catch{setChoice(null);}},[]);
  useEffect(()=>{
    const w=window as unknown as AnalyticsWindow;
    const permitted=eligible && !window.location.search && choice==="granted";
    w["ga-disable-"+measurementId]=!permitted;
    if(!permitted){
      w.gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      return;
    }
    if(!document.getElementById("public-site-analytics-tag")){
      w.dataLayer=w.dataLayer||[];
      w.gtag=function(){w.dataLayer!.push(arguments);};
      w.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      w.gtag("consent","update",{analytics_storage:"granted"});
      w.gtag("js",new Date());
      w.gtag("config",measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:window.location.origin+pathname});
      const script=document.createElement("script");script.id="public-site-analytics-tag";script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(measurementId);document.head.appendChild(script);
    }else{w.gtag?.("consent","update",{analytics_storage:"granted"});}
    let referrer="";try{if(document.referrer)referrer=new URL(document.referrer).origin;}catch{}
    w.gtag?.("event","page_view",{page_location:window.location.origin+pathname,page_title:document.title,page_referrer:referrer,send_to:measurementId});
  },[choice, eligible,measurementId,pathname]);
  function decide(value:Choice){try{localStorage.setItem(KEY,value);}catch{}setChoice(value);setOpen(false);}
  if(choice===undefined)return null;
  if(!eligible && !open)return null;
  const button={border:"1px solid #294d70",borderRadius:6,padding:"8px 12px",fontSize:"0.88rem",fontWeight:600,cursor:"pointer"};
  return choice===null||open?<aside aria-label="Website analytics preferences" style={{position:"fixed",zIndex:90,bottom:12,left:12,right:12,maxWidth:410,background:"#fff",color:"#153042",border:"1px solid #b7c9d3",borderRadius:12,padding:16,boxShadow:"0 4px 20px #0002"}}>
    <strong>Optional website analytics</strong><p style={{fontSize:"0.9rem",margin:"8px 0 12px"}}>{adultOnly?"Adult visitors may choose to allow":"With your permission, we use"} Google Analytics to understand visits to public information pages and improve the website. No optional analytics are required to use our site. You can change your choice anytime. <a href="/privacy-policy" style={{textDecoration:"underline"}}>Privacy notice.</a></p><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><button type="button" style={{...button,background:"#294d70",color:"#fff"}} onClick={()=>decide("granted")}>{adultOnly?"Allow (adult visitors)":"Allow analytics"}</button><button type="button" style={{...button,background:"#fff",color:"#153042"}} onClick={()=>decide("denied")}>Decline</button></div></aside>:<button type="button" onClick={()=>setOpen(true)} style={{...button,position:"fixed",left:10,bottom:10,zIndex:80,background:"#fff",color:"#153042",fontSize:"0.72rem"}}>Analytics settings</button>;
}
