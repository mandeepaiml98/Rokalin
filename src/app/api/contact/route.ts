import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  console.log("✅ Contact API called");

  try {
    const body = await req.json();
    console.log("Body:", body);

    const result = await resend.emails.send({
      from: "Rokalin Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      replyTo: body.email,
      subject: "New Contact Form Submission",
     html: `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
  <h2>New Contact Form Submission</h2>

  <table style="border-collapse:collapse;width:100%">
    <tr>
      <td style="padding:8px;font-weight:bold;">Name</td>
      <td>${body.name}</td>
    </tr>
    <tr>
      <td style="padding:8px;font-weight:bold;">Email</td>
      <td>${body.email}</td>
    </tr>
    <tr>
      <td style="padding:8px;font-weight:bold;">Organization</td>
      <td>${body.organization || "-"}</td>
    </tr>
  </table>

  <hr>

  <h3>Message</h3>

  <p>${body.message.replace(/\n/g, "<br/>")}</p>
</div>
`,
    });

    console.log("Resend Result:", result);

    return NextResponse.json(result);
  } catch (err) {
    console.error("ERROR:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}