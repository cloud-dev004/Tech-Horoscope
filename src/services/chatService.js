import { PORTFOLIO_QA } from "../data/portfolioQA.js";

/**
 * chatService.js
 *
 * Conversational 3-tier client-side assistant pipeline:
 * 1. Zero-download fast path: chitchat, follow-up/pronoun context resolution, exact Q&A matches.
 * 2. Zero-download domain relevance gate: rejects off-topic queries before loading the model.
 * 3. Lazy-loaded multi-intent semantic search via @huggingface/transformers.
 */

const FALLBACK_REPLY =
  "I don't have that information. You can ask about Peratchi Manikandan's skills (MERN, Python, AWS), projects (Stocksense, Uyir, MockVoice), internship experience, education, location, or contact details.";

const DEFAULT_FOLLOW_UPS = [
  "What are his technical skills?",
  "Tell me about his projects",
  "Is he suitable for Full Stack Developer role?",
];

const GREETING_RE =
  /^(hi+|hey+|hello+|hola|namaste|vanakkam|yo|greetings|what'?s\s+up|sup|good\s+(morning|afternoon|evening)|how\s+(are\s+you|is\s+he|he\s+is|r\s+u)|how'?s\s+he)(\s+(there|ai|bot|assistant|doing))?[!.?]*$/i;

const THANKS_RE =
  /^(thanks|thank\s*you|thx|ty|appreciated|great|awesome|cool|nice|ok|okay|got\s+it)[!.?]*$/i;

const BYE_RE = /^(bye|goodbye|see\s+ya|cya|take\s+care)[!.?]*$/i;

const FOLLOW_UP_MORE_RE =
  /^(tell\s+me\s+more|more|more\s+details|details|explain(\s+more|\s+it)?|elaborate|go\s+on|continue|anything\s+else|what\s+else)[?.!]*$/i;

const PRONOUN_RE = /\b(it|that|this|those|them)\b/i;

const DOMAIN_SIGNAL_RE =
  /\b(skill|skills|tech|stack|technolog|tool|tools|language|languages|coding|program|python|javascript|js|react|node|express|flask|fastapi|jwt|rest|api|apis|mongo|mongodb|mysql|sql|database|databases|aws|cloud|ec2|s3|rds|deploy|host|project|projects|portfolio|work|worked|working|intern|internship|mist|stocksense|mockvoice|uyir|locallens|educat|study|studying|college|francis|xavier|degree|mca|bsc|hss|school|cgpa|grade|marks|percentage|certif|udemy|nptel|leetcode|dsa|algorithm|data\s+structure|contact|email|mail|hire|hiring|reach|github|linkedin|social|resume|cv|pdf|intro|introduce|about|bio|background|yourself|manikandan|peratchi|mani|experience|role|suitable|fit|ready|qualified|strength|strengths|developer|engineer|job|jobs|location|live|living|stay|based|tirunelveli|tamil\s*nadu|india|currently|now)\b/i;

const BIO_INTENT_RE =
  /^(who\s+(is|are)\s+(he|you|mani|peratchi)|tell\s+me\s+about\s+(him|yourself)|where\s+(is\s+he|he\s+is|are\s+you)\b)/i;

const TOPIC_MAP = new Map();
const EXACT_QUESTION_MAP = new Map();

function normalizeText(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

for (const entry of PORTFOLIO_QA) {
  TOPIC_MAP.set(entry.id, entry);
  for (const q of entry.questions) {
    EXACT_QUESTION_MAP.set(normalizeText(q), entry);
  }
}

const TOPIC_LABEL_MAP = {
  about: "Peratchi Manikandan",
  "current-status": "his current status",
  "skills-overview": "his technical skills",
  "role-fit": "Full Stack role fit",
  languages: "programming languages",
  frontend: "frontend development",
  backend: "backend development",
  databases: "databases",
  "aws-cloud": "AWS cloud services",
  experience: "his Mist Software Solutions internship",
  "projects-overview": "his projects",
  "project-mockvoice": "MockVoice",
  "project-stocksense": "Stocksense",
  "project-uyir": "Uyir",
  "project-locallens": "LocalLens",
  education: "his education",
  certifications: "his certifications",
  "dsa-leetcode": "DSA & LeetCode",
  contact: "contact details",
  resume: "his resume",
};

function getChitchatReply(trimmed) {
  if (GREETING_RE.test(trimmed)) {
    return {
      text: "Hello! 👋 I'm **Mini Bot 🤖** — ask me about Peratchi Manikandan's skills (MERN, Python, AWS), projects (MockVoice, Stocksense, Uyir), internship, education, or contact details.",
      followUps: DEFAULT_FOLLOW_UPS,
      topicId: null,
    };
  }
  if (THANKS_RE.test(trimmed)) {
    return {
      text: "You're welcome! Let me know if you'd like to explore his projects, AWS experience, or download his resume.",
      followUps: [
        "Tell me about his projects",
        "Where can I download his resume?",
      ],
      topicId: null,
    };
  }
  if (BYE_RE.test(trimmed)) {
    return {
      text: "Goodbye! Feel free to reach out via the Contact page anytime.",
      followUps: [],
      topicId: null,
    };
  }
  return null;
}

/**
 * Checks whether a query has enough portfolio/bio intent
 * to justify lazy-loading the browser embedding model.
 */
export function isPortfolioRelevant(query) {
  const trimmed = (query || "").trim();
  if (trimmed.length < 3) return false;
  return DOMAIN_SIGNAL_RE.test(trimmed) || BIO_INTENT_RE.test(trimmed);
}

/**
 * Resolves the active topic from previous conversation messages.
 */
function getActiveTopicId(messages) {
  for (let i = messages.length - 2; i >= 0; i--) {
    if (messages[i]?.role === "assistant" && messages[i]?.topicId) {
      return messages[i].topicId;
    }
  }
  return null;
}

/**
 * Splits compound questions ("skills and projects", "aws, education") into up to 2 clauses.
 */
function splitCompoundClauses(query) {
  const parts = query
    .split(/\s+(?:and|also|plus|&)\s+|,\s*/i)
    .map((p) => p.trim())
    .filter((p) => p.length >= 4 && isPortfolioRelevant(p));

  if (parts.length >= 2) {
    return parts.slice(0, 2);
  }
  return [query];
}

/**
 * Resolves a single query or clause using Tier 1 exact match or Tier 3 semantic search.
 */
async function resolveSingleClause(clause, onStatus) {
  const exact = EXACT_QUESTION_MAP.get(normalizeText(clause));
  if (exact) {
    return [exact];
  }

  const { findSemanticMatches } = await import("./semanticSearchService.js");
  const matches = await findSemanticMatches(clause, {
    maxResults: 2,
    onStatus,
  });

  return matches.map((m) => TOPIC_MAP.get(m.id)).filter(Boolean);
}

/**
 * Processes conversation history & latest user message through the 3-tier AI pipeline.
 * @param {Array<{role: string, content: string, topicId?: string}>} messages
 * @param {{ onStatus?: (status: string) => void }} [options]
 * @returns {Promise<{ text: string, followUps: string[], topicId: string | null }>}
 */
export async function sendChatMessage(messages, { onStatus } = {}) {
  const list = Array.isArray(messages) ? messages : [];
  const lastUserMsg = [...list].reverse().find((m) => m.role === "user");
  const raw = (lastUserMsg?.content || "").trim();

  if (!raw) {
    return {
      text: "Please ask a question about Peratchi Manikandan's skills, projects, experience, or education.",
      followUps: DEFAULT_FOLLOW_UPS,
      topicId: null,
    };
  }

  // Tier 1a: Instant chitchat (0 KB download)
  const chitchat = getChitchatReply(raw);
  if (chitchat) return chitchat;

  // Tier 1b: Follow-up resolution using active conversation topic (0 KB download when possible)
  const activeTopicId = getActiveTopicId(list);
  const activeEntry = activeTopicId ? TOPIC_MAP.get(activeTopicId) : null;

  if (activeEntry && FOLLOW_UP_MORE_RE.test(raw)) {
    return {
      text: activeEntry.moreDetails || activeEntry.answer,
      followUps: activeEntry.followUps || DEFAULT_FOLLOW_UPS,
      topicId: activeEntry.id,
    };
  }

  // Rewrite pronoun-heavy follow-ups ("what tech did he use in it?") using the active topic
  const resolvedQuery =
    activeEntry && PRONOUN_RE.test(raw)
      ? raw.replace(
          PRONOUN_RE,
          TOPIC_LABEL_MAP[activeEntry.id] || activeEntry.id,
        )
      : raw;

  // Tier 1c: Exact normalized Q&A / chip match (0 KB download)
  const exactEntry = EXACT_QUESTION_MAP.get(normalizeText(resolvedQuery));
  if (exactEntry) {
    return {
      text: exactEntry.answer,
      followUps: exactEntry.followUps || DEFAULT_FOLLOW_UPS,
      topicId: exactEntry.id,
    };
  }

  // Tier 2: Domain relevance gate — reject off-topic queries before loading the model
  if (!isPortfolioRelevant(resolvedQuery)) {
    return {
      text: FALLBACK_REPLY,
      followUps: DEFAULT_FOLLOW_UPS,
      topicId: null,
    };
  }

  // Tier 3: Compound / paraphrased lazy semantic matching
  const clauses = splitCompoundClauses(resolvedQuery);
  const picked = [];
  const seenIds = new Set();

  for (const clause of clauses) {
    const matches = await resolveSingleClause(clause, onStatus);
    if (matches.length > 0) {
      const top = matches[0];
      if (!seenIds.has(top.id)) {
        seenIds.add(top.id);
        picked.push(top);
      }
      // If single clause returned two close distinct topics and user asked a broad question
      if (
        clauses.length === 1 &&
        matches.length > 1 &&
        /\band\b/i.test(resolvedQuery)
      ) {
        const second = matches[1];
        if (!seenIds.has(second.id)) {
          seenIds.add(second.id);
          picked.push(second);
        }
      }
    }
  }

  if (picked.length === 0) {
    return {
      text: FALLBACK_REPLY,
      followUps: DEFAULT_FOLLOW_UPS,
      topicId: null,
    };
  }

  if (picked.length === 1) {
    const entry = picked[0];
    return {
      text: entry.answer,
      followUps: entry.followUps || DEFAULT_FOLLOW_UPS,
      topicId: entry.id,
    };
  }

  // Combine up to 2 matched topics smoothly
  const combinedText = picked.map((entry) => entry.answer).join("\n\n");
  const primary = picked[0];
  return {
    text: combinedText,
    followUps: primary.followUps || DEFAULT_FOLLOW_UPS,
    topicId: primary.id,
  };
}
