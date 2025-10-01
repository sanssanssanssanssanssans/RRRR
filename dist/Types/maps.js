import { DecimalWrapper } from "../Utils/DecimalWrapper";
export const TYPE_MAP = {
    "RRRR RRRR": (val) => Number(val),
    "RR RR RR RR": (val) => val,
    "RRRR RR RR": (val) => new DecimalWrapper(val),
};
