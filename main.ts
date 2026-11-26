import { mkdirSync, writeFileSync } from "node:fs";

const JOKE_OPEN = "The RSI said oversold at 28. It said oversold at 19. ";
const JOKE_MIDDLE = "It said oversold at 11. ";
const JOKE_CLOSE = "The RSI is now my financial advisor.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const OUTPUT_PATH = OUTPUT_DIR + "/" + OUTPUT_FILE;

const ENTRY = JOKE_OPEN + JOKE_MIDDLE + JOKE_CLOSE;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
