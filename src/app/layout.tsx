import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { KashiProvider } from '@kashi-ui/react';
import '@kashi-ui/css';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Header, Chat, Footer } from '@/components/shell';
import { CursorGlow } from '@/components/cursor-glow';
import { CardSpotlights } from '@/components/card-spotlights';
export const metadata:Metadata={title:{default:'Amin Nemati — Digital Product Designer',template:'%s — Amin Nemati'},description:'Product design, clear interfaces, and design systems. Explore selected work by Amin Nemati, a Product Designer based in Mashhad, Iran.'};
const outfit = localFont({src:'./fonts/Outfit-Variable.ttf',variable:'--font-outfit',weight:'100 900',display:'swap',fallback:['Arial','sans-serif']});
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" dir="ltr" data-theme="dark" className={outfit.variable}><body><KashiProvider locale="en"><a href="#main" className="skip-link">Skip to content</a><Header/>{children}<Footer/><div className="floating-actions"><Chat/></div><CursorGlow/><CardSpotlights/></KashiProvider></body></html>;}
