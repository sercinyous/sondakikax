"use client";

import { useEffect, useMemo, useState } from "react";

type Tweet = {
  id: string;
  text: string;
  created_at?: string;
  public_metrics?: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
  };
};

type ApiResponse = {
  data?: Tweet[];
  error?: string;
  details?: unknown;
};

export default function Page() {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/tweets", { cache: "no-store" });
        const json: ApiResponse = await res.json();
        if (!res.ok || json.error) {
          setError(json.error ? `${json.error}\n${JSON.stringify(json.details ?? "", null, 2)}` : JSON.stringify(json, null, 2));
          setTweets([]);
        } else {
          setTweets(json.data ?? []);
        }
      } catch (e: any) {
        setError(String(e?.message ?? e));
        setTweets([]);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const hasTweets = useMemo(() => tweets.length > 0, [tweets]);

  return (
    <main style={{ padding: 18, maxWidth: 820, margin: "0 auto" }}>
      <h1 style={{ margin: 0 }}>Pusholder Tweet Panel (Demo)</h1>
      <p style={{ opacity: 0.75, marginTop: 8 }}>
        Tweetler <code>/api/tweets</code> üzerinden server-side çekilir (Bearer Token client’a çıkmaz).
      </p>

      {loading && <p>Yükleniyor…</p>}

      {!loading && error && (
        <div style={{ border: "1px solid #f0c", padding: 12, borderRadius: 12, whiteSpace: "pre-wrap" }}>
          <b>Hata</b>
          <div style={{ marginTop: 8 }}>{error}</div>
          <p style={{ opacity: 0.75, marginTop: 10 }}>
            Vercel’de <code>X_BEARER_TOKEN</code> ekleyip redeploy yaptığından emin ol. (Local’de <code>.env.local</code>)
          </p>
        </div>
      )}

      {!loading && !error && !hasTweets && <p>Tweet bulunamadı (API boş döndü).</p>}

      {!loading && !error && hasTweets && (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12, marginTop: 14 }}>
          {tweets.map((t) => (
            <li key={t.id} style={{ border: "1px solid #e6e6e6", padding: 14, borderRadius: 14 }}>
              <div style={{ fontSize: 16, lineHeight: 1.4 }}>{t.text}</div>
              <div style={{ display: "flex", gap: 12, marginTop: 10, opacity: 0.75, fontSize: 12 }}>
                {t.created_at && <span>{new Date(t.created_at).toLocaleString("tr-TR")}</span>}
                {t.public_metrics && (
                  <span>
                    💬 {t.public_metrics.reply_count} · 🔁 {t.public_metrics.retweet_count} · ❤️ {t.public_metrics.like_count}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
