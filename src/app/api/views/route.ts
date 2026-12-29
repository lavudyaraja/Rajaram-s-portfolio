import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "redis";

// Vercel adds REDIS_URL when the Redis store is connected to the project.
const ADDRESS = process.env.REDIS_URL;
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|curl|wget|python/i;
const DAY = 86_400;

export const dynamic = "force-dynamic";

function connect() {
  const client = createClient({ url: ADDRESS, disableOfflineQueue: true, socket: { connectTimeout: 4000, reconnectStrategy: false } });
  // Without a listener, a dropped connection would stop the whole function.
  client.on("error", error => console.error("[views]", error.message));
  return client.connect();
}
// One connection is shared by the requests this server instance handles.
let connection: ReturnType<typeof connect> | undefined;
async function redis() {
  const open = await connection?.catch(() => undefined);
  if (!open?.isReady) connection = connect();
  return connection!;
}

async function count(visitor?: string) {
  const client = await redis();
  // One visitor counts once a day.
  if (visitor && await client.set(`seen:${visitor}`, "1", { NX: true, EX: DAY })) return client.incr("views");
  return Number(await client.get("views")) || 0;
}
async function answer(visitor?: string) {
  if (!ADDRESS) return NextResponse.json({ views: null });
  try {
    return NextResponse.json({ views: await count(visitor) });
  } catch (error) {
    console.error("[views]", error);
    return NextResponse.json({ views: null });
  }
}

export async function GET() {
  return answer();
}

/** The visitor's address is only kept as a hash, and only for a day. */
export async function POST(request: NextRequest) {
  const agent = request.headers.get("user-agent") ?? "";
  if (!agent || BOTS.test(agent)) return answer();
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  return answer(createHash("sha256").update(`${ADDRESS}|${address}|${agent}`).digest("hex").slice(0, 32));
}
