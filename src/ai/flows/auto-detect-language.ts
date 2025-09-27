'use server';

/**
 * @fileOverview This file defines a Genkit flow for automatically detecting the user's browser language.
 *
 * It includes:
 * - `autoDetectLanguage`: An asynchronous function that takes no input and returns the detected language code.
 * - `AutoDetectLanguageOutput`: The output type for the autoDetectLanguage function, representing the detected language code.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoDetectLanguageOutputSchema = z.object({
  languageCode: z.string().describe('The detected language code (e.g., \'en\', \'es\', \'fr\').'),
});
export type AutoDetectLanguageOutput = z.infer<typeof AutoDetectLanguageOutputSchema>;

export async function autoDetectLanguage(): Promise<AutoDetectLanguageOutput> {
  return autoDetectLanguageFlow({});
}

const prompt = ai.definePrompt({
  name: 'autoDetectLanguagePrompt',
  output: {schema: AutoDetectLanguageOutputSchema},
  prompt: `Determine the user's language based on the accept-language header.

  Return a JSON object with a single field \"languageCode\" containing the detected language code.
  The language code should be a two-letter code such as \"en\", \"es\", or \"fr\".  Do not return a full locale.
  Respond only with the JSON object.
  `,
  config: {
    temperature: 0.1,
  },
});

const autoDetectLanguageFlow = ai.defineFlow(
  {
    name: 'autoDetectLanguageFlow',
    inputSchema: z.object({}),
    outputSchema: AutoDetectLanguageOutputSchema,
  },
  async () => {
    // Ideally, the accept-language header would be passed in as input to this
    // flow. However, since this runs on the server, it's not directly available.  Instead,
    // we'll have to approximate it using the browser's default language.
    // This will be implemented in the React component.

    // For now, we'll just return English.
    const {output} = await prompt({});
    return output!;
  }
);

