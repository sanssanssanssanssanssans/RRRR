import * as fs from "fs";
import { parseLine } from "./parseLine";
export async function runRrrr(filename) {
    const raw = fs.readFileSync(filename, { encoding: "utf-8" });
    const lines = raw.split(/\r?\n/);
    let i = 0;
    while (i < lines.length) {
        let line = lines[i].trim();
        if (!line) {
            i++;
            continue;
        }
        if (line.startsWith("RRRRR RRRR RRRR")) {
            const result = await parseLine(line, undefined);
            i++;
            if (result) {
                while (i < lines.length) {
                    if (lines[i].trim() === "RRRRR RRRRRR")
                        break;
                    await parseLine(lines[i], true);
                    i++;
                }
            }
            else {
                while (i < lines.length && lines[i].trim() !== "RRRRR RRRRRR")
                    i++;
            }
        }
        else {
            await parseLine(line, undefined);
        }
        i++;
    }
}
