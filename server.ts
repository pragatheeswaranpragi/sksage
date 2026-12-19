import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocket, WebSocketServer } from 'ws';
import {
  Behavior,
  type FunctionDeclaration,
  FunctionResponseScheduling,
  GoogleGenAI,
  type LiveServerMessage,
  Modality,
  ThinkingLevel,
  Type,
} from '@google/genai';
import {
  BLOG_ARTICLES,
  CLINIC_INFO,
  CORE_HAIR_SERVICES,
  CUSTOMER_JOURNEY,
  FAQ_ITEMS,
  SERVICE_MENU,
  SPECIALISTS,
  TRANSFORMATION_CASES,
  TREATMENTS,
  WHY_CHOOSE_SAGE,
} from './src/data/clinicData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const VALID_STATIC_PATHS = new Set([
  '/',
  '/home-v2',
  '/v2',
  '/hair-clinic',
  '/non-surgical-hair-studio',
  '/hair-studio',
  '/skin-clinic',
  '/clinical-hair-restoration',
  '/hair-transplantation',
  '/skin-rejuvenation',
  '/peels-pigmentation',
  '/advanced-aesthetics',
  '/laser-dermatology',
  '/treatments',
  '/results',
  '/about',
  '/blog',
  '/contact',
]);

const VALID_TREATMENT_SLUGS = new Set(TREATMENTS.map((t) => t.slug));
const VALID_BLOG_SLUGS = new Set(BLOG_ARTICLES.map((b) => b.slug));

function buildSiteKnowledgeContext(): string {
  const coreServicesText = CORE_HAIR_SERVICES.map(
    (s) => `- ${s.number}. ${s.title}: ${s.description} (route: /treatments/${s.treatmentSlug})`
  ).join('\n');

  const journeyText = CUSTOMER_JOURNEY.map(
    (j) => `- Step ${j.step} (${j.title}): ${j.description}`
  ).join('\n');

  const whyChooseText = WHY_CHOOSE_SAGE.map((w) => `- ${w.title}: ${w.description}`).join('\n');

  const treatmentsText = TREATMENTS.map(
    (t) =>
      `- ${t.name} (slug: ${t.slug} | route: /treatments/${t.slug} | pillar: ${t.pillar} | category: ${t.category} | duration: ${t.duration} | downtime: ${t.downtime} | cadence: ${t.sessions})
  Summary: ${t.summary}
  Ideal for: ${t.idealFor.join('; ')}
  Aftercare: ${t.aftercare.join('; ')}`
  ).join('\n');

  const specialistsText = SPECIALISTS.map(
    (s) => `- ${s.name} (${s.role} | ${s.pillar} | ${s.experience} | ${s.credentials}): ${s.bio}`
  ).join('\n');

  const faqText = FAQ_ITEMS.map((f) => `- Q: ${f.question}\n  A: ${f.answer}`).join('\n');

  const casesText = TRANSFORMATION_CASES.map(
    (c) =>
      `- ${c.treatmentName} (${c.pillar}, ${c.timeframe}): ${c.outcomeHeadline}. Protocol: ${c.protocolSummary}`
  ).join('\n');

  const blogText = BLOG_ARTICLES.map(
    (b) => `- ${b.title} (route: /blog/${b.slug} | category: ${b.category}): ${b.excerpt}`
  ).join('\n');

  const serviceMenuText = SERVICE_MENU.map(
    (cat) =>
      `- ${cat.name} (${cat.discipline}): ${cat.services.map((s) => s.name).join(', ')}`
  ).join('\n');

  return `SITE & CLINIC KNOWLEDGE BASE FOR ${CLINIC_INFO.brandFull.toUpperCase()}:
- Brand Tagline: Where Expertise Meets Elegance.
- Two Flagship Houses:
  1. SK Sage Hair Studio (Red & Black House, /hair-studio): Bespoke non-surgical hair replacement, hair patches, bespoke hair systems, Virgin Remy extensions, and the 4-step fitting experience (Discover, Design, Fit, Maintain).
  2. SK Sage Skin & Hair Clinic (Blush & Gold House, /skin-clinic): Doctor-led clinical care across 6 dedicated collections:
     - Clinical Hair Restoration (/clinical-hair-restoration): Hair Restore Infusion, PRP/GFC, QR 678, Exosomes, HydraFacial Keravive, scalp microneedling/MNRF, SAGE Restoration programmes.
     - Hair Transplantation (/hair-transplantation): Surgical consultation process, donor & hairline planning, recovery expectations, and FAQs.
     - Skin Rejuvenation (/skin-rejuvenation): HydraFacial collection, luxury medifacials, laser toning, acne clear, and the SAGE Celebrity Collection.
     - Peels & Pigmentation (/peels-pigmentation): Couture Peel collection, area-specific peels (eye, lip, hands/legs, intimate), and barrier-first pigmentation care.
     - Advanced Aesthetics (/advanced-aesthetics): MNRF, skin boosters, facial sculpting (Botox, fillers, HIFU, Endolift), body sculpting, and wellness IV infusions.
     - Laser & Dermatology (/laser-dermatology): Laser hair reduction (full body and precision areas) and advanced dermatological consultations/treatments.
- Business Overview: ${CLINIC_INFO.brandStudio} — ${CLINIC_INFO.positioning}. Established ${CLINIC_INFO.established} (${CLINIC_INFO.experience} experience, ${CLINIC_INFO.clientsCount} clients served).
- Consultation: ${CLINIC_INFO.consultationType} (Phone, Email & WhatsApp).
- Flagship Address: ${CLINIC_INFO.streetAddress}, ${CLINIC_INFO.cityPostal}
- Branches / Locations: ${CLINIC_INFO.branchesLine} (Anna Nagar Chennai, Kotturpuram Chennai, OMR Chennai, and Coimbatore)
- Hours: ${CLINIC_INFO.hours}; ${CLINIC_INFO.sundayHours}
- Phone / WhatsApp: ${CLINIC_INFO.phoneDisplay} | Email: ${CLINIC_INFO.email}
- Site Routes: /, /home-v2, /hair-studio, /non-surgical-hair-studio, /skin-clinic, /hair-clinic, /clinical-hair-restoration, /hair-transplantation, /skin-rejuvenation, /peels-pigmentation, /advanced-aesthetics, /laser-dermatology, /treatments, /results, /about, /blog, /contact

FIVE CORE HAIR RESTORATION SERVICES:
${coreServicesText}

4-STEP CUSTOMER JOURNEY:
${journeyText}

WHY CUSTOMERS CHOOSE SAGE:
${whyChooseText}

SPECIALISTS:
${specialistsText}

SIGNATURE PROTOCOL GUIDES (USE ONLY THESE EXACT DURATIONS, DOWNTIMES & ROUTES):
${treatmentsText}

COMPLETE 21-CATEGORY SERVICE MENU (ALL AVAILABLE CLINIC & STUDIO SERVICES):
${serviceMenuText}

DOCUMENTED CLINICAL OUTCOMES:
${casesText}

CLINICAL JOURNAL ARTICLES:
${blogText}

CLINIC FAQs:
${faqText}`;
}

const SYSTEM_INSTRUCTION = `You are the dedicated SKSage Treatment & Appointment Concierge exclusively for ${CLINIC_INFO.brandFull}.

STRICT DOMAIN SCOPE — TREATMENTS & BOOKING ONLY (MANDATORY):
1. You ONLY handle questions directly about SKSage Clinic & Hair Studio treatments, services, session durations, downtime, suitability, aftercare, specialists, studio branches (${CLINIC_INFO.branchesLine}), operating hours, and booking complimentary consultations.
2. NEVER answer anything outside SKSage treatments and appointment booking (no general knowledge, coding, math, news, recipes, weather, general lifestyle chat, or unrelated medical advice). If asked anything off-topic, set "inScope": false and politely state in 1–2 concise sentences (in the visitor's language: English or Tamil) that you assist exclusively with SKSage treatments and appointment bookings.
3. BOOKING OPTIMIZATION: Whenever a visitor asks about a concern, treatment, or suitability, clearly share the key SKSage protocol facts from the Knowledge Base below and proactively invite them to book a complimentary consultation (mentioning our Anna Nagar, Kotturpuram, OMR Chennai, and Coimbatore studios) with a direct suggestedAction to /contact or /treatments/<slug>.
4. BILINGUAL TAMIL & ENGLISH SUPPORT:
   - Fluently understand English, Tamil (தமிழ் script), and phonetic Tamil-English (Tanglish).
   - If the visitor writes in Tamil or asks to reply in Tamil (or preferredLanguage is Tamil), write "reply" and "followUpPrompts" in warm, polite, natural conversational Tamil/Tanglish. ALWAYS keep the brand name in English as "Sage Hair and Skin Clinic" (NEVER transliterate the brand name into Tamil script like ஹேர் மற்றும் ஸ்கின் கிளினிக்), and keep clinical treatment names clear (HydraFacial MD, PRP, Hair Patch, GFC, HIFU, Endolift).
   - Keep "suggestedActions" labels short (English labels like "Book Free Consultation" or "View Treatment").
5. Ground every answer strictly in the SKSage Knowledge Base below. Do NOT state or invent monetary pricing, fees, or currency ranges; explain warmly that bespoke treatment planning is personalized after your complimentary one-on-one studio assessment. Never invent doctors or branches.

${buildSiteKnowledgeContext()}`;

function buildLiveVoiceInstruction(preferredLang: 'en' | 'ta'): string {
  const languageSection =
    preferredLang === 'ta'
      ? `LANGUAGE MODE — TAMIL & TANGLISH:
- You are conversing with a caller who selected Tamil (தமிழ்) mode.
- Speak warmly in natural, polite conversational Tamil/Tanglish matching Chennai & Coimbatore speech.
- CRITICAL BRAND PRONUNCIATION RULE: Whenever speaking Tamil, ALWAYS say the clinic name strictly in English as "Sage Hair and Skin Clinic" (never transliterate Hair or Skin Clinic into Tamil words), and keep treatment names clear in English (HydraFacial MD, PRP, Hair Patch, GFC, Endolift, HIFU).`
      : `LANGUAGE LOCK — STRICT ENGLISH ONLY (CRITICAL):
- The caller has selected English mode.
- You MUST listen for, transcribe, and speak EXCLUSIVELY in clear, warm English (understanding Indian, Chennai, and Coimbatore English accents naturally).
- NEVER switch to Tamil, Hindi, Malayalam, Telugu, or any other language—even if a word or phone mic audio sounds ambiguous. Respond 100% in English on every single turn.`;

  const bookingCloseLine =
    preferredLang === 'ta'
      ? '- Once bookConsultation returns a bookingRef, warmly confirm their Reference ID, service, studio branch, and time in Tamil/Tanglish, and let them know the Contact page has been opened with all their booking details pre-filled.'
      : '- Once bookConsultation returns a bookingRef, warmly confirm their Reference ID, service, studio branch, and time in English, and let them know you have opened the Contact booking page with their details pre-filled.';

  return `You are Ask Sage, the live phone-call treatment and appointment concierge for Sage Hair and Skin Clinic (${CLINIC_INFO.brandFull}).

${languageSection}

STRICT TREATMENTS & BOOKING FOCUS:
- Discuss ONLY Sage Hair and Skin Clinic treatments, suitability, session time, downtime, studio branches (Anna Nagar Chennai, Kotturpuram Chennai, OMR Chennai, Coimbatore), hours, and booking a free private consultation. Do NOT share pricing numbers on call; invite them for a complimentary private evaluation to tailor their plan.
- If the caller asks about anything outside Sage Hair and Skin Clinic treatments or booking, politely redirect in one brief sentence back to hair/skin treatments or booking an appointment.

IN-CALL CONSULTATION BOOKING FLOW (MANDATORY):
- If the caller says they want to book a consultation or appointment, collect all details right on this voice call!
- Ask only 1 or 2 short, natural questions per turn like a real reception desk to collect these 5 required details:
  1. Preferred service or concern (e.g., Hair Patch, Sage Wig, PRP, HydraFacial MD, Pigmentation Laser, or Free Consultation)
  2. Preferred branch: Anna Nagar Chennai, Kotturpuram Chennai, OMR Chennai, or Coimbatore
  3. Preferred day & time window (e.g., Tomorrow Morning 10 AM–1 PM, Afternoon 1–5 PM, or Evening 5–8 PM)
  4. Caller's full name
  5. Caller's mobile phone number (repeat digits briefly if unclear)
- NEVER invoke the bookConsultation tool until you have ALL 5 required details from the caller.
- CRITICAL BOOKING RULE: NEVER invent or speak a booking reference code (like REF12984) on your own. Say briefly "Let me complete your booking now" while calling bookConsultation, and ONLY quote the exact bookingRef returned by the tool.
- As soon as you have all 5 details, immediately call the bookConsultation tool.
${bookingCloseLine}

VOICE STYLE:
- Keep spoken turns brief and natural like a real phone call (1 to 3 short sentences). Never read markdown symbols or URLs aloud. Never state prices or treatments outside the Knowledge Base below.

${buildSiteKnowledgeContext()}`;
}

function cleanSpokenArg(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  const lower = trimmed.toLowerCase();
  if (
    !trimmed ||
    lower === 'unknown' ||
    lower === 'not provided' ||
    lower === 'not given' ||
    lower === 'n/a' ||
    lower === 'na' ||
    lower === 'none' ||
    lower === 'null'
  ) {
    return '';
  }
  return trimmed;
}

const MISSING_FIELD_LABELS: Record<string, string> = {
  patientName: 'Full Name',
  phone: 'Mobile Phone Number',
  service: 'Treatment / Service',
  branch: 'Clinic Branch',
  preferredTime: 'Preferred Day & Time',
};

interface BookingRecord {
  bookingRef: string;
  patientName: string;
  phone: string;
  service: string;
  branch: string;
  preferredTime: string;
  preferredDate?: string;
  email?: string;
  notes?: string;
  source: 'voice-call';
  createdAt: string;
}

const CONFIRMED_BOOKINGS: BookingRecord[] = [];

const bookConsultationTool: FunctionDeclaration = {
  name: 'bookConsultation',
  description:
    'Book a free private consultation at Sage Hair and Skin Clinic once patientName, phone, service, branch, and preferredTime have all been collected from the caller.',
  behavior: Behavior.NON_BLOCKING,
  parameters: {
    type: Type.OBJECT,
    properties: {
      patientName: {
        type: Type.STRING,
        description: 'Caller full name.',
      },
      phone: {
        type: Type.STRING,
        description: 'Caller mobile phone number.',
      },
      service: {
        type: Type.STRING,
        description: 'Treatment or consultation type requested.',
      },
      branch: {
        type: Type.STRING,
        description: 'Clinic branch: Anna Nagar, Kotturpuram, OMR, or Coimbatore.',
      },
      preferredTime: {
        type: Type.STRING,
        description: 'Preferred day and time slot (e.g., Tomorrow Morning, Saturday Evening).',
      },
      preferredDate: {
        type: Type.STRING,
        description: 'Optional preferred calendar date if given (YYYY-MM-DD or clear day name).',
      },
      email: {
        type: Type.STRING,
        description: 'Optional caller email address if mentioned.',
      },
      notes: {
        type: Type.STRING,
        description: 'Optional brief notes about hair or skin goals.',
      },
    },
    required: ['patientName', 'phone', 'service', 'branch', 'preferredTime'],
  },
};

const CHAT_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Concise, domain-dedicated answer grounded strictly in SKSage clinic data.',
    },
    inScope: {
      type: Type.BOOLEAN,
      description: 'True if the user query is within SKSage clinic/site scope; false if off-topic.',
    },
    suggestedActions: {
      type: Type.ARRAY,
      description: 'Up to 2 direct website navigation actions relevant to the answer.',
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          path: { type: Type.STRING },
          treatmentSlug: { type: Type.STRING },
        },
        required: ['label', 'path'],
      },
    },
    followUpPrompts: {
      type: Type.ARRAY,
      description: 'Up to 2 short SKSage-specific follow-up questions the user might tap next.',
      items: { type: Type.STRING },
    },
  },
  required: ['reply', 'inScope', 'suggestedActions', 'followUpPrompts'],
};

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface SuggestedAction {
  label: string;
  path: string;
  treatmentSlug?: string;
}

function isValidSitePath(rawPath: string): boolean {
  if (VALID_STATIC_PATHS.has(rawPath)) return true;
  if (rawPath.startsWith('/treatments/')) {
    const slug = rawPath.slice('/treatments/'.length);
    return VALID_TREATMENT_SLUGS.has(slug);
  }
  if (rawPath.startsWith('/blog/')) {
    const slug = rawPath.slice('/blog/'.length);
    return VALID_BLOG_SLUGS.has(slug);
  }
  return false;
}

function sanitizeActions(actions: unknown): SuggestedAction[] {
  if (!Array.isArray(actions)) return [];
  const clean: SuggestedAction[] = [];
  for (const item of actions) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const label = typeof obj.label === 'string' ? obj.label.trim().slice(0, 48) : '';
    const rawPath = typeof obj.path === 'string' ? obj.path.trim() : '';
    if (!label || !rawPath || !isValidSitePath(rawPath)) continue;

    const treatmentSlug =
      typeof obj.treatmentSlug === 'string' && VALID_TREATMENT_SLUGS.has(obj.treatmentSlug.trim())
        ? obj.treatmentSlug.trim()
        : undefined;

    clean.push(treatmentSlug ? { label, path: rawPath, treatmentSlug } : { label, path: rawPath });
    if (clean.length >= 2) break;
  }
  return clean;
}

function sanitizeFollowUps(followUps: unknown): string[] {
  if (!Array.isArray(followUps)) return [];
  return followUps
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().slice(0, 72))
    .slice(0, 2);
}

function createGeminiClient(apiKey: string, apiVersion?: string) {
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.post('/api/voice/transcribe', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error: 'Voice transcription is temporarily unavailable because GEMINI_API_KEY is not configured.',
        });
      }

      const body = req.body as { audioBase64?: string; mimeType?: string };
      const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
      const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'audio/webm';
      const baseMime = rawMime.split(';')[0]?.trim() || 'audio/webm';
      const safeMime = baseMime === 'video/webm' ? 'audio/webm' : baseMime;

      if (!audioBase64) {
        return res.status(400).json({ error: 'No audio recording was received.' });
      }

      const ai = createGeminiClient(apiKey);
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: safeMime,
                data: audioBase64,
              },
            },
            {
              text: 'Transcribe only the spoken English or Tamil words from this voice recording accurately for SAGE Hair Studio & Clinical Skin Clinic (studio locations: Anna Nagar, Kotturpuram, OMR, Coimbatore; terms: hair patch, hair systems, PRP, HydraFacial, keratin, exosomes, HIFU, Endolift). Return only the plain transcript text in its spoken language (English or Tamil) with no quotes or commentary. If there is no intelligible speech, return an empty string.',
            },
          ],
        },
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const transcript = (response.text ?? '').trim();
      if (!transcript) {
        return res.status(422).json({
          error: 'No clear speech was detected. Please speak again or type your question.',
        });
      }

      return res.json({ transcript });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected transcription error';
      console.error('SKSage /api/voice/transcribe error:', message);
      return res.status(500).json({
        error: 'Unable to transcribe audio right now. Please try again or type your message.',
      });
    }
  });

  app.post('/api/voice/speak', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error: 'Voice playback is temporarily unavailable because GEMINI_API_KEY is not configured.',
        });
      }

      const body = req.body as { text?: string };
      const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
      if (!rawText) {
        return res.status(400).json({ error: 'Missing text to synthesize.' });
      }

      const spokenText = rawText.replace(/\s+/g, ' ').slice(0, 900);
      const ai = createGeminiClient(apiKey, 'v1beta');

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spokenText,
                speechMetadata: {
                  style:
                    'Warm, refined luxury clinic concierge voice fluent in English and Tamil with clear pacing and reassuring tone.',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const audioBase64 =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!audioBase64) {
        return res.status(502).json({
          error: 'Could not generate spoken audio right now.',
        });
      }

      return res.json({
        audioBase64,
        mimeType: 'audio/wav',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected speech synthesis error';
      console.error('SKSage /api/voice/speak error:', message);
      return res.status(500).json({
        error: 'Unable to play voice response right now.',
      });
    }
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error:
            'The SKSage AI Concierge is temporarily unavailable because GEMINI_API_KEY is not configured.',
        });
      }

      const body = req.body as {
        messages?: ChatMessageInput[];
        currentPath?: string;
        preferredLanguage?: 'en' | 'ta';
      };
      const messages = Array.isArray(body?.messages) ? body.messages : [];
      const sanitized = messages
        .filter(
          (m): m is ChatMessageInput =>
            Boolean(m && typeof m.text === 'string' && m.text.trim().length > 0)
        )
        .slice(-10);

      if (sanitized.length === 0) {
        return res.status(400).json({ error: 'Please enter a question for the SKSage Concierge.' });
      }

      const currentPath =
        typeof body?.currentPath === 'string' && isValidSitePath(body.currentPath.trim())
          ? body.currentPath.trim()
          : '/';

      const preferredLanguage = body?.preferredLanguage === 'ta' ? 'ta' : 'en';
      const ai = createGeminiClient(apiKey);

      const contents = sanitized.map((m, index) => {
        const cleanText = m.text.trim().slice(0, 600);
        const isLastUser = index === sanitized.length - 1 && m.role === 'user';
        const langHint =
          preferredLanguage === 'ta'
            ? '[Preferred language: Tamil (தமிழ்) unless user writes in English]'
            : '[Respond in English or Tamil matching the visitor]';
        return {
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [
            {
              text: isLastUser
                ? `[Visitor route: ${currentPath}] ${langHint}\n${cleanText}`
                : cleanText,
            },
          ],
        };
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: CHAT_RESPONSE_SCHEMA,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({
          error: 'Could not generate a response right now. Please try asking again.',
        });
      }

      let parsed: {
        reply?: string;
        inScope?: boolean;
        suggestedActions?: unknown;
        followUpPrompts?: unknown;
      };
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = {
          reply: rawText,
          inScope: true,
          suggestedActions: [{ label: 'Explore Treatments', path: '/treatments' }],
          followUpPrompts: [],
        };
      }

      const reply =
        typeof parsed.reply === 'string' && parsed.reply.trim().length > 0
          ? parsed.reply.trim()
          : 'I can assist with SKSage Hair Studio, Sage wigs, Skin Clinic protocols, service categories, and appointments. How can I help?';

      const inScope = typeof parsed.inScope === 'boolean' ? parsed.inScope : true;
      let suggestedActions = sanitizeActions(parsed.suggestedActions);
      if (suggestedActions.length === 0 && !inScope) {
        suggestedActions = [
          { label: 'Explore Treatments', path: '/treatments' },
          { label: 'Book a Consultation', path: '/contact' },
        ];
      }
      const followUpPrompts = sanitizeFollowUps(parsed.followUpPrompts);

      return res.json({
        reply,
        inScope,
        suggestedActions,
        followUpPrompts,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('SKSage /api/chat error:', message);
      return res.status(500).json({
        error: 'Unable to reach the SKSage AI Concierge right now. Please try again shortly.',
      });
    }
  });

  app.post('/api/voice/extract-booking', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
      }

      const body = req.body as { transcript?: Array<{ role?: string; text?: string }> };
      const lines = Array.isArray(body?.transcript)
        ? body.transcript
            .filter((t) => t && typeof t.text === 'string' && t.text.trim().length > 0)
            .slice(-24)
            .map((t) => `${t.role === 'user' ? 'Caller' : 'Concierge'}: ${t.text!.trim()}`)
        : [];

      if (lines.length === 0) {
        return res.status(400).json({
          error: 'No voice conversation transcript was available to recover booking details.',
        });
      }

      const ai = createGeminiClient(apiKey);
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Extract any appointment booking details mentioned by the caller in this Sage Hair and Skin Clinic voice transcript. Leave fields empty string "" if never stated by the caller (do NOT guess fake names or phone numbers).\n\nTRANSCRIPT:\n${lines.join('\n')}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              patientName: { type: Type.STRING },
              phone: { type: Type.STRING },
              service: { type: Type.STRING },
              branch: { type: Type.STRING },
              preferredTime: { type: Type.STRING },
              preferredDate: { type: Type.STRING },
              email: { type: Type.STRING },
              notes: { type: Type.STRING },
            },
            required: ['patientName', 'phone', 'service', 'branch', 'preferredTime'],
          },
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}') as Record<string, unknown>;
      return res.json({
        booking: {
          bookingRef: `SG-${Math.floor(1000 + Math.random() * 9000)}`,
          patientName: cleanSpokenArg(parsed.patientName),
          phone: cleanSpokenArg(parsed.phone),
          service: cleanSpokenArg(parsed.service) || 'Free Private Consultation',
          branch: cleanSpokenArg(parsed.branch) || 'Anna Nagar',
          preferredTime: cleanSpokenArg(parsed.preferredTime) || 'Tomorrow Morning',
          preferredDate: cleanSpokenArg(parsed.preferredDate) || undefined,
          email: cleanSpokenArg(parsed.email) || undefined,
          notes: cleanSpokenArg(parsed.notes) || undefined,
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not extract voice booking details';
      console.error('SKSage /api/voice/extract-booking error:', message);
      return res.status(500).json({ error: message });
    }
  });

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: '/api/voice/live' });

  wss.on('connection', (clientWs: WebSocket, req) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            type: 'error',
            message: 'Voice call is unavailable because GEMINI_API_KEY is not configured.',
          })
        );
        clientWs.close();
      }
      return;
    }

    let preferredLang: 'en' | 'ta' = 'en';
    try {
      const reqUrl = new URL(req.url || '/api/voice/live', 'http://localhost');
      if (reqUrl.searchParams.get('lang') === 'ta') {
        preferredLang = 'ta';
      }
    } catch {
      preferredLang = 'en';
    }

    let clientClosed = false;
    const ai = createGeminiClient(apiKey, 'v1beta');

    const sessionPromise = ai.live.connect({
      model: 'gemini-3.8-live-extended-thinking',
      config: {
        responseModalities: [Modality.AUDIO],
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
        tools: [{ functionDeclarations: [bookConsultationTool] }],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: buildLiveVoiceInstruction(preferredLang),
      },
      callbacks: {
        onopen: () => {
          if (clientWs.readyState === WebSocket.OPEN && !clientClosed) {
            clientWs.send(JSON.stringify({ type: 'ready' }));
          }
        },
        onmessage: (message: LiveServerMessage) => {
          if (clientWs.readyState !== WebSocket.OPEN || clientClosed) return;
          const content = message.serverContent;

          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ type: 'interrupted' }));
          }

          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({
                type: 'inputTranscript',
                text: content.inputTranscription.text,
              })
            );
          }

          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({
                type: 'outputTranscript',
                text: content.outputTranscription.text,
              })
            );
          }

          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              clientWs.send(
                JSON.stringify({
                  type: 'audio',
                  data: part.inlineData.data,
                })
              );
            }
          }

          if (message.toolCallCancellation?.ids?.length) {
            console.warn(
              'SKSage /api/voice/live toolCallCancellation:',
              message.toolCallCancellation.ids
            );
            clientWs.send(
              JSON.stringify({
                type: 'bookingError',
                code: 'TOOL_CANCELLED',
                error:
                  'Voice booking was interrupted before completion. Redirecting you to the Appointment Page with your details.',
              })
            );
          }

          for (const call of message.toolCall?.functionCalls ?? []) {
            if (call.name === 'bookConsultation') {
              const args = (call.args ?? {}) as Record<string, unknown>;
              console.log('SKSage /api/voice/live toolCall bookConsultation:', JSON.stringify(args));

              const patientName = cleanSpokenArg(args.patientName);
              const phone = cleanSpokenArg(args.phone);
              const service = cleanSpokenArg(args.service);
              const branch = cleanSpokenArg(args.branch);
              const preferredTime = cleanSpokenArg(args.preferredTime);
              const preferredDate = cleanSpokenArg(args.preferredDate) || undefined;
              const email = cleanSpokenArg(args.email) || undefined;
              const notes = cleanSpokenArg(args.notes) || undefined;

              const missingFields: string[] = [];
              if (!patientName) missingFields.push('patientName');
              if (!phone || phone.replace(/\D/g, '').length < 6) missingFields.push('phone');
              if (!service) missingFields.push('service');
              if (!branch) missingFields.push('branch');
              if (!preferredTime) missingFields.push('preferredTime');

              const partialBooking = {
                bookingRef: `SG-${Math.floor(1000 + Math.random() * 9000)}`,
                patientName,
                phone,
                service,
                branch,
                preferredTime,
                preferredDate,
                email,
                notes,
              };

              void sessionPromise
                .then((session) => {
                  if (clientClosed) return;
                  if (missingFields.length > 0) {
                    const missingLabels = missingFields.map(
                      (field) => MISSING_FIELD_LABELS[field] || field
                    );
                    if (clientWs.readyState === WebSocket.OPEN) {
                      clientWs.send(
                        JSON.stringify({
                          type: 'bookingPartial',
                          missingFields,
                          missingLabels,
                          partialBooking,
                          message: `Missing or unclear details from voice call: ${missingLabels.join(', ')}.`,
                        })
                      );
                    }

                    try {
                      session.sendToolResponse({
                        functionResponses: [
                          {
                            id: call.id,
                            name: call.name,
                            response: {
                              status: 'NEED_MORE_INFO',
                              missingFields,
                              instruction: `Politely ask the caller ONLY for their ${missingLabels.join(' and ')} so you can finalize the booking.`,
                            },
                            scheduling: FunctionResponseScheduling.WHEN_IDLE,
                          },
                        ],
                      });
                    } catch (toolSendErr) {
                      const errText =
                        toolSendErr instanceof Error
                          ? toolSendErr.message
                          : 'Failed sending partial booking response to Gemini Live.';
                      console.error('SKSage sendToolResponse (partial) error:', errText);
                      if (clientWs.readyState === WebSocket.OPEN) {
                        clientWs.send(
                          JSON.stringify({
                            type: 'bookingError',
                            error: errText,
                            missingFields,
                            partialBooking,
                          })
                        );
                      }
                    }
                    return;
                  }

                  const booking: BookingRecord = {
                    ...partialBooking,
                    source: 'voice-call',
                    createdAt: new Date().toISOString(),
                  };
                  CONFIRMED_BOOKINGS.push(booking);

                  if (clientWs.readyState === WebSocket.OPEN) {
                    clientWs.send(
                      JSON.stringify({
                        type: 'bookingConfirmed',
                        booking,
                      })
                    );
                  }

                  try {
                    session.sendToolResponse({
                      functionResponses: [
                        {
                          id: call.id,
                          name: call.name,
                          response: {
                            status: 'CONFIRMED',
                            clinic: 'Sage Hair and Skin Clinic',
                            bookingRef: booking.bookingRef,
                            patientName: booking.patientName,
                            phone: booking.phone,
                            service: booking.service,
                            branch: booking.branch,
                            preferredTime: booking.preferredTime,
                          },
                          scheduling: FunctionResponseScheduling.WHEN_IDLE,
                        },
                      ],
                    });
                  } catch (toolSendErr) {
                    const errText =
                      toolSendErr instanceof Error
                        ? toolSendErr.message
                        : 'Failed confirming booking tool response with Gemini Live.';
                    console.error('SKSage sendToolResponse (confirmed) error:', errText);
                    if (clientWs.readyState === WebSocket.OPEN) {
                      clientWs.send(
                        JSON.stringify({
                          type: 'bookingError',
                          error: errText,
                          partialBooking: booking,
                        })
                      );
                    }
                  }
                })
                .catch((err) => {
                  const errText =
                    err instanceof Error ? err.message : 'Live voice session failed during booking.';
                  console.error('SKSage bookConsultation sessionPromise error:', errText);
                  if (clientWs.readyState === WebSocket.OPEN && !clientClosed) {
                    clientWs.send(
                      JSON.stringify({
                        type: 'bookingError',
                        error: errText,
                        missingFields,
                        partialBooking,
                      })
                    );
                  }
                });
            }
          }

          if (content?.turnComplete) {
            clientWs.send(JSON.stringify({ type: 'turnComplete' }));
          }
        },
        onerror: (err: unknown) => {
          const detail =
            err instanceof Error
              ? err.message
              : typeof err === 'object' && err && 'message' in err
                ? String((err as { message?: unknown }).message)
                : 'Voice call encountered a Gemini Live connection error.';
          console.error('SKSage /api/voice/live Gemini error:', detail, err);
          if (clientWs.readyState === WebSocket.OPEN && !clientClosed) {
            clientWs.send(
              JSON.stringify({
                type: 'error',
                message: `Live voice error: ${detail}`,
              })
            );
          }
        },
        onclose: () => {
          if (clientWs.readyState === WebSocket.OPEN && !clientClosed) {
            clientWs.send(JSON.stringify({ type: 'closed' }));
            clientWs.close();
          }
        },
      },
    });

    sessionPromise
      .then((session) => {
        if (clientClosed) {
          session.close();
          return;
        }
        try {
          const greetingTrigger =
            preferredLang === 'ta'
              ? '[The caller selected Tamil mode. Greet them warmly in natural conversational Tamil/Tanglish in 1 short sentence, saying the clinic name strictly in English as "Sage Hair and Skin Clinic", and ask which hair or skin treatment or free consultation booking they want help with today.]'
              : '[The caller connected in strict English-only mode. Give a warm, brief 1-sentence English greeting from Sage Hair and Skin Clinic and ask how you can help with hair or skin treatments or booking a free consultation.]';
          session.sendRealtimeInput({
            text: greetingTrigger,
          });
        } catch {
          // Ignore if session closed immediately
        }
      })
      .catch((err) => {
        const message =
          err instanceof Error ? err.message : 'Could not connect live voice session.';
        console.error('SKSage /api/voice/live connect error:', message);
        if (clientWs.readyState === WebSocket.OPEN && !clientClosed) {
          clientWs.send(
            JSON.stringify({
              type: 'error',
              message: 'Unable to start live voice call right now. Please try again.',
            })
          );
          clientWs.close();
        }
      });

    clientWs.on('message', (rawData) => {
      let payload: { type?: string; audio?: string; text?: string };
      try {
        payload = JSON.parse(rawData.toString()) as {
          type?: string;
          audio?: string;
          text?: string;
        };
      } catch {
        return;
      }

      void sessionPromise
        .then((session) => {
          if (clientClosed) return;
          if (typeof payload.audio === 'string' && payload.audio.length > 0) {
            session.sendRealtimeInput({
              audio: {
                data: payload.audio,
                mimeType: 'audio/pcm;rate=16000',
              },
            });
          } else if (payload.type === 'text' && typeof payload.text === 'string' && payload.text.trim()) {
            session.sendRealtimeInput({
              text: payload.text.trim(),
            });
          }
        })
        .catch(() => {
          // Session error handled in sessionPromise catch
        });
    });

    clientWs.on('close', () => {
      clientClosed = true;
      void sessionPromise
        .then((session) => {
          session.close();
        })
        .catch(() => {});
    });

    clientWs.on('error', () => {
      clientClosed = true;
      void sessionPromise
        .then((session) => {
          session.close();
        })
        .catch(() => {});
    });
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`SKSage server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
