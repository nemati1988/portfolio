'use client';

import { socialProfiles } from '@/lib/content';

const links = [['Home','top'],['About','about'],['Selected Work','work'],['What I Do','capabilities'],['Design System','design-systems'],['Process','process']];

function SocialIcon({name}:{name:string}) {
  const paths: Record<string, React.ReactNode> = {
    LinkedIn: <><rect x="3" y="8" width="4" height="13" rx="1"/><circle cx="5" cy="4" r="2"/><path d="M11 21V8h4v2c1-3 7-3 7 3v8h-4v-7c0-3-3-3-3 0v7z"/></>,
    Dribbble: <><circle cx="12" cy="12" r="10"/><path d="M7 3c5 6 8 12 9 18M3 8c6 2 13 0 17-4M3 18c4-7 12-9 19-6"/></>,
    Behance: <><path d="M2 5h5c5 0 5 7 0 7H2V5zm0 7h6c5 0 5 8 0 8H2v-8zM15 5h6M14 15h8c0-6-8-6-8 0s6 6 8 3"/></>,
    Figma: <><path d="M8 2h4v7H8a3.5 3.5 0 010-7zm4 0h4a3.5 3.5 0 010 7h-4zM8 9h4v7H8a3.5 3.5 0 010-7zm4 7v3.5A3.5 3.5 0 118.5 16H12z"/><circle cx="15.5" cy="12.5" r="3.5"/></>,
  };
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Footer() {
  return <footer className="container footer">
    <div className="footer-main">
      <div className="footer-brand">
        <a className="wordmark" href="/" aria-label="Amin Nemati homepage"><img className="brand-logo" src="/brand/amin-nemati-logo.svg" alt="Amin Nemati" width="148" height="35"/></a>
        <nav className="social-links" aria-label="Social profiles">
          {socialProfiles.map(({name,href})=><a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}><SocialIcon name={name}/></a>)}
        </nav>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">{links.map(([label,id]) => <a href={`/#${id}`} key={id}>{label}</a>)}</nav>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Amin Nemati. All Rights Reserved.</span><span>Designed and build with love and passion</span></div>
  </footer>;
}
