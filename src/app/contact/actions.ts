
"use server";

import * as z from "zod";
import { askAnything } from "@/ai/flows/ask-me-anything";

const askMeAnythingSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

export async function handleAskMeAnything(
  history: any[],
  values: z.infer<typeof askMeAnythingSchema>
) {
  const validatedFields = askMeAnythingSchema.safeParse(values);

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

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function handleContactForm(values: z.infer<typeof contactFormSchema>) {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data. Please check your inputs.",
    };
  }

  // In a real app, you would send an email here.
  // For this demo, we'll just log it and return success.
  console.log("Contact form submitted:", validatedFields.data);

  return {
    success: true,
  };
}
