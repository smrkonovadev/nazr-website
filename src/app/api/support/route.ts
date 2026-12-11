import { NextResponse } from "next/server";
import { sendZeptoMail, supportReceiver, SUPPORT_SENDER } from "@/lib/zeptomail";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const senderEmail = SUPPORT_SENDER;
    const receiverEmail = supportReceiver();

    const payload = {
      from: {
        address: senderEmail,
        name: "NAZR Website Support",
      },
      to: [
        {
          email_address: {
            address: receiverEmail,
            name: "NAZR Support Team",
          },
        },
      ],
      reply_to: [
        {
          address: email,
          name: name,
        },
      ],
      subject: `New Support Request from ${name}`,
      htmlbody: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #F80090; border-bottom: 2px solid #F80090; padding-bottom: 8px;">New Support Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Message:</strong></p>
          <div style="background-color: #f9f9f9; padding: 12px; border-left: 4px solid #F80090; white-space: pre-wrap;">${message}</div>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="font-size: 12px; color: #888;">Sent from NAZR Website Support Page</p>
        </div>
      `,
    };

    const result = await sendZeptoMail(payload);
    if (result.ok) {
      return NextResponse.json({ success: true, message: "Email sent successfully!" });
    }

    return NextResponse.json(
      { error: "Failed to send email via ZeptoMail.", details: result.details },
      { status: result.status }
    );
  } catch (error) {
    console.error("Error sending support email:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
