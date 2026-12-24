// País de la IP según Vercel; no se guarda.
export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country") ?? "";
  return Response.json({ country }, { headers: { "cache-control": "private, no-store" } });
}
