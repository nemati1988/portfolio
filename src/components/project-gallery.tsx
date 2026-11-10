'use client';

import { useState } from 'react';
import { Dialog } from '@kashi-ui/react';
import { assets, type Asset } from '@/lib/assets';
import { Media } from '@/components/media';

export function ProjectGallery({slug,titles}:{slug:string;titles:string[]}) {
  const [active,setActive]=useState<Asset|null>(null);
  const [failed,setFailed]=useState(false);
  const close=()=>setActive(null);
  return <>
    <section className="case-gallery" id="project-gallery" aria-label="Project gallery">
      {titles.map((title,i)=>{
        const id=`${slug}-gallery-${i+1}`;
        const asset=assets[id];
        return <div key={id} className="case-figure">
          <a className="gallery-trigger" href={asset.path} aria-label={`Open image ${i+1}: ${asset.alt}`} aria-haspopup="dialog" onClick={event=>{
            if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
            event.preventDefault();setFailed(false);setActive(asset);
          }}>
            <Media id={id} parallax={false} showSampleLabel={false}/>
          </a>
        </div>;
      })}
    </section>
    <Dialog className="gallery-lightbox" open={active!==null} onOpenChange={open=>{if(!open)close();}} title="Project image preview" closeLabel="Close image" size="full">
      <div className="lightbox-stage" data-lenis-prevent onClick={event=>{if(event.target===event.currentTarget)close();}}>
        {active&&(failed?<p role="alert">This image could not be loaded. <a href={active.path}>Open original image</a></p>:<img className="lightbox-image" src={active.path} alt={active.alt} onError={()=>setFailed(true)}/>)}
      </div>
    </Dialog>
  </>;
}
