"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import { createEnquiry } from "@/lib/data/enquiries";
import { isEmail, oneOf, text, type FormState } from "@/lib/form";

/* Actions for the public website (no login needed). */

/** The contact form. Saved for the admin team under Admin → Enquiries. */
export async function sendEnquiry(_: FormState, fd: FormData): Promise<FormState> {
  const thanks = "Thank you! We will contact you shortly.";
  if (text(fd, "website")) return { ok: thanks }; // hidden field that only bots fill in

  const audience = oneOf(fd, "audience", ["employee", "employer"] as const);
  const headcount = text(fd, "headcount", 20);
  const enquiry = {
    audience,
    name: text(fd, "name", 120),
    company: text(fd, "company", 160),
    email: text(fd, "email", 160),
    phone: text(fd, "phone", 40),
    country: text(fd, "country", 80),
    topic: audience === "employer"
      ? [text(fd, "sector", 80), headcount && `${headcount} candidates`].filter(Boolean).join(" · ")
      : text(fd, "interest", 80),
    message: text(fd, "message", 3000),
  };
  if (enquiry.name.length < 2) return { error: "Please enter your name." };
  if (enquiry.email && !isEmail(enquiry.email)) return { error: "Please check your email address." };
  if (enquiry.phone.length < 6 && !enquiry.email) return { error: "Please enter a phone number or email so we can reply." };
  if (audience === "employer" && !enquiry.company) return { error: "Please enter your company name." };

  try {
    await createEnquiry(enquiry);
  } catch (e) {
    if (e instanceof ApiError) return { error: e.status === 429 ? "Too many messages. Please try again later." : e.message };
    throw e;
  }
  revalidatePath("/admin", "layout");
  return { ok: audience === "employer" ? "Thank you! Our recruitment team will contact you shortly." : thanks };
}

