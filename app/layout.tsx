import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Invisible — Invisible, but neccessary',description:'Deploy, operate and understand your application infrastructure.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
