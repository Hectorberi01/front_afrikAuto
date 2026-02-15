import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      )
    }

    await resend.emails.send({
      from: "Afrikauto Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: `[Afrikauto Contact] ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1e3a5f; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Afrikauto</h1>
            <p style="color: #94a3b8; margin: 5px 0 0;">Nouveau message de contact</p>
          </div>
          <div style="padding: 30px; background-color: #f8fafc; border: 1px solid #e2e8f0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155; width: 120px;">Nom :</td>
                <td style="padding: 8px 0; color: #1e293b;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155;">Email :</td>
                <td style="padding: 8px 0; color: #1e293b;">
                  <a href="mailto:${email}" style="color: #1e40af;">${email}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155;">Telephone :</td>
                <td style="padding: 8px 0; color: #1e293b;">${phone}</td>
              </tr>
              ` : ""}
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155;">Sujet :</td>
                <td style="padding: 8px 0; color: #1e293b;">${subject}</td>
              </tr>
            </table>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <div>
              <p style="font-weight: bold; color: #334155; margin-bottom: 8px;">Message :</p>
              <div style="background-color: white; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; color: #1e293b; line-height: 1.6;">
                ${message.replace(/\n/g, "<br/>")}
              </div>
            </div>
          </div>
          <div style="padding: 16px; text-align: center; color: #94a3b8; font-size: 12px;">
            Ce message a ete envoye depuis le formulaire de contact Afrikauto.
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true, message: "Message envoye avec succes." })
  } catch (error) {
    console.error("Erreur envoi email:", error)
    return NextResponse.json(
      { error: "Erreur lors de l'envoi du message. Veuillez reessayer." },
      { status: 500 }
    )
  }
}
