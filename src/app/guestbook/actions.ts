
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { moderateGuestbookEntry } from "@/ai/flows/moderate-guestbook";

// Note: The Firestore logic is now handled on the client side.
// This server action is only responsible for content moderation.

const formSchema = z.object({
  name: z.string().min(2).max(50),
  message: z.string().min(5).max(500),
});

export async function handleGuestbookModeration(values: z.infer<typeof formSchema>) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data provided.",
    };
  }

  const { name, message } = validatedFields.data;

  // Moderate the content using AI
  const moderationResult = await moderateGuestbookEntry({ name, message });

  if (!moderationResult.isAppropriate) {
    return {
      success: false,
      message: `Your message was flagged as inappropriate. Reason: ${moderationResult.reason || 'Not specified'}. Please revise and resubmit.`,
    };
  }

  // Revalidate the path to show the new entry (the client will have already added it optimistically)
  revalidatePath("/guestbook");

  return {
    success: true,
    message: "Message passed moderation!",
  };
}
