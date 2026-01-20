import { NextResponse } from "next/server";

export const runtime = "nodejs";

const X_API_BASE = "https://api.x.com/2";

export async function GET() {
  const token = process.env.X_BEARER_TOKEN;
  const username = process.env.X_USERNAME || "pusholder";

  if (!token) {
    return NextResponse.json(
      { error: "Missing X_BEARER_TOKEN in env" },
      { status: 500 }
    );
  }

  // 1) Username -> user id
  const userRes = await fetch(`${X_API_BASE}/users/by/username/${username}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  const userJson = await userRes.json();

  if (!userRes.ok) {
    return NextResponse.json(
      { error: "User lookup failed", details: userJson },
      { status: userRes.status }
    );
  }

  const userId = userJson?.data?.id as string | undefined;
  if (!userId) {
    return NextResponse.json(
      { error: "User id not found", details: userJson },
      { status: 500 }
    );
  }

  // 2) Latest tweets (exclude replies/retweets?)
  const tweetsRes = await fetch(
    `${X_API_BASE}/users/${userId}/tweets?max_results=10&tweet.fields=created_at,public_metrics&exclude=retweets,replies`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }
  );

  const tweetsJson = await tweetsRes.json();

  if (!tweetsRes.ok) {
    return NextResponse.json(
      { error: "Tweets fetch failed", details: tweetsJson },
      { status: tweetsRes.status }
    );
  }

  return NextResponse.json(tweetsJson);
}
