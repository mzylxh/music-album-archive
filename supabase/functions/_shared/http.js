const DEFAULT_ORIGINS = [
  "https://mzylxh.github.io",
  "http://127.0.0.1:5500",
  "http://localhost:5500",
  "http://127.0.0.1:8000",
  "http://localhost:8000",
];

export function corsHeaders(request) {
  const origin = request.headers.get("origin") || "";
  const configured = (Deno.env.get("SITE_ORIGINS") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const allowed = configured.length ? configured : DEFAULT_ORIGINS;
  const permit = allowed.includes(origin) || origin === "null";
  return {
    "Access-Control-Allow-Origin": permit ? origin : allowed[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

export function jsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export function isAllowedOrigin(request) {
  const origin = request.headers.get("origin") || "";
  if (!origin) return true;
  const configured = (Deno.env.get("SITE_ORIGINS") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const allowed = configured.length ? configured : DEFAULT_ORIGINS;
  return origin === "null" || allowed.includes(origin);
}

export async function readJsonBody(request, maxBytes = 1000000) {
  const length = Number(request.headers.get("content-length") || "0");
  if (length > maxBytes) throw new Error("payload_too_large");
  const text = await request.text();
  if (new TextEncoder().encode(text).length > maxBytes) throw new Error("payload_too_large");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("invalid_json");
  }
}

export function isUuid(value) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu.test(value);
}

export function errorResponse(code, message, headers, status = 400, field = null, retryAfter = null) {
  const error = { code, message };
  if (field) error.field = field;
  if (retryAfter) error.retryAfter = retryAfter;
  return jsonResponse({ ok: false, error }, status, headers);
}
