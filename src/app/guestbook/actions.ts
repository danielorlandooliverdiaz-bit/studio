
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { moderateGuestbookEntry } from "@/ai/flows/moderate-guestbook";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { firestore } from "@/firebase/admin-config";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  message: z.string().min(5).max(500),
});

export async function handleGuestbookForm(values: z.infer<typeof formSchema>) {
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

  try {
    // If appropriate, add to the guestbook
    const guestbookCollection = collection(firestore, 'guestbook');
    await addDoc(guestbookCollection, {
      name,
      message,
      createdAt: serverTimestamp(),
    });

    // Revalidate the path to show the new entry
    revalidatePath("/guestbook");

    return {
      success: true,
      message: "Message added successfully!",
    };
  } catch (error) {
    console.error("Error adding guestbook entry:", error);
    return {
      success: false,
      message: "Failed to add guestbook entry."
    }
  }
}
