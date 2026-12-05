import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function Login() {
  return <main className="auth-shell">
    <section className="auth-aside">
      <Link href="/" className="wordmark auth-wordmark"><span className="mark"><i/><i/><i/><i/></span>invisible</Link>
      <div className="auth-aside-copy"><div className="eyebrow"><span/> YOUR INFRASTRUCTURE, IN FOCUS</div><h1>Good to have<br/>you <em>back.</em></h1><p>Your services are waiting. Pick up right where you left off.</p></div>
      <div className="auth-aside-foot"><span>INVISIBLE, BUT NECCESSARY</span><span>CONVEX, LLC · 2026</span></div>
    </section>
    <section className="auth-main">
      <Link href="/" className="back-home"><ArrowLeft size={15}/> Back to home</Link>
      <div className="auth-form-wrap">
        <div className="auth-icon"><LockKeyhole size={19}/></div>
        <div className="section-kicker">WORKSPACE ACCESS</div>
        <h2>Sign in to Invisible</h2>
        <p className="auth-sub">Access your projects, deployments and services.</p>
        <AuthForm mode="login"/>
        <p className="auth-switch">New to Invisible? <Link href="/signup">Create an account</Link></p>
      </div>
      <div className="auth-legal">SECURE WORKSPACE ACCESS <span>·</span> <Link href="/privacy">PRIVACY</Link> <span>·</span> <Link href="/terms">TERMS</Link></div>
    </section>
  </main>;
}