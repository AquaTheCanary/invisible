import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function Signup() {
  return <main className="auth-shell">
    <section className="auth-aside signup-aside">
      <Link href="/" className="wordmark auth-wordmark"><span className="mark"><i/><i/><i/><i/></span>invisible</Link>
      <div className="auth-aside-copy"><div className="eyebrow"><span/> A BETTER PLACE TO BUILD</div><h1>Make room<br/>for the <em>work.</em></h1><p>Bring your apps, services and infrastructure into one clear workspace.</p></div>
      <div className="auth-aside-foot"><span>INVISIBLE, BUT NECCESSARY</span><span>CONVEX, LLC · 2026</span></div>
    </section>
    <section className="auth-main">
      <Link href="/" className="back-home"><ArrowLeft size={15}/> Back to home</Link>
      <div className="auth-form-wrap">
        <div className="auth-icon"><Layers size={19}/></div>
        <div className="section-kicker">GET STARTED</div>
        <h2>Create your workspace</h2>
        <p className="auth-sub">A home for everything you're building.</p>
        <AuthForm mode="signup"/>
        <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>
      </div>
      <div className="auth-legal">BY CONTINUING YOU AGREE TO OUR <span>·</span> <Link href="/terms">TERMS</Link> <span>·</span> <Link href="/privacy">PRIVACY POLICY</Link></div>
    </section>
  </main>;
}