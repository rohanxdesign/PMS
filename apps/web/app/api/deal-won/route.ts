export const runtime = "edge";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  // Expected body: { orgId, dealId, clientId, title }
  // TODO: create Project in DB and enqueue notifications
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
