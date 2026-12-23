"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const url = `http://localhost:${process.env.PORT ?? 3001}/_rate-test`;
async function main() {
    for (let attempt = 1; attempt <= 6; attempt++) {
        const res = await fetch(url);
        console.log(attempt, res.status, res.headers.get("retry-after"));
        if (res.status === 429)
            console.log(await res.json());
    }
}
main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
