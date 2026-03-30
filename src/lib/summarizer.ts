// Utility function for AI-powered note summarization
export function summarizeNotes(text: string, summaryLength: 'short' | 'medium' | 'long' = 'medium'): string {
  if (!text.trim()) return '';

  // Split into sentences
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  
  // Clean sentences
  const cleanedSentences = sentences
    .map(s => s.trim())
    .filter(s => s.length > 10);

  if (cleanedSentences.length === 0) return text;

  // Determine number of sentences to include in summary
  let summaryCount = Math.max(1, Math.ceil(cleanedSentences.length / 3));
  if (summaryLength === 'short') summaryCount = Math.max(1, Math.ceil(cleanedSentences.length / 5));
  if (summaryLength === 'long') summaryCount = Math.ceil(cleanedSentences.length / 2);

  // Score sentences based on keyword frequency and position
  const words = cleanedSentences
    .join(' ')
    .toLowerCase()
    .split(/\s+/)
    .filter(w => w.length > 4);

  const wordFreq: Record<string, number> = {};
  words.forEach(word => {
    wordFreq[word] = (wordFreq[word] || 0) + 1;
  });

  const scoredSentences = cleanedSentences.map((sentence, index) => {
    let score = 0;
    const sentenceWords = sentence.toLowerCase().split(/\s+/);
    sentenceWords.forEach(word => {
      score += wordFreq[word] || 0;
    });
    // Boost score for sentences at the beginning
    score *= (1 + (cleanedSentences.length - index) / cleanedSentences.length * 0.3);
    return { sentence, score, index };
  });

  // Get top sentences and sort by original order
  const topSentences = scoredSentences
    .sort((a, b) => b.score - a.score)
    .slice(0, summaryCount)
    .sort((a, b) => a.index - b.index)
    .map(item => item.sentence)
    .join(' ');

  return topSentences.trim();
}

export function extractKeywords(text: string, count: number = 5): string[] {
  const words = text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(w => w.length > 4 && !['that', 'this', 'from', 'with', 'about', 'would', 'could'].includes(w));

  const wordFreq: Record<string, number> = {};
  words.forEach(word => {
    wordFreq[word] = (wordFreq[word] || 0) + 1;
  });

  return Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(entry => entry[0]);
}
