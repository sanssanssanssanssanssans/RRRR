import { runRrrr } from "./Runner";
async function main() {
    const argv = process.argv;
    if (argv.length < 3) {
        console.log("Usage: ts-node src/cli.ts file.RRRR");
        process.exit(1);
    }
    const filename = argv[2];
    try {
        await runRrrr(filename);
    }
    catch (e) {
        console.error("Runtime error:", e?.message ?? e);
    }
}
if (require.main === module)
    main();
