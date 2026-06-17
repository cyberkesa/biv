import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { validateLeadInput } from "@/lib/lead";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const result = validateLeadInput({
    name: typeof payload.name === "string" ? payload.name : undefined,
    phone: typeof payload.phone === "string" ? payload.phone : undefined,
    source: typeof payload.source === "string" ? payload.source : undefined,
    consent: payload.consent === true,
  });

  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  const entry = {
    ...result.data,
    createdAt: new Date().toISOString(),
  };

  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "leads.jsonl"),
      `${JSON.stringify(entry)}\n`,
      "utf8",
    );
  } catch {
    return Response.json(
      { error: "Не удалось сохранить заявку. Попробуйте позвонить нам." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
