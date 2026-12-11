// Vercel Serverless Function — /api/comments
// Menyimpan komentar di Supabase (tabel "comments", lihat supabase.sql).
// GET    /api/comments            → daftar komentar (terbaru dulu)
// POST   /api/comments            → tambah komentar { name, role, message, color }
// DELETE /api/comments?id=...     → hapus (header x-admin-key = env ADMIN_KEY)
//
// Environment Variables di Vercel:
//   SUPABASE_URL               → Project URL, mis. https://xxxx.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY  → secret / service_role key (JANGAN taruh di script.js)
//   ADMIN_KEY                  → (opsional) kata sandi untuk menghapus komentar

import { createHash } from "node:crypto";

const SB_URL = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || "";
const TABLE = process.env.COMMENTS_TABLE || "comments";
const COLORS = ["yellow", "pink", "blue", "green"];
const FIELDS = "id,name,role,message,color,created_at";

async function sb(path, { method = "GET", body, prefer } = {}) {
  const headers = { apikey: SB_KEY, "Content-Type": "application/json" };
  if (SB_KEY.startsWith("eyJ")) headers.Authorization = `Bearer ${SB_KEY}`; // key lama (JWT)
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  const data = text ? JSON.parse(text) : null;
  if (!r.ok) throw new Error(data?.message || `Supabase error ${r.status}`);
  return data;
}

const toClient = (row) => ({
  id: row.id, name: row.name, role: row.role || "", message: row.message,
  color: row.color, createdAt: Date.parse(row.created_at),
});
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (!SB_URL || !SB_KEY) {
    return res.status(503).json({ error: "Database komentar belum terhubung." });
  }

  try {
    if (req.method === "GET") {
      const rows = await sb(`${TABLE}?select=${FIELDS}&order=created_at.desc&limit=300`);
      return res.status(200).json(rows.map(toClient));
    }

    if (req.method === "POST") {
      let body = req.body;
      if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
      body = body || {};

      // jebakan bot: kalau field tersembunyi terisi, pura-pura sukses
      if (body.website) return res.status(201).json({ id: "ok", name: "", message: "", createdAt: Date.now() });

      const name = clean(body.name, 40);
      const role = clean(body.role, 40);
      const message = clean(body.message, 500);
      const color = COLORS.includes(body.color) ? body.color : "yellow";
      if (!name) return res.status(400).json({ error: "Nama wajib diisi." });
      if (message.length < 2) return res.status(400).json({ error: "Pesan terlalu pendek." });

      // batas: maksimal 3 pesan per menit per orang (IP disimpan dalam bentuk hash)
      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
      const ipHash = createHash("sha256").update(ip + SB_URL).digest("hex").slice(0, 32);
      const since = new Date(Date.now() - 60_000).toISOString();
      const recent = await sb(`${TABLE}?select=id&ip_hash=eq.${ipHash}&created_at=gte.${encodeURIComponent(since)}&limit=4`);
      if (recent.length >= 3) return res.status(429).json({ error: "Terlalu cepat, tunggu sebentar ya." });

      const [row] = await sb(`${TABLE}?select=${FIELDS}`, {
        method: "POST",
        body: { name, role, message, color, ip_hash: ipHash },
        prefer: "return=representation",
      });
      return res.status(201).json(toClient(row));
    }

    if (req.method === "DELETE") {
      const adminKey = process.env.ADMIN_KEY;
      if (!adminKey || req.headers["x-admin-key"] !== adminKey) {
        return res.status(401).json({ error: "Tidak diizinkan." });
      }
      const id = String(req.query?.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: "ID tidak valid." });
      const deleted = await sb(`${TABLE}?id=eq.${id}&select=id`, { method: "DELETE", prefer: "return=representation" });
      if (!deleted.length) return res.status(404).json({ error: "Pesan tidak ditemukan." });
      return res.status(200).json({ ok: true });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "Method tidak didukung." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server lagi error, coba lagi nanti." });
  }
}
