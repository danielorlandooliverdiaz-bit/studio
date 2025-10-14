"use server";

import * as z from "zod";
import { askAnything } from "@/ai/flows/ask-me-anything";

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

export async function handleAskMeAnything(
  history: any[],
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data. Please check your inputs.",
    };
  }

  const { message } = validatedFields.data;

  try {
    const answer = await askAnything({ history, question: message });
    return {
      success: true,
      answer,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "My AI brain is a bit fuzzy right now. Please try again later.",
    };
  }
}
