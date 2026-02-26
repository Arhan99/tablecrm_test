import { createNomenclature } from "@/lib/Tablecrm";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await createNomenclature(body);
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Ошибка создания товара";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
