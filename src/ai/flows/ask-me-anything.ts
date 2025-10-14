
'use server';
/**
 * @fileoverview An AI chatbot that answers questions about the portfolio owner.
 */
import { ai } from '@/ai/genkit';
import { resumeData } from '@/lib/resume-data';
import { z } from 'genkit';

const HistoryItemSchema = z.object({
  role: z.enum(['user', 'bot']),
  parts: z.array(z.object({ text: z.string() })),
});

export const AskMeAnythingSchema = z.object({
    history: z.array(HistoryItemSchema).optional(),
    question: z.string().describe('The user\'s question.'),
});

const prompt = ai.definePrompt({
    name: 'askMeAnythingPrompt',
    input: { schema: AskMeAnythingSchema },
    prompt: `
        You are an AI assistant for a developer named ${resumeData.name}.
        Your goal is to answer questions from potential recruiters or clients based on the provided resume data.
        Be friendly, professional, and helpful. Keep your answers concise and relevant.
        If a question is unrelated to the resume or professional inquiries, politely decline to answer.

        Here is the resume data:
        ---
        ${JSON.stringify(resumeData, null, 2)}
        ---

        User's question: {{{question}}}
    `,
});

const askAnythingFlow = ai.defineFlow(
    {
        name: 'askAnythingFlow',
        inputSchema: AskMeAnythingSchema,
        outputSchema: z.string(),
    },
    async ({ history, question }) => {
        const llmHistory = history?.map(h => ({
            role: h.role === 'bot' ? 'model' : 'user',
            content: h.parts,
        }));

        const { output } = await prompt({ question }, { history: llmHistory });
        return output!;
    }
);


export async function askAnything(input: z.infer<typeof AskMeAnythingSchema>): Promise<string> {
    return await askAnythingFlow(input);
}
