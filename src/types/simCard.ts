export const OPERATORS = ["Orange", "SFR", "Bouygues"] as const;
export type Operator = (typeof OPERATORS)[number];

export interface SimCard {
  id: string;
  operator: Operator;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}