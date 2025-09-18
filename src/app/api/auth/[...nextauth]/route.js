import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://localhost:7032/api/Properties", {
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Error en el backend" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { error: "Error desconocido" },
      { status: 500 }
    );
  }
}
