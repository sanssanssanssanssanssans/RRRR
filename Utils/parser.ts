import * as readline from "node:readline";

export async function question(promptText=""): Promise<string> {
    const rl = readline.createInterface({
        input : process.stdin,
        output: process.stdout
    });
    return new Promise((resolve) =>  {
        rl.question(promptText,(answer) => {
            rl.close();
            resolve(answer);
        });
    });
}