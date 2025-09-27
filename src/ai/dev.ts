import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-video-input.ts';
import '@/ai/flows/translate-text.ts';
import '@/ai/flows/auto-detect-language.ts';
import '@/ai/flows/transcribe-audio-input.ts';