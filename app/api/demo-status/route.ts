import { NextResponse } from "next/server"
import { isDbAvailable } from "@/lib/demo"

export const dynamic = "force-dynamic"

// Le dice al front si la app está funcionando con datos de ejemplo
export async function GET() {
  return NextResponse.json({ demo: !(await isDbAvailable()) })
}
