"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  GithubAuthProvider,
  GoogleAuthProvider,
  OAuthProvider,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { ArrowRight, Github, LoaderCircle } from "lucide-react";
import { getFirebaseAuth } from "@/lib/firebase";

type Props = { mode: "login" | "signup" };

export default function AuthForm({ mode }: Props) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function establishSession(user: { getIdToken: (forceRefresh?: boolean) => Promise<string> }) {
    const token = await user.getIdToken(true);
    const response = await fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ idToken: token }),
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || "Your account was verified, but the Invisible session could not be created. Check the Firebase Admin settings in Vercel.");
    }
    router.replace("/dashboard");
    router.refresh();
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await action();
    } catch (cause) {
      const code = (cause as { code?: string }).code;
      const friendly: Record<string, string> = {
        "auth/invalid-credential": "The email or password is incorrect.",
        "auth/email-already-in-use": "An account already exists with this email.",
        "auth/weak-password": "Choose a stronger password (at least 6 characters).",
        "auth/invalid-email": "Enter a valid email address.",
        "auth/popup-closed-by-user": "The sign-in window was closed before completion.",
        "auth/account-exists-with-different-credential": "An account already exists with this email using another sign-in method.",
        "auth/unauthorized-domain": "This domain is not authorised in Firebase Authentication.",
        "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase Authentication.",
      };
      setError((code && friendly[code]) || (cause instanceof Error ? cause.message : "Something went wrong. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await run(async () => {
      const auth = getFirebaseAuth();
      await setPersistence(auth, browserLocalPersistence);
      if (mode === "signup") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (workspace.trim()) await updateProfile(credential.user, { displayName: workspace.trim() });
        await establishSession(credential.user);
      } else {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        await establishSession(credential.user);
      }
    });
  }

  async function providerSignIn(provider: "google" | "github" | "microsoft") {
    await run(async () => {
      const auth = getFirebaseAuth();
      await setPersistence(auth, browserLocalPersistence);
      const selected = provider === "google"
        ? new GoogleAuthProvider()
        : provider === "github"
          ? new GithubAuthProvider()
          : new OAuthProvider("microsoft.com");
      await signInWithPopup(auth, selected);
      if (!auth.currentUser) throw new Error("Firebase did not return a signed-in user.");
      await establishSession(auth.currentUser);
    });
  }

  async function resetPassword() {
    await run(async () => {
      if (!email.trim()) throw new Error("Enter your email address first.");
      await sendPasswordResetEmail(getFirebaseAuth(), email.trim());
      setMessage("Password reset email sent. Check your inbox.");
    });
  }

  return (
    <>
      <form onSubmit={submit}>
        {mode === "signup" && <>
          <label htmlFor="workspace">Workspace name</label>
          <input id="workspace" value={workspace} onChange={e => setWorkspace(e.target.value)} placeholder="Your team or company" autoComplete="organization" required />
        </>}
        <label htmlFor={mode === "login" ? "email" : "signup-email"}>{mode === "login" ? "Email address" : "Work email"}</label>
        <input id={mode === "login" ? "email" : "signup-email"} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" required />
        <label htmlFor={mode === "login" ? "password" : "signup-password"}>{mode === "login" ? "Password" : "Create a password"}</label>
        <input id={mode === "login" ? "password" : "signup-password"} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={mode === "login" ? "Enter your password" : "At least 6 characters"} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={6} required />
        {mode === "login" && <div className="auth-options"><span className="remember">Protected by Firebase Authentication</span><button type="button" className="auth-text-button" onClick={resetPassword}>Forgot password?</button></div>}
        <button type="submit" className="auth-submit" disabled={busy}>{busy ? <LoaderCircle size={16} className="auth-spinner" /> : null}{mode === "login" ? "Continue" : "Create workspace"} {!busy && <ArrowRight size={16}/>}</button>
      </form>
      <div className="auth-divider"><span/> OR CONTINUE WITH <span/></div>
      <div className="auth-providers">
        <button type="button" onClick={() => providerSignIn("google")} disabled={busy}><span className="google-g">G</span> Google</button>
        <button type="button" onClick={() => providerSignIn("github")} disabled={busy}><Github size={16}/> GitHub</button>
        <button type="button" onClick={() => providerSignIn("microsoft")} disabled={busy}><span className="microsoft-mark"><i/><i/><i/><i/></span> Microsoft</button>
      </div>
      {error && <p className="auth-feedback error" role="alert">{error}</p>}
      {message && <p className="auth-feedback success" role="status">{message}</p>}
    </>
  );
}
