import { NextRequest, NextResponse } from "next/server";
import { extractAuthToken, verifyAdminToken, enforceRateLimit } from "@/lib/auth";
import {
  fetchShowcaseSettingsRaw,
  updateShowcaseSettings,
} from "@/lib/settings-service";

export const dynamic = "force-dynamic";

export type { ShowcaseSettings } from "@/lib/settings-service";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

export async function GET() {
  try {
    const settings = await fetchShowcaseSettingsRaw();
    return NextResponse.json(settings, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error("[api/settings] GET error:", err);
    return NextResponse.json(
      { error: "Failed to load settings" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: NextRequest) {
  const rateLimitError = enforceRateLimit(req, "admin-settings", 30, 60000);
  if (rateLimitError) return rateLimitError;

  const token = extractAuthToken(req);
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      { error: "Unauthorized access: invalid admin token" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = await req.json();
    const { settings } = await updateShowcaseSettings(body);

    return NextResponse.json(
      { success: true, settings },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[api/settings] POST error:", err);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
