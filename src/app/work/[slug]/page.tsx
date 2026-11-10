import type { Metadata } from 'next';
import { Fragment, type CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/content';
import { assets } from '@/lib/assets';
import { Media } from '@/components/media';
import { Motion } from '@/components/motion';
import { IconSun, IconSmartphone, IconFile, IconCalendar, IconClock, IconGlobe, IconArrowUpRight } from '@/components/ui';
import { ContactSection } from '@/components/contact-section';
import { ProjectGallery } from '@/components/project-gallery';

export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const p=projects.find(p=>p.slug===slug);
  return {title:p?.name??'Project not found',description:p?.summary};
}

export default async function Project({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=projects.find(p=>p.slug===slug);
  if(!p)notFound();
  const hasSamples=[`${p.slug}-cover`,...p.gallery.map((_,i)=>`${p.slug}-gallery-${i+1}`)].some(id=>assets[id].sample);
  const emphasizedName = p.slug==='me-time'?'Me Time':p.name;
  const metadata = [
    {label:'SPECIALTIES', value:p.role, icon:IconSun},
    {label:'PLATFORMS', value:p.platform, icon:IconSmartphone},
    {label:'DELIVERABLES', value:p.tags, icon:IconFile},
    {label:'DATE', value:p.year, icon:IconCalendar},
    {label:'DURATION', value:p.duration.replace(/\b[a-z]/g,letter=>letter.toUpperCase()), icon:IconClock},
    {label:'WEBSITE', value:p.external?<a className="case-website-link" href={p.external} target="_blank" rel="noreferrer" aria-label={`View ${p.name} project`}>View project<IconArrowUpRight size={17}/></a>:<span className="case-website-unavailable">Not publicly available</span>, icon:IconGlobe},
  ].filter(item=>item.label!=='WEBSITE'||p.slug==='me-time'||p.slug==='swiftmaids');

  return <Motion><main id="main">
    <article className="container case-study">
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href="/">Home</a><span>/</span><a href="/#work">Selected Work</a><span>/</span><span aria-current="page">{p.name}</span></nav>
      <header className="case-heading"><span className="eyebrow">{p.category}</span><h1>{p.name}</h1></header>
      <dl className="project-meta" style={{'--metadata-columns':metadata.length} as CSSProperties}>
        {metadata.map(({label,value,icon:Icon})=><div key={label} className="case-meta-card"><dt className="eyebrow"><Icon size={17}/>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="case-cover"><Media id={`${p.slug}-cover`} parallax={false} showSampleLabel={false}/></div>
      <section className="case-overview" id="project-overview">
        <div>
          <h2>Project overview</h2><p>{p.overview.split(emphasizedName).map((text,i)=><Fragment key={i}>{i>0&&<strong>{emphasizedName}</strong>}{text}</Fragment>)}</p>
          {hasSamples&&<p className="muted">These illustrative previews will be replaced with original project images. No measured outcomes are claimed.</p>}
        </div>
      </section>
      <ProjectGallery slug={p.slug} titles={p.gallery}/>
    </article>
    <ContactSection showLabel={false}/>
  </main></Motion>;
}
