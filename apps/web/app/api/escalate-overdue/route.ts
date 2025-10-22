export const runtime = "edge";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  // Expected body: { orgId, items: [{ id, type, dueAt }] }
  // TODO: write to NotificationOutbox and surface on Founders dashboard
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
