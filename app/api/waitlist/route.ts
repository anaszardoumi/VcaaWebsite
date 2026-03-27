import { NextRequest, NextResponse } from "next/server";
import { escapeHtml, sendCompanyEmail } from "@/lib/email";
import {
  getClientIp,
  isLikelyBotTrapFilled,
  isRateLimited,
  waitlistSubmissionSchema,
} from "@/lib/submissions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = waitlistSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields correctly." },
        { status: 400 }
      );
    }

    const submission = parsed.data;

    if (isLikelyBotTrapFilled(submission.website)) {
      return NextResponse.json(
        { success: true, message: "Successfully joined the waitlist!" },
        { status: 200 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimited = isRateLimited({
      ip: clientIp,
      route: "waitlist",
      limit: 10,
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
    const safeCompany = escapeHtml(submission.company);
    const safeRole = escapeHtml(submission.role);

    await sendCompanyEmail({
      subject: `New Waitlist Signup from ${submission.name}`,
      replyTo: submission.email,
      text: [
        "New waitlist submission",
        `Submitted at: ${submittedAt}`,
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        `Company: ${submission.company}`,
        `Role: ${submission.role}`,
      ].join("\n"),
      html: `
        <h2>New Waitlist Submission</h2>
        <p><strong>Submitted at:</strong> ${submittedAt}</p>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Role:</strong> ${safeRole}</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Successfully joined the waitlist!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing waitlist request:", error);
    return NextResponse.json(
      {
        error:
          "We could not process your waitlist request right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
