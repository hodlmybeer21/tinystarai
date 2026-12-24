// Sample-only demo. Never inspect submissions or look up legacy jobs.
export async function POST() {
  return Response.json(
    { error: "Uploads are disabled in this demo." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
