import { config } from 'dotenv';
config();

import '@/ai/flows/generate-follow-up-messages.ts';
import '@/ai/flows/suggest-profile-bios.ts';
import '@/ai/flows/rewrite-bio-in-multiple-languages.ts';