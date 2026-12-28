import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
const tokens = read("tokens.css");
assert.match(tokens, /--cya-teal:\s*#115e67;/i);
assert.match(tokens, /--cya-font-heading:.*Urbanist/);
const css = read("components.css").replace(/\s+/g, "");
const common = "ol:is(.cya-numbered,.cya-process)>li";
const steps = "ol.cya-process>li";
const start = css.indexOf(common + "{");
assert.ok(start >= 0);
const rules = css.slice(start).split("@media(max-width:760px){");
function expectRule(block, selector, ...values) {
  const body = block.split(selector + "{")[1]?.split("}")[0];
  for (const value of values) assert.ok(body?.includes(value), selector + " requires " + value);
}
expectRule(rules[0], common, "padding-inline-start:42px");
expectRule(rules[0], common + "::marker", 'content:""');
expectRule(rules[0], common + "::before", "counter(list-item,decimal-leading-zero)", "70020px/1.16var(--cya-font-heading)", "color:var(--cya-teal)");
expectRule(rules[1], common, "padding-inline-start:36px");
expectRule(rules[1], common + "::before", "font-size:18px");
expectRule(rules[1], steps, "padding-inline-start:72px");
expectRule(rules[1], steps + "::before", "font-size:31px");
expectRule(rules[2], steps, "padding-inline-start:47px");
expectRule(rules[2], steps + "::before", "font-size:23px");
console.log("Direction C desktop and mobile numbering checks passed.");
