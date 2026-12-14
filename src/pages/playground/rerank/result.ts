interface RerankResult {
  relevance_score: number;
}

export const getRelevanceScoreRange = (results?: RerankResult[] | null) => {
  if (!results?.length) {
    return undefined;
  }

  return results.reduce(
    (range, item) => ({
      min: Math.min(range.min, item.relevance_score),
      max: Math.max(range.max, item.relevance_score)
    }),
    {
      min: results[0].relevance_score,
      max: results[0].relevance_score
    }
  );
};
