import { ContactCards } from '@/components/contact-cards';
import { SwapArrow } from '@/components/swap-arrow';
import { email } from '@/lib/content';

export function ContactSection({number='07',showLabel=true}:{number?:string;showLabel?:boolean}) {
  return <section id="contact" className="container contact section">
    <div className="contact-glow" aria-hidden="true"/>
    {showLabel&&<div className="eyebrow">{number} / LET’S MAKE IT SIMPLE</div>}
    <div className="contact-heading">
      <h2>Have a complex<br/>product to design?<br/><em>Let’s talk.</em></h2>
      <a href={`mailto:${email}`} className="contact-arrow" aria-label="Email Amin Nemati"><SwapArrow size={54}/></a>
    </div>
    <ContactCards/>
  </section>;
}
