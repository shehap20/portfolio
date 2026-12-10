"use server";

import crypto from "crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/server";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  subject: z.string().trim().min(2).max(180),
  message: z.string().trim().min(5).max(3000),
  website: z.string().optional(), // Honeypot field
});

export type ContactActionResult =
  | { ok: true }
  | { ok: false; code: "validation" | "rate_limit" | "server" };

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function logError(context: string, error: unknown) {
  const fields =
    typeof error === "object" && error !== null
      ? (error as Record<string, unknown>)
      : {};

  console.error(
    context,
    typeof fields.message === "string"
      ? fields.message
      : error instanceof Error
        ? error.message
        : undefined,
    typeof fields.code === "string" ? fields.code : undefined,
    typeof fields.details === "string" ? fields.details : undefined,
    typeof fields.hint === "string" ? fields.hint : undefined
  );
}

async function getClientIpHash(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  const realIp = hdrs.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp || "unknown";
  return crypto.createHash("sha256").update(ip).digest("hex");
}

export async function submitContactMessage(
  input: z.infer<typeof contactSchema>
): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, code: "validation" };
  }

  // Honeypot check: bots filling hidden "website" field get a silent success
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return { ok: true };
  }

  try {
    const supabase = createAdminClient();
    const ipHash = await getClientIpHash();
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();

    // Check rate limit (max 3 per IP per hour)
    const { count, error: countError } = await supabase
      .from("rate_limits")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .eq("action", "contact")
      .gte("created_at", windowStart);

    if (countError) {
      console.error(
        "[contact] rate limit check error:",
        countError.message,
        countError.code,
        countError.details,
        countError.hint
      );
      return { ok: false, code: "server" };
    }

    if ((count ?? 0) >= RATE_LIMIT_MAX) {
      return { ok: false, code: "rate_limit" };
    }

    // Record rate-limit hit and insert message
    const { error: rlInsertError } = await supabase
      .from("rate_limits")
      .insert({ ip_hash: ipHash, action: "contact" });

    if (rlInsertError) {
      console.error(
        "[contact] rate limit insert error:",
        rlInsertError.message,
        rlInsertError.code,
        rlInsertError.details,
        rlInsertError.hint
      );
    }

    const { error: msgError } = await supabase.from("messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });

    if (msgError) {
      console.error(
        "[contact] message insert error:",
        msgError.message,
        msgError.code,
        msgError.details,
        msgError.hint
      );
      return { ok: false, code: "server" };
    }

    // Optional email notification via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail =
      process.env.CONTACT_NOTIFY_EMAIL ||
      process.env.CONTACT_TO_EMAIL ||
      "shehaphussein488@gmail.com";

    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: notifyEmail,
          replyTo: parsed.data.email,
          subject: `[Portfolio] ${parsed.data.subject}`,
          text: `From: ${parsed.data.name} (${parsed.data.email})\n\n${parsed.data.message}`,
        });
      } catch (emailErr) {
        // Non-fatal: message is already saved in Supabase
        logError("[contact] Resend notification failed:", emailErr);
      }
    }

    return { ok: true };
  } catch (err) {
    logError("[contact] submitContactMessage exception:", err);
    return { ok: false, code: "server" };
  }
}
