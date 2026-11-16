import Link from 'next/link';
import { Button, Card, CardBody, IconArrowUpRight, IconArrowRight, IconLayers, IconPenTool, IconSearch, IconCode, IconSparkles } from '@/components/ui';
import { Media } from '@/components/media';
import { Motion } from '@/components/motion';
import { ContactSection } from '@/components/contact-section';
import { SwapArrow } from '@/components/swap-arrow';
import { HeroGrid } from '@/components/hero-grid';
import { intro, projects, services, process, ai, bio, experience, credentials, contactPreferences } from '@/lib/content';
import './home.css';

const icons = [IconPenTool, IconSparkles, IconLayers, IconSearch, IconArrowRight, IconCode];
const aiIcons = [IconSearch, IconSparkles, IconPenTool, IconCode];

function Heading({ title, description }: { title: string; description?: string }) {
  return <div className="section-heading">
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

export default function Home() {
  return <Motion><main id="main" className="portfolio-home" tabIndex={-1}>
    <section className="hero" id="top">
      <div className="hero-decoration" aria-hidden="true">
        <HeroGrid/><div className="hero-glows"/>
        <div className="hero-particles"><i>+</i><i>✧</i><i>+</i><i>✧</i><i>+</i><i>✧</i><i>+</i><i>✧</i></div>
      </div>
      <div className="container hero-content">
        <span className="role-pill"><span/>{contactPreferences.availability}</span>
        <h1>I make complex products<br/><em>easier to use.</em></h1>
        <p>{intro}</p>
        <div className="hero-actions">
          <Button href="#work" className="accent-button" shape="pill" size="lg" iconEnd={<IconArrowRight size={17}/>}>View Showcases</Button>
          <Button href="#contact" className="hero-contact-button" shape="pill" variant="outline" size="lg" iconEnd={<IconArrowUpRight size={17}/>}>Get in Touch</Button>
        </div>
        <a className="scroll-cue" href="#work"><span/>SCROLL TO EXPLORE</a>
      </div>
    </section>

    <section id="about" className="container section">
      <div className="about-grid">
        <div className="portrait"><Media id="amin-portrait" parallax={false} showSampleLabel={false} priority/></div>
        <div>
          <Heading title="About Me"/>
          {bio.map(p => <p className="bio" key={p}>{p}</p>)}
          <dl className="about-facts">
            <div><dt>Based in</dt><dd>Mashhad, Iran (Ready to relocate)</dd></div>
            <div><dt>Specialities</dt><dd>UI/UX · Design Systems · Figma · Prototyping</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section id="experience" className="container section">
      <Heading title="Experiences"/>
      <div className="experience-grid">
        <div className="timeline">
          <div className="timeline-track" aria-hidden="true"><span className="timeline-fill"/></div>
          {experience.map(([org, role, date]) => <article key={org} className="timeline-entry">
            <span className="timeline-marker" aria-hidden="true"/><span className="experience-date">{date}</span>
            <h3>{org}</h3><p>{role}</p>
          </article>)}
        </div>
        <div className="credentials">
          {credentials.map(([title, description]) => <Card key={title} className="credential"><CardBody><h3>{title}</h3><p>{description}</p></CardBody></Card>)}
        </div>
      </div>
    </section>

    <section id="work" className="container section">
      <Heading title="Showcases" description="Selected product design work across mobile apps, dashboards, design systems, and websites."/>
      <div className="work-grid">
        {projects.map((p, i) => <Card className={`project-card ${i === 0 ? 'featured' : ''}`} padding="none" key={p.slug}>
          <Media id={`${p.slug}-home-cover`} parallax={false} showSampleLabel={false}/>
          <div className="project-copy">
            <span className="project-category">{p.category}</span><h3>{p.name}</h3>
            <Link href={`/work/${p.slug}`} className="project-link" aria-label={`View ${p.name} project`}><span className="circle-arrow" aria-hidden="true"><SwapArrow size={21}/></span></Link>
          </div>
        </Card>)}
      </div>
    </section>

    <section id="capabilities" className="container section">
      <Heading title="What I Do" description="I help teams clarify product problems, design usable interfaces, and turn design decisions into work that engineers can build."/>
      <div className="services-grid">
        {services.map(([name, description], i) => {
          const Icon = icons[i];
          return <Card className="service-card" key={name}><CardBody>
            <span className="icon-box" aria-hidden="true"><Icon size={22}/></span>
            <div><h3>{name}</h3><p>{description}</p></div>
          </CardBody></Card>;
        })}
      </div>
    </section>

    <section id="process" className="container section">
      <Heading title="My Design Process" description="A clear direction, thoughtful exploration, and close collaboration."/>
      <ol className="process-grid">
        {process.map(([title, description], i) => <li key={title}>
          <span className="process-marker" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p>
        </li>)}
      </ol>
      <div className="ai-area">
        <h3>How I Use AI in Design</h3>
        <div className="ai-grid">
          {ai.map(([title, description], i) => {
            const Icon = aiIcons[i];
            return <Card className="ai-card" key={title}><CardBody>
              <span className="icon-box" aria-hidden="true"><Icon size={23}/></span>
              <h4>{title}</h4><p>{description}</p>
            </CardBody></Card>;
          })}
        </div>
      </div>
    </section>

    <ContactSection showLabel={false}/>
  </main></Motion>;
}
