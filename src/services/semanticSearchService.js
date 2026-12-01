import portfolioEmbeddings from "../data/portfolioEmbeddings.json" with { type: "json" };

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const SIMILARITY_THRESHOLD = 0.5;

let extractorPromise = null;

/**
 * Lazily loads the Transformers.js feature-extraction pipeline only when
 * a visitor submits a relevant query to match against pre-computed vectors.
 */
async function getExtractor(onStatus) {
  if (!extractorPromise) {
    onStatus?.("Warming up AI search (first query)...");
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
 * Returns top semantic matches above threshold for a visitor's question.
 * @param {string} query
 * @param {{ maxResults?: number, onStatus?: (status: string) => void }} [options]
 * @returns {Promise<Array<{ id: string, answer: string, score: number }>>}
 */
export async function findSemanticMatches(
  query,
  { maxResults = 2, onStatus } = {},
) {
  const trimmed = (query || "").trim();
  if (!trimmed) return [];

  const extractor = await getExtractor(onStatus);
  const output = await extractor(trimmed, {
    pooling: "mean",
    normalize: true,
  });
  const queryVec = output.data;

  const scored = [];
  for (const item of portfolioEmbeddings) {
    let bestScore = -1;
    for (const vec of item.embeddings) {
      const score = dotProduct(queryVec, vec);
      if (score > bestScore) {
        bestScore = score;
      }
    }
    if (bestScore >= SIMILARITY_THRESHOLD) {
      scored.push({
        id: item.id,
        answer: item.answer,
        score: bestScore,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxResults);
}
