import { NextRequest, NextResponse } from "next/server";
import { escapeHtml, sendCompanyEmail } from "@/lib/email";
import {
  contactSubmissionSchema,
  getClientIp,
  isLikelyBotTrapFilled,
  isRateLimited,
} from "@/lib/submissions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields correctly." },
        { status: 400 }
      );
    }

    const submission = parsed.data;

    if (isLikelyBotTrapFilled(submission.website)) {
      return NextResponse.json(
        { success: true, message: "Message sent successfully!" },
        { status: 200 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimited = isRateLimited({
      ip: clientIp,
      route: "contact",
      limit: 8,
      windowMs: 10 * 60 * 1000,
    });

    if (rateLimited) {
      return NextResponse.json(
        {
          error:
            "Too many submissions from this network. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const submittedAt = new Date().toISOString();
    const safeName = escapeHtml(submission.name);
    const safeEmail = escapeHtml(submission.email);
    const safeMessage = escapeHtml(submission.message).replace(/\n/g, "<br />");

    await sendCompanyEmail({
      subject: `New Contact Message from ${submission.name}`,
      replyTo: submission.email,
      text: [
        "New contact form submission",
        `Submitted at: ${submittedAt}`,
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        "",
        "Message:",
        submission.message,
      ].join("\n"),
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Submitted at:</strong> ${submittedAt}</p>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact request:", error);
    return NextResponse.json(
      {
        error:
          "We could not send your message right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
