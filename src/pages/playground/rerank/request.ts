export interface RerankRequestBody {
  model: string;
  query: string;
  documents: any[];
  top_n?: number;
}

export const buildRerankRequestBody = ({
  top_n,
  ...parameters
}: Omit<RerankRequestBody, 'top_n'> & {
  top_n?: number | null;
}): RerankRequestBody => {
  if (top_n === undefined || top_n === null) {
    return parameters;
  }

  return { ...parameters, top_n };
};
