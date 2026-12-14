// gm-3qg.4.1: the page-template gate refuses a templated page that breaks a rule, and leaves others alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPage } from "../scripts/check-page-template.mjs";

const page = ({ bullets = 5, questions = 5, caption = true, extra = "" } = {}) =>
  `<section data-block="takeaways"><ul>${"<li>x</li>".repeat(bullets)}</ul></section>` +
  `<table>${caption ? "<caption>c</caption>" : ""}<tr><th scope="row">r</th></tr></table>` +
  `<details class="faq py-1"></details>`.repeat(questions) + extra;

test("CONTROL: a page that follows the template passes", () => {
  assert.deepEqual(checkPage(page()), []);
  assert.deepEqual(checkPage(page({ questions: 8 })), []);
});

test("a page without the template block is not held to its counts", () => {
  assert.deepEqual(checkPage(`<details class="faq"></details>`), []);
});

test("SEEDED: wrong bullet count, question count or a table with no caption is refused", () => {
  assert.match(checkPage(page({ bullets: 4 }))[0], /4 bullets/);
  assert.match(checkPage(page({ questions: 4 }))[0], /4 questions/);
  assert.match(checkPage(page({ questions: 9 }))[0], /9 questions/);
  assert.match(checkPage(page({ caption: false }))[0], /caption/);
});

test("SEEDED: an author box is refused until it is approved", () => {
  assert.match(checkPage(`<aside data-block="author"></aside>`)[0], /gm-3qg\.6/);
});
