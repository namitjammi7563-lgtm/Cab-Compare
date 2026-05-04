// app/api/fares/route.ts
import { NextRequest, NextResponse } from "next/server";
import { computeFares } from "@/lib/fareEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pickup, drop } = body;

    if (!pickup || !drop) {
      return NextResponse.json(
        { error: "pickup and drop are required" },
        { status: 400 }
      );
    }

    // Simulate network latency for realism
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

    const data = computeFares({ pickup, drop });

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Fare API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Live price refresh endpoint
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const pickup = searchParams.get("pickup");
  const drop = searchParams.get("drop");

  if (!pickup || !drop) {
    return NextResponse.json({ error: "Missing params" }, { status: 400 });
  }

  const data = computeFares({ pickup, drop });
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
