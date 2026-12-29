import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

// Counts visits in Upstash Redis. Vercel adds the address and the token when the store is
// connected, and puts a prefix before the names when one was typed there.
const setting = (...endings: string[]) => {
  const name = Object.keys(process.env).find(key => endings.some(ending => key.endsWith(ending)) && process.env[key]);
  return name ? process.env[name] : undefined;
};
const URL = setting("KV_REST_API_URL", "REDIS_REST_URL");
const TOKEN = setting("KV_REST_API_TOKEN", "REDIS_REST_TOKEN");
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|curl|wget|python/i;
const DAY = 86_400;

export const dynamic = "force-dynamic";

async function redis<T>(...command: (string | number)[]): Promise<T> {
  const response = await fetch(URL!, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(command), cache: "no-store" });
  if (!response.ok) throw new Error(`Redis answered ${response.status}`);
  return (await response.json()).result as T;
}
const total = async () => Number(await redis<string | null>("GET", "views")) || 0;
const failed = (error: unknown) => { console.error("[views]", error); return NextResponse.json({ views: null }); };

export async function GET() {
  if (!URL || !TOKEN) return NextResponse.json({ views: null });
  try { return NextResponse.json({ views: await total() }); } catch (error) { return failed(error); }
}

/** One visitor counts once a day. The address is only kept as a hash, and only for that day. */
export async function POST(request: NextRequest) {
  if (!URL || !TOKEN) return NextResponse.json({ views: null });
  try {
    const agent = request.headers.get("user-agent") ?? "";
    if (!agent || BOTS.test(agent)) return NextResponse.json({ views: await total() });
    const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
    const visitor = createHash("sha256").update(`${TOKEN}|${address}|${agent}`).digest("hex").slice(0, 32);
    const first = await redis<string | null>("SET", `seen:${visitor}`, 1, "NX", "EX", DAY);
    return NextResponse.json({ views: first ? await redis<number>("INCR", "views") : await total() });
  } catch (error) { return failed(error); }
}
