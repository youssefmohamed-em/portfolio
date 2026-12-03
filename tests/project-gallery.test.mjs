import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";

// Exercise gallery state without adding a test-only route to the portfolio.
// The Next Image boundary is stubbed; real-asset loading awaits approved files.
const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../app/components/projects/ProjectGallery.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS } }).outputText;
function harness() {
  let state;
  const exports = {};
  runInNewContext(compiled, { exports, require(name) {
    if (name === "react") return { useState: () => [state, value => { state = value; }] };
    if (name === "next/image") return { default: "img" };
    return require(name);
  }});
  return exports;
}
const image = { file: "/approved.png", alt: "Approved project interface", width: 1440, height: 900, caption: "Desktop" };
const frame = element => element.props.children[0];

test("missing screenshot has accessible placeholder without an image request", () => {
  const gallery = harness();
  const placeholder = frame(gallery.ProjectScreenshot({ image })).props.children;
  assert.equal(placeholder.props.role, "img");
  assert.match(placeholder.props["aria-label"], /Approved project interface - preview pending/);
});

test("image failure falls back, and a replacement source can recover", () => {
  const gallery = harness();
  const approved = { ...image, src: "/approved.png" };
  const rendered = frame(gallery.ProjectScreenshot({ image: approved })).props.children;
  assert.equal(rendered.type, "img");
  assert.equal(rendered.props.alt, image.alt);
  assert.equal(rendered.props.width, 1440);
  assert.equal(rendered.props.height, 900);
  rendered.props.onError();
  const fallback = frame(gallery.ProjectScreenshot({ image: approved })).props.children;
  assert.match(fallback.props["aria-label"], /preview unavailable/);
  const replacement = frame(gallery.ProjectScreenshot({ image: { ...approved, src: "/replacement.png" } })).props.children;
  assert.equal(replacement.type, "img");
});

test("portrait and multi-image galleries preserve supplied proportions", () => {
  const gallery = harness();
  const mobile = { ...image, file: "/mobile.png", width: 390, height: 844 };
  const portrait = gallery.ProjectScreenshot({ image: mobile });
  assert.equal(portrait.props.className, "project-shot portrait");
  assert.equal(frame(portrait).props.style.aspectRatio, "390 / 844");
  assert.equal(gallery.default({ images: [image, mobile] }).props.children.length, 2);
});
