import portfolioEmbeddings from "../data/portfolioEmbeddings.json" with { type: "json" };

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const SIMILARITY_THRESHOLD = 0.5;

let extractorPromise = null;

/**
 * Lazily loads the Transformers.js feature-extraction pipeline only when
 * a visitor submits a question to match against pre-computed Q&A vectors.
 */
async function getExtractor() {
  if (!extractorPromise) {
    extractorPromise = import("@huggingface/transformers").then(
      ({ pipeline }) =>
        pipeline("feature-extraction", MODEL_ID, {
          dtype: "q8",
        }),
    );
  }
  return extractorPromise;
}

/**
 * Computes cosine similarity (dot product for unit-normalized vectors).
 */
function dotProduct(vecA, vecB) {
  let sum = 0;
  for (let i = 0; i < vecA.length; i++) {
    sum += vecA[i] * vecB[i];
  }
  return sum;
}

/**
 * Matches a visitor's question against pre-computed multi-variant Q&A vectors.
 * @param {string} query
 * @returns {Promise<string>}
 */
export async function findSemanticAnswer(query) {
  const trimmed = (query || "").trim();
  if (!trimmed) {
    return "Please ask a question about Peratchi Manikandan's skills, projects, experience, or education.";
  }

  const extractor = await getExtractor();
  const output = await extractor(trimmed, {
    pooling: "mean",
    normalize: true,
  });
  const queryVec = output.data;

  let bestMatch = null;
  let bestScore = -1;

  for (const item of portfolioEmbeddings) {
    for (const vec of item.embeddings) {
      const score = dotProduct(queryVec, vec);
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }
  }

  if (!bestMatch || bestScore < SIMILARITY_THRESHOLD) {
    return "I don't have that information. You can ask about Peratchi Manikandan's skills (MERN, Python, AWS), projects (Stocksense, Uyir, MockVoice), internship experience, education, or contact details.";
  }

  return bestMatch.answer;
}
