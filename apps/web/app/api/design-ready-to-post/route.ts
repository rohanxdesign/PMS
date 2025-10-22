export const runtime = "edge";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  // Expected body: { orgId, taskId }
  // TODO: update Marketing calendar/task and notify
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
