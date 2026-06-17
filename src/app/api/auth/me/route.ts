import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function GET(req: NextRequest) {
  const response = NextResponse.json({});
  const session = await getIronSession<SessionData>(req, response, sessionOptions);
  return NextResponse.json({
    isLoggedIn: session.isLoggedIn ?? false,
    username: session.username ?? null,
  });
}
