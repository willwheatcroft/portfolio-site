import { NextResponse } from "next/server";
import { Resend } from "resend";
 
const resend = new Resend(process.env.RESEND_API_KEY);
 
const TO_EMAIL = "willnw2324@gmail.com";
 
// While testing use: onboarding@resend.dev
const FROM_EMAIL = "onboarding@resend.dev";
 
export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, subject, message, telephone } = body;
 
  // Server-side validation
  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
 
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Telephone: ${telephone || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");
 
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: email,
    subject: `Portfolio contact: ${subject}`,
    text,
  });
 
  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
 
  return NextResponse.json({ ok: true });
}