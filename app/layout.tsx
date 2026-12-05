import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Invisible — Invisible, but neccessary',description:'Infrastructure, made clear. A home for applications, services and deployments.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
