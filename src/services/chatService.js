/**
 * chatService.js
 *
 * Frontend client for the portfolio chatbot using client-side semantic search.
 * Lazily loads @huggingface/transformers only when matching a visitor's question
 * against pre-computed portfolio Q&A embedding vectors.
 */

/**
 * Matches the latest user message against pre-computed portfolio Q&A vectors.
 * @param {Array<{role: string, content: string}>} messages - Conversation history
 * @returns {Promise<string>} - The assistant reply text
 */
export async function sendChatMessage(messages) {
  const lastUserMsg = [...(messages || [])]
    .reverse()
    .find((m) => m.role === "user");

  const { findSemanticAnswer } = await import("./semanticSearchService.js");
  return findSemanticAnswer(lastUserMsg?.content || "");
}
