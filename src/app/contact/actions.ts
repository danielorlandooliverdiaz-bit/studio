"use server";

import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function handleContactForm(values: z.infer<typeof formSchema>) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data. Please check your inputs.",
    };
  }
  
  // In a real application, you would implement logic here to:
  // 1. Sanitize the data further.
  // 2. Send an email notification (e.g., using Nodemailer, Resend, or SendGrid).
  // 3. Save the message to a database.
  // 4. Implement rate limiting and CSRF protection.

  console.log("Received contact form submission:", validatedFields.data);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
    message: "Message sent successfully!",
  };
}
