// Test the actual display formatter without modifying the market fixtures.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const app=fs.readFileSync(path.join(__dirname,"../assets/app.js"),"utf8");
const begin=app.indexOf("function quoteTimeLabel("),end=app.indexOf("function quoteBasisLabel(",begin);
assert.ok(begin>=0&&end>begin);
const check=vm.runInNewContext(app.slice(begin,end)+"\nquoteTimeLabel");
for(const [input,want] of [
 ["2026-12-04T15:40+09:00","2026.12.04 15:40 KST"],
 ["2026-12-04T06:40Z","2026.12.04 15:40 KST"],
 ["2026-12-04T06:40:00Z","2026.12.04 15:40:00 KST"],
 ["2026-12-04T06:40:39.123Z","2026.12.04 15:40:39 KST"],
 ["2026-12-04T15:40","실제 시각 미확인"]
])assert.equal(check(input),want);
console.log("quote time precision: 5 passed");
