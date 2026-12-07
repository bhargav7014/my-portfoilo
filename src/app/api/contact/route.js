import { NextResponse } from "next/server"
import { CONTACT_INFO } from "../../../data/services"

const TARGET_EMAIL = CONTACT_INFO.email

function sanitize(value) {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request) {
  try {
    const body = await request.json()
    const name = sanitize(body?.name)
    const email = sanitize(body?.email)
    const subjectInput = sanitize(body?.subject)
    const message = sanitize(body?.message) || sanitize(body?.need)
    const business = sanitize(body?.business)
    const phone = sanitize(body?.phone)

    if (!name || !message || (!email && !phone)) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, subject, and message." },
        { status: 400 }
      )
    }

    const subject =
      subjectInput ||
      `New portfolio inquiry from ${name}${business ? ` (${business})` : ""}`

    const textBody = [
      `Name: ${name}`,
      email ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
      business ? `Business: ${business}` : null,
      "",
      "Message:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n")

    const resendKey = process.env.RESEND_API_KEY
    const resendFrom =
      process.env.RESEND_FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>"

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [TARGET_EMAIL],
          reply_to: email || undefined,
          subject,
          text: textBody,
        }),
      })

      if (!res.ok) {
        const errText = await res.text()
        console.error("Resend API error:", res.status, errText)
        return NextResponse.json(
          {
            ok: false,
            error: "Could not send email right now. Please email or message directly.",
          },
          { status: 502 }
        )
      }

      return NextResponse.json({ ok: true })
    }

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY
    if (web3FormsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: name,
          email: email || undefined,
          message: textBody,
        }),
      })

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Could not send email right now. Please email or message directly.",
          },
          { status: 502 }
        )
      }

      return NextResponse.json({ ok: true })
    }

    console.info("Contact form submission (email provider not configured):", {
      to: TARGET_EMAIL,
      name,
      email,
      subject,
      message,
    })

    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email sending is not configured yet on this server. Add RESEND_API_KEY to .env.local, or email bhargavhj7@gmail.com directly.",
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please check your details and try again." },
      { status: 400 }
    )
  }
}
