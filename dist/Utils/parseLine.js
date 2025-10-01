import { variables } from "../Types/variables";
import { TYPE_MAP } from "../Types/maps";
import { DecimalWrapper } from "./DecimalWrapper";
import * as readline from "readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function question(query) {
    return new Promise((resolve) => rl.question(query, resolve));
}
export async function parseLine(lineRaw, if_state) {
    const line = lineRaw.trim();
    if (line === "RRRRR RRRRRR") {
        return "if_end";
    }
    if (line.startsWith("RRRRR RRRR RRRR")) {
        const quotedMatches = Array.from(line.matchAll(/"(.*?)"/g)).map((m) => m[1]);
        if (quotedMatches.length === 2) {
            const [vname, val] = quotedMatches;
            const actual = variables.get(vname);
            if (actual instanceof DecimalWrapper)
                return actual.toString() === val;
            if (actual === null || actual === undefined)
                return false;
            return String(actual) === val;
        }
        const condStr = line.slice("RRRRR RRRR RRRR".length).trim();
        const m = condStr.match(/^(.+?)\s*(==|!=|<=|>=|<|>)\s*(.+)$/);
        if (!m)
            return false;
        const [, rawLhs, op, rawRhs] = m;
        const resolveOperand = (token) => {
            const t = token.trim();
            if (/^[+-]?\d+(\.\d+)?$/.test(t))
                return Number(t);
            if (variables.has(t)) {
                const v = variables.get(t);
                if (v instanceof DecimalWrapper) {
                    const num = Number(v.toString());
                    return Number.isNaN(num) ? v.toString() : num;
                }
                return v;
            }
            return t;
        };
        const lhs = resolveOperand(rawLhs);
        const rhs = resolveOperand(rawRhs);
        if (lhs === null || lhs === undefined || rhs === null || rhs === undefined)
            return false;
        const bothNumbers = typeof lhs === "number" && typeof rhs === "number";
        switch (op) {
            case "==": return bothNumbers ? lhs === rhs : String(lhs) === String(rhs);
            case "!=": return bothNumbers ? lhs !== rhs : String(lhs) !== String(rhs);
            case "<": return bothNumbers ? lhs < rhs : (console.log("[ERROR] '<' requires numeric operands"), false);
            case ">": return bothNumbers ? lhs > rhs : (console.log("[ERROR] '>' requires numeric operands"), false);
            case "<=": return bothNumbers ? lhs <= rhs : (console.log("[ERROR] '<=' requires numeric operands"), false);
            case ">=": return bothNumbers ? lhs >= rhs : (console.log("[ERROR] '>=' requires numeric operands"), false);
            default: return false;
        }
    }
    if (line.startsWith("RRR RR ") && line.includes('"')) {
        const m = line.match(/"(.*?)"/);
        if (m)
            console.log(m[1]);
        return;
    }
    if (line.startsWith("RRR RR ")) {
        const varName = line.slice("RRR RR ".length).trim();
        if (variables.has(varName)) {
            const v = variables.get(varName);
            console.log(v instanceof DecimalWrapper ? v.toString() : v);
        }
        else {
            console.log(`[ERROR] Undefined variable: ${varName}`);
        }
        return;
    }
    if (line.startsWith("RR RRRRR ")) {
        const parts = line.split(/\s+/);
        if (parts.length >= 4) {
            const varName = parts[2];
            const typeStr = parts.slice(3).join(" ");
            const typ = TYPE_MAP[typeStr];
            if (!typ)
                return;
            const valRaw = await question(`Enter value for ${varName}: `);
            try {
                const val = typ(valRaw);
                variables.set(varName, val);
                if (typ === Number)
                    console.log(val === 1 ? "YES" : "NO");
            }
            catch (e) {
                console.log(`[ERROR] Invalid input for ${typeStr}: ${e}`);
            }
        }
    }
}
