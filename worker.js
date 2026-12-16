// MKsync website worker. Static pages are served by the assets binding.
// Only /api/* runs this code: it stores opted-in, anonymous IT Readiness results
// (sector index, score, month) and serves the aggregated sector scoreboard.
import { DurableObject } from "cloudflare:workers";

const MIN_N = 5; // an average is published only when a sector has at least this many results
const SECTORS = 8;
const MAX_PER_IP_PER_DAY = 3;

function cairoNow() {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return { day: p, month: p.slice(0, 7) };
}
async function sha(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
}
function json(o, status = 200, extra = {}) {
  return new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", ...extra } });
}

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS results (id INTEGER PRIMARY KEY AUTOINCREMENT, month TEXT NOT NULL, sector INTEGER NOT NULL, score INTEGER NOT NULL, ts TEXT NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS seen (h TEXT NOT NULL, day TEXT NOT NULL)");
  }
  add(sector, score, ipHash) {
    const { day, month } = cairoNow();
    this.sql.exec("DELETE FROM seen WHERE day < date(?, '-2 day')", day);
    const c = this.sql.exec("SELECT count(*) AS c FROM seen WHERE h = ? AND day = ?", ipHash, day).one().c;
    if (c >= MAX_PER_IP_PER_DAY) return false;
    this.sql.exec("INSERT INTO seen (h, day) VALUES (?, ?)", ipHash, day);
    this.sql.exec("INSERT INTO results (month, sector, score, ts) VALUES (?, ?, ?, ?)", month, sector, score, new Date().toISOString());
    return true;
  }
  board(month) {
    const rows = this.sql.exec("SELECT sector, count(*) AS n, avg(score) AS avg FROM results WHERE month = ? GROUP BY sector", month).toArray();
    const all = this.sql.exec("SELECT count(*) AS n, avg(score) AS avg FROM results WHERE month = ?", month).one();
    const months = this.sql.exec("SELECT DISTINCT month FROM results ORDER BY month DESC LIMIT 12").toArray().map((r) => r.month);
    const sectors = [];
    for (let i = 0; i < SECTORS; i++) {
      const r = rows.find((x) => x.sector === i);
      const n = r ? r.n : 0;
      sectors.push({ i, n, avg: n >= MIN_N ? Math.round(r.avg) : null });
    }
    return { month, minN: MIN_N, total: all.n, overall: all.n >= MIN_N ? Math.round(all.avg) : null, sectors, months };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const stub = env.STORE.get(env.STORE.idFromName("main"));
    if (url.pathname === "/api/result" && request.method === "POST") {
      const origin = request.headers.get("origin") || "";
      if (origin && !/^https:\/\/(www\.)?mksync-eg\.com$/.test(origin) && !/\.workers\.dev$/.test(new URL(origin).hostname)) return json({ ok: false }, 403);
      let b;
      try { b = JSON.parse(await request.text()); } catch (e) { return json({ ok: false }, 400); }
      const sector = Number.isInteger(b.sector) ? b.sector : -1;
      const score = Number.isInteger(b.score) ? b.score : -1;
      if (b.statsOk !== true || sector < 0 || sector >= SECTORS || score < 0 || score > 100) return json({ ok: false }, 400);
      const ip = request.headers.get("cf-connecting-ip") || "x";
      const stored = await stub.add(sector, score, await sha("mks-salt-1|" + ip));
      return json({ ok: true, stored });
    }
    if (url.pathname === "/api/scoreboard" && request.method === "GET") {
      let month = url.searchParams.get("month") || cairoNow().month;
      if (!/^\d{4}-\d{2}$/.test(month)) month = cairoNow().month;
      return json(await stub.board(month), 200, { "cache-control": "public, max-age=300" });
    }
    if (url.pathname.startsWith("/api/")) return json({ ok: false }, 404);
    // Human visitors get the site's own 404 page, never a raw JSON body.
    const notFoundPath = url.pathname.startsWith("/ar/") ? "/ar/404.html" : "/404.html";
    const page = await env.ASSETS.fetch(new URL(notFoundPath, url.origin).toString());
    return new Response(page.body, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  },
};
