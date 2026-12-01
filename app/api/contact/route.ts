import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, service, location, message, attachments } = body;

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Memory Homes <onboarding@resend.dev>",
    to: ["lilyybenitezz@gmail.com", "memoryhomes@outlook.com"],
    replyTo: email,
    subject: `New quote request from ${name}`,
    attachments: attachments?.length
      ? attachments.map((a: { filename: string; content: string }) => ({
          filename: a.filename,
          content: a.content,
        }))
      : undefined,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
      ${service ? `<p><strong>Service:</strong> ${service}</p>` : ""}
      ${location ? `<p><strong>Project location:</strong> ${location}</p>` : ""}
      ${message ? `<p><strong>Message:</strong><br>${message.replace(/\n/g, "<br>")}</p>` : ""}
    `,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
