import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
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
import { ALL_SERVICE_PATHS } from './src/data/servicesCatalog.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const VALID_STATIC_PATHS = new Set([
  '/',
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
  ...ALL_SERVICE_PATHS,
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

  return `CLINIC OVERVIEW:
- Brand Tagline: Where Expertise Meets Elegance.
- Two Flagship Houses:
  1. SK Sage Hair Studio (/hair-studio): Bespoke non-surgical hair replacement, hair patches, bespoke hair systems, Virgin Remy extensions, and the 4-step fitting experience (Discover, Design, Fit, Maintain).
  2. SK Sage Skin & Hair Clinic (/skin-clinic): Doctor-led clinical care across 6 dedicated collections:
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
- Site Routes: /, /hair-studio, /non-surgical-hair-studio, /skin-clinic, /hair-clinic, /clinical-hair-restoration, /hair-transplantation, /skin-rejuvenation, /peels-pigmentation, /advanced-aesthetics, /laser-dermatology, /treatments, /results, /about, /blog, /contact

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

function createGeminiClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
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

  const httpServer = http.createServer(app);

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
