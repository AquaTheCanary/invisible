import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
const SESSION_COOKIE = "__invisible_session";
const EXPIRES_IN = 14 * 24 * 60 * 60 * 1000;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  try {
    const body = await request.json();
    if (typeof body.idToken !== "string" || !body.idToken) {
      return NextResponse.json({ error: "A Firebase ID token is required." }, { status: 400 });
    }
    const auth = getFirebaseAdminAuth();
    await auth.verifyIdToken(body.idToken, true);
    const sessionCookie = await auth.createSessionCookie(body.idToken, { expiresIn: EXPIRES_IN });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: EXPIRES_IN / 1000,
    });
    return response;
  } catch (error) {
    console.error("Invisible session creation failed:", error);
    return NextResponse.json({ error: "Firebase could not verify this sign-in. Check the Firebase Admin credentials and project ID configured in Vercel." }, { status: 401 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
