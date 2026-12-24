// Closed on 24 Dec 2026: this project is no longer in use. Nothing saved was deleted.
// Before bringing it back, revert this commit and add a server-side sign-in.

export const dynamic = 'force-dynamic';

function closed() {
  return Response.json(
    { success: false, error: 'This service is closed.' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function GET() {
  return closed();
}

export async function POST() {
  return closed();
}
