import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations/schemas";
import { subscribeNewsletterInStore } from "@/lib/data/repository";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = newsletterSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    const { email } = result.data;

    const rateLimitResult = checkRateLimit(`newsletter:${email}`, 5, 60000);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    await subscribeNewsletterInStore(email);

    return NextResponse.json(
      { message: "Subscribed! You will receive curated cybersecurity awareness updates." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
