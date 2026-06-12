import { v4 as uuidv4 } from "uuid";

export function generateTxRef(prefix = "TX"): string {
  return `${prefix}-${uuidv4()}`;
}
