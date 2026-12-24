// Sample-only demo. Never inspect submissions or look up legacy jobs.
export async function GET() {
  return Response.json(
    { error: "Video jobs are disabled in this demo." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
