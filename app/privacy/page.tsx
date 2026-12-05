import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Privacy Policy — Invisible", description: "How Invisible collects, uses and protects personal information." };

export default function PrivacyPolicy() {
  return <main className="legal-page">
    <header className="legal-nav"><Link href="/" className="wordmark"><span className="mark"><i/><i/><i/><i/></span>invisible</Link><Link href="/" className="legal-back"><ArrowLeft size={14}/> Back to Invisible</Link></header>
    <article className="legal-document">
      <div className="section-kicker">THE IMPORTANT DETAILS <span>·</span> CONVEX, LLC</div>
      <h1>Privacy <em>policy.</em></h1>
      <p className="legal-lede">Your information deserves the same care as the things you build. This policy explains what Invisible handles, why we handle it and the choices available to you.</p>
      <p className="legal-updated">LAST UPDATED: 5 DECEMBER 2026</p>
      <section><h2>1. Who we are</h2><p>Invisible is a service operated by Convex, LLC (“Convex”, “we”, “us” or “our”). We are responsible for deciding how personal information is used in connection with the Invisible service. Where data protection law applies, Convex acts as the controller for the information described in this policy.</p></section>
      <section><h2>2. Information we collect</h2><ul>
        <li><b>Account information.</b> Details you provide when creating or managing an account, such as your name or workspace name and email address.</li>
        <li><b>Authentication information.</b> Sign-in identifiers and authentication records handled through Firebase Authentication. We do not receive or store your account password in plain text.</li>
        <li><b>Workspace and service information.</b> Information you choose to add to Invisible, such as project, application, deployment, configuration and service metadata, as the relevant features become available.</li>
        <li><b>Technical information.</b> Basic request, device, browser, security and diagnostic information generated when you use the service, such as IP address, timestamps and error information, where made available by our hosting and security providers.</li>
        <li><b>Communications.</b> Information you include when contacting us or requesting assistance.</li>
      </ul><p>Some information is necessary to create an account or provide a requested feature. If you do not provide it, that feature may not work.</p></section>
      <section><h2>3. How we use information</h2><p>We use information to create and secure accounts, authenticate users, operate and maintain Invisible, provide requested workspace features, diagnose faults, prevent abuse, protect the service, respond to requests and meet legal obligations. We may also use limited operational information to understand reliability and improve the service.</p></section>
      <section><h2>4. Cookies and local storage</h2><p>Invisible uses browser storage and an HTTP-only session cookie to keep you signed in and protect authenticated areas. Firebase Authentication may also use browser storage to maintain your sign-in state. These technologies are used for essential service functionality. This site does not currently intentionally use advertising cookies or sell browsing profiles.</p></section>
      <section><h2>5. Service providers and sharing</h2><p>We use third-party providers to operate Invisible, including Firebase Authentication for identity services and Vercel for hosting and application delivery. Those providers may process information on our behalf under their own terms and privacy documentation. We may also disclose information where required by law, to protect users or the service, or as part of a business transfer. We do not sell personal information.</p></section>
      <section><h2>6. International transfers</h2><p>Our providers may process information in countries outside the country where you live. Where data protection law requires safeguards for an international transfer, we will rely on an appropriate transfer mechanism, such as an adequacy decision or approved contractual safeguards.</p></section>
      <section><h2>7. How long we keep information</h2><p>We keep information for as long as reasonably necessary to provide the service, maintain account security, resolve disputes and meet legal obligations. Retention periods depend on the type of information and the feature involved. Some records may remain in provider backups or security logs for a limited period after deletion.</p></section>
      <section><h2>8. Your choices and rights</h2><p>Depending on where you live, you may have rights to access, correct, delete or receive a copy of your personal information, restrict or object to certain processing, or withdraw consent where processing relies on consent. You may also have the right to complain to your local data protection authority. You can manage some account details within the service; for other privacy requests, contact Convex, LLC through the support channel made available in your account or service communications.</p></section>
      <section><h2>9. Security</h2><p>We use technical and organisational measures intended to protect information, including managed authentication and protected session cookies. No online service or transmission method can be guaranteed completely secure. Please keep your sign-in credentials private and tell us if you believe your account has been compromised.</p></section>
      <section><h2>10. Children</h2><p>Invisible is a professional infrastructure service and is not designed for children. Do not use the service if you are not legally able to enter into the applicable agreement.</p></section>
      <section><h2>11. Changes to this policy</h2><p>We may update this policy as Invisible changes. We will update the date at the top of this page and, where appropriate, provide a notice through the service.</p></section>
      <section><h2>12. Contact</h2><p>For questions or requests about this policy or your personal information, contact Convex, LLC through the support channel made available in your Invisible account or service communications.</p></section>
      <div className="legal-end"><span>INVISIBLE, BUT NECCESSARY</span><Link href="/terms">Read the Terms of Service <span>→</span></Link></div>
    </article>
    <footer className="legal-footer"><span>© 2026 CONVEX, LLC</span><span>INVISIBLE — INFRASTRUCTURE, MADE CLEAR</span><span><Link href="/privacy">PRIVACY</Link> · <Link href="/terms">TERMS</Link></span></footer>
  </main>;
}
