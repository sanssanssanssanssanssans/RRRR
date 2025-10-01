import { DecimalWrapper } from "../Utils/DecimalWrapper";

export const TYPE_MAP: Record<string, (val: string) => any> = {
  "RRRR RRRR": (val: string) => Number(val),
  "RR RR RR RR": (val: string) => val,
  "RRRR RR RR": (val: string) => new DecimalWrapper(val),
};
