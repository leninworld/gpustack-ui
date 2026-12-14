import { ParamsSchema } from '../config/types';

export const fieldConfig: ParamsSchema[] = [
  {
    type: 'InputNumber',
    name: 'top_n',
    label: {
      text: 'Top N',
      isLocalized: false
    },
    attrs: {
      alwaysFocus: true,
      min: 1,
      precision: 0
    },
    placeholder: {
      text: 'playground.rerank.topN.placeholder',
      isLocalized: true
    },
    description: {
      text: 'playground.rerank.topN.tips',
      isLocalized: true
    },
    formItemAttrs: {
      normalize(value: number | null) {
        return value ?? undefined;
      }
    },
    rules: [
      {
        required: false
      }
    ]
  }
];
