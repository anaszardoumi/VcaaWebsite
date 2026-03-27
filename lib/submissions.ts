import { NextRequest } from "next/server";
import { z } from "zod";

export const waitlistSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(320),
  company: z.string().trim().min(2).max(120),
  role: z.string().trim().min(1).max(80),
  website: z.string().optional().default(""),
});

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(4000),
  website: z.string().optional().default(""),
});

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

export function isRateLimited({
  ip,
  route,
  limit,
  windowMs,
}: {
  ip: string;
  route: "contact" | "waitlist";
  limit: number;
  windowMs: number;
}): boolean {
  const key = `${route}:${ip}`;
  const now = Date.now();
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (existing.count >= limit) {
    return true;
  }

  existing.count += 1;
  rateLimitStore.set(key, existing);
  return false;
}

export function isLikelyBotTrapFilled(value?: string): boolean {
  return Boolean(value && value.trim().length > 0);
}
