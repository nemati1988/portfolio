'use client';

import { Card, CardBody } from '@kashi-ui/react';
import { IconMail, IconPhone, IconSend, IconArrowUpRight } from '@kashi-ui/icons/react';
import { email, contactPreferences } from '@/lib/content';

const channels = [
  { title: 'Email', value: email, description: 'Best for project inquiries and collaborations', action: 'Click to open', href: `mailto:${email}`, icon: IconMail },
  { title: 'Phone', value: '(+98) 915 474 1924', description: 'Available for professional conversations', action: 'Click to call', href: 'tel:+989154741924', icon: IconPhone },
  { title: 'Telegram', value: 'amin_nemati', description: 'Quickest way to start a conversation', action: 'Open chat', href: 'https://t.me/amin_nemati', icon: IconSend },
];

export function ContactCards() {
  return <>
    <div className="contact-cards">
      {channels.map(({ title, value, description, action, href, icon: Icon }) => <Card key={title} className="contact-card" padding="none">
        <CardBody>
          <span className="icon-box"><Icon size={24}/></span>
          <h3>{title}</h3><p className="contact-value">{value}</p><p>{description}</p>
          <a className="contact-card-link" href={href} {...(title === 'Telegram' ? { target: '_blank', rel: 'noreferrer' } : {})} aria-label={`${action}: ${title}`}>
            {action}<IconArrowUpRight size={18}/>
          </a>
        </CardBody>
      </Card>)}
    </div>
    <div className="opportunities"><h3>Currently Open To</h3><div>{contactPreferences.openTo.map(label => <span key={label}>{label}</span>)}</div></div>
  </>;
}
