
'use server';
/**
 * @fileoverview A flow that moderates guestbook entries.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GuestbookEntrySchema = z.object({
    name: z.string().describe('The name of the person leaving the message.'),
    message: z.string().describe('The message content.'),
});
export type GuestbookEntry = z.infer<typeof GuestbookEntrySchema>;

export const ModerationResultSchema = z.object({
    isAppropriate: z.boolean().describe('Whether the message is appropriate for a professional portfolio guestbook.'),
    reason: z.string().optional().describe('The reason why the message was flagged as inappropriate, if applicable.'),
});
export type ModerationResult = z.infer<typeof ModerationResultSchema>;


const moderatePrompt = ai.definePrompt({
    name: 'moderateGuestbookPrompt',
    input: { schema: GuestbookEntrySchema },
    output: { schema: ModerationResultSchema },
    prompt: `
        You are a content moderator for a professional developer portfolio guestbook.
        Your task is to determine if a submitted message is appropriate.
        Appropriate messages are positive, constructive, or neutral.
        Inappropriate messages include spam, advertisements, profanity, personal attacks, or anything unprofessional.

        Review the following guestbook entry:
        Name: {{{name}}}
        Message: {{{message}}}

        Is this message appropriate? If not, provide a brief reason.
    `,
});

export const moderateGuestbookEntryFlow = ai.defineFlow(
    {
        name: 'moderateGuestbookEntryFlow',
        inputSchema: GuestbookEntrySchema,
        outputSchema: ModerationResultSchema,
    },
    async (entry) => {
        const { output } = await moderatePrompt(entry);
        return output!;
    }
);

export async function moderateGuestbookEntry(entry: GuestbookEntry): Promise<ModerationResult> {
    return await moderateGuestbookEntryFlow(entry);
}
