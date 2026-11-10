'use client';
import { useState } from 'react';
import { assets } from '@/lib/assets';
export function Media({id,parallax=true,showSampleLabel=true}:{id:string;parallax?:boolean;showSampleLabel?:boolean}) {
 const a=assets[id]; const [failed,setFailed]=useState(false);
 return <figure className="media-frame" style={{aspectRatio:a.aspectRatio}} data-media={parallax?'':undefined}>
   <div className="media-travel"><div className="media-hover">{failed?<div className="media-fallback">{a.alt}</div>:<img src={a.path} alt={a.alt} width="1000" height="625" loading="lazy" style={{objectPosition:a.focalPosition}} onError={()=>setFailed(true)}/>}</div></div>
   {a.sample&&showSampleLabel&&<span className="sample-label">Sample image</span>}
 </figure>;
}
