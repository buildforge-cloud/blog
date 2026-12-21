// The blog-post skill's identity text follows decision 1245 (blog#53). Run
// with `npm test`.
//
// The skill is what every new post is written from, so an old line that says
// "not traffic" or "not selling" quietly undoes the decision. The kept rules
// (honest struggle, not a tutorial, no numbered series) must stay.
//
// blog#186 added the reader: a brief before any draft, "why does this reader
// care?" per paragraph, and a cold read that asks the same. Stefan had
// rejected a LinkedIn text that passed every check (decision 6869).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PRODUCTS, retiredIn } from "./products.mjs";

const skill = readFileSync(
  new URL("../.claude/skills/blog-post/SKILL.md", import.meta.url),
  "utf8"
);
const claude = readFileSync(new URL("../CLAUDE.md", import.meta.url), "utf8");
const strategy = readFileSync(
  new URL("../strategy/STRATEGY.md", import.meta.url),
  "utf8"
);
const linkedinDocs = readFileSync(
  new URL("../docs/linkedin-drafts.md", import.meta.url),
  "utf8"
);

// The text from one "## " heading up to the next one.
const section = (text, heading) => {
  const start = text.indexOf(`\n## ${heading}`);
  assert.notEqual(start, -1, `no "## ${heading}" section`);
  const end = text.indexOf("\n## ", start + 1);
  return text.slice(start, end === -1 ? undefined : end);
};

const identity = section(skill, "The blog's identity");

// The Gemini prompt is the fenced block under "### 2.".
const geminiPrompt = () => {
  const step = skill.indexOf("### 2. Produce the Gemini research prompt");
  assert.notEqual(step, -1, "no Gemini prompt step");
  const open = skill.indexOf("```", step);
  return skill.slice(open, skill.indexOf("```", open + 3));
};

test("the old 'not traffic' and 'not selling' lines are gone", () => {
  for (const old of [/not traffic/i, /not selling/i, /nobody specific/i])
    assert.doesNotMatch(skill, old, `the skill still says ${old}`);
});

test("the identity says the main job is to get the products seen", () => {
  assert.match(identity, /get (?:BuildForge's |the )?products seen/i);
  assert.match(identity, /decision 1245/);
});

test("a product is linked where a post is about it, with no pitch", () => {
  assert.match(identity, /no sales pitch/i);
  assert.match(identity, /no calls? to action/i);
  assert.match(identity, /linked/i);
});

test("the kept rules are still in the identity", () => {
  assert.match(identity, /Not a tutorial/);
  assert.match(identity, /transparent about struggles/i);
  assert.match(identity, /numbered parts/i);
  assert.match(identity, /First person/i);
});

// The identity's product links are the ones each new post copies, so a stale
// one here reaches the posts (blog#147: two queued posts linked the ISO app's
// old Lovable copy from it).
test("the identity links each product at its live address", () => {
  for (const [name, url] of PRODUCTS)
    assert.ok(
      identity.includes(`[${name}](${url})`),
      `the identity has no link to ${name} at ${url}`
    );
  assert.deepEqual(retiredIn(identity), [], "a retired name or host");
});

test("the identity block has no em dash", () => {
  assert.ok(!identity.includes("—"), "an em dash in the identity block");
});

test("the Gemini prompt agrees with the identity", () => {
  const prompt = geminiPrompt();
  assert.doesNotMatch(prompt, /NOT selling anything/);
  assert.doesNotMatch(prompt, /No target audience/);
  assert.match(prompt, /products seen/i);
  assert.ok(!prompt.includes("—"), "an em dash in the Gemini prompt");
});

test("CLAUDE.md no longer waits for Stefan's pick", () => {
  const purpose = claude.slice(claude.indexOf("**What a post is for**"));
  const paragraph = purpose.slice(0, purpose.indexOf("\n\n"));
  assert.doesNotMatch(paragraph, /until Stefan picks/);
  assert.match(paragraph, /blog-post/);
});

// Text as one line, so a phrase is found across a line wrap.
const flat = text => text.replace(/\s+/g, " ");

// A workflow step, from its "### " heading, which must match `heading`, up to
// the next heading.
const step = heading => {
  const steps = skill.split(/^(?=#{2,3} )/m);
  const found = steps.filter(
    text => text.startsWith("### ") && heading.test(text.split("\n")[0])
  );
  assert.equal(found.length, 1, `${found.length} steps match ${heading}`);
  return { text: flat(found[0]), at: skill.indexOf(found[0]) };
};

test("the brief is the first step, before anything is gathered or drafted", () => {
  const brief = step(/brief/i);
  assert.ok(brief.at < step(/^### 1\. Gather/).at, "it comes after step 1");
  for (const line of [
    "Channel and angle",
    "Reader",
    "What they care about",
    "The one point",
    "After reading they should",
    "Facts kept, and facts cut",
  ])
    assert.ok(brief.text.includes(`**${line}**`), `the brief has no "${line}"`);
  assert.match(brief.text, /<reader> should care because/);
  assert.match(brief.text, /The point wins over a fact list/);
});

// Step 1 takes a vague seed on to the research, so the brief may start with
// gaps, but not the draft.
test("a vague seed leaves the brief open for research, never for the draft", () => {
  const { text } = step(/brief/i);
  assert.match(text, /mark it open/);
  assert.match(text, /No draft line comes before all six are filled/);
  assert.match(geminiPrompt(), /\{the one point, or "open/);
});

test("each paragraph is asked why this reader cares, and cut with no answer", () => {
  const pass = step(/why does this reader care/i);
  assert.ok(pass.at > step(/Draft the post/).at, "it comes before the draft");
  assert.match(pass.text, /For each paragraph/i);
  assert.match(pass.text, /No answer: cut the paragraph/);
  assert.match(pass.text, /Skip the AI line/, "the AI line is required");
});

test("a fact must serve the brief's point before it changed my thinking", () => {
  const rule =
    flat(skill).match(/\*\*Select facts by .*?(?= - \*\*)/)?.[0] ?? "";
  const point = rule.indexOf("serve the brief's one point");
  assert.notEqual(point, -1, "the rule does not name the brief's point");
  assert.ok(point < rule.indexOf("changed my thinking"), "it comes second");
});

test("the skill and STRATEGY.md name the LinkedIn network, in Stefan's words", () => {
  for (const [name, text] of [
    ["the skill's identity", identity],
    ["STRATEGY.md's Users", section(strategy, "Users")],
  ]) {
    assert.match(text, /LinkedIn network/, name);
    assert.match(flat(text), /architects, IT leads and consultants/, name);
    assert.match(
      flat(text),
      /must relate to my background not marketing ps-db as a tool/,
      name
    );
  }
});

test("the identity says a post starts from Stefan's professional side too", () => {
  const text = flat(identity);
  assert.match(
    text,
    /need to start from my professional side, Linkedin posts and the buildforge\.cloud blog yes/
  );
  assert.match(text, /by being worth reading, not by pitching/);
});

test("the cold read asks why, in the skill and in the LinkedIn docs", () => {
  const docs = linkedinDocs
    .split("\n\n")
    .filter(text => text.startsWith("**The cold read**"));
  assert.equal(docs.length, 1, "docs/linkedin-drafts.md has no cold read");
  for (const [name, text] of [
    ["the skill", step(/cold read/i).text],
    ["docs/linkedin-drafts.md", flat(docs[0])],
  ]) {
    assert.match(text, /per paragraph[^.]*"why should I care\?"/i, name);
    assert.match(text, /what is the one point/i, name);
    assert.match(text, /what would you do next/i, name);
    assert.match(text, /send-back/, name);
    assert.match(text, /every word or reference it cannot follow/i, name);
    assert.match(text, /enterprise architect who knows the writer/, name);
    assert.match(text, /Never[^.]*the point/, name);
  }
});

test("a LinkedIn text starts from the skill's brief", () => {
  const text = flat(linkedinDocs);
  assert.match(text, /\bbrief\b[^.]*step 0/);
  assert.match(text, /blog-post\/SKILL\.md/);
});

test("the rejected ESRB text is the before and after, its count cut", () => {
  const example = flat(section(skill, "Before and after"));
  const before = example.indexOf("**Before");
  const after = example.indexOf("**After");
  assert.ok(before !== -1 && before < after, "no before, then after");
  assert.match(
    example,
    /"I used that data to count how many new PS5 games are rated Mature[^-]*No answer/
  );
  assert.match(example, /"[^"]*23 of the 90[^-]*cut/i);
});
