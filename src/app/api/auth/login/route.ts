import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const adminEmail    = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  const isValidEmail    = email === adminEmail;
  const isValidPassword = password === adminPassword;

  if (!isValidEmail || !isValidPassword) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true });
  const session = await getIronSession<SessionData>(req, response, sessionOptions);
  session.isLoggedIn = true;
  session.username = adminEmail;
  await session.save();

  return response;
}
