import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const schema = z.object({
  projectType: z.string().min(1).max(60),
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(60).optional().or(z.literal("")),
  company: z.string().max(160).optional().or(z.literal("")),
  message: z.string().max(4000).optional().or(z.literal("")),
  preferredTime: z.string().max(40).optional().or(z.literal("")),
  locale: z.string().max(5).optional(),
});

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation" }, { status: 422 });
  }

  const d = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  const from =
    process.env.CONTACT_EMAIL_FROM ??
    "Digital-Present <onboarding@resend.dev>";

  if (!apiKey || !to) {
    // Not configured yet — never lose a lead silently in development.
    console.warn("[contact] RESEND not configured; lead:", d);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const rows: [string, string][] = [
    ["Projekt", d.projectType],
    ["Name", d.name],
    ["E-Mail", d.email],
    ["Telefon", d.phone || "—"],
    ["Unternehmen", d.company || "—"],
    ["Erreichbarkeit", d.preferredTime || "—"],
    ["Sprache", d.locale || "de"],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:560px">
      <h2 style="margin:0 0 16px">Neue Anfrage über digital-present.de</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr>
                 <td style="padding:8px 12px 8px 0;color:#6b7280;white-space:nowrap;vertical-align:top">${k}</td>
                 <td style="padding:8px 0"><strong>${esc(v)}</strong></td>
               </tr>`,
          )
          .join("")}
      </table>
      ${
        d.message
          ? `<p style="margin:20px 0 6px;color:#6b7280">Nachricht</p>
             <p style="white-space:pre-wrap;margin:0">${esc(d.message)}</p>`
          : ""
      }
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `Neue Anfrage: ${d.projectType} — ${d.name}`,
      html,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
