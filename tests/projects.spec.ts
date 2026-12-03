import { test, expect } from "@playwright/test";
import { projects } from "../app/data/project";

for (const width of [1440, 768, 390]) {
  test(`project archive and case studies at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    for (const route of ["/", "/projects", ...projects.map(project => `/projects/${project.slug}`)]) {
      expect((await page.goto(route))?.status()).toBe(200);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator("main")).toBeVisible();
      await page.screenshot({ path: `.next/qa-${route.replaceAll("/", "-") || "home"}-${width}.png`, fullPage: true });
      await expect(page.getByRole("img").first()).toHaveAccessibleName(/preview pending/);
      for (const image of await page.locator("img").all()) {
        await expect(image).toHaveAttribute("alt", /\S/);
        expect(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      }
    }
    expect(errors).toEqual([]);
    await page.screenshot({ path: `.next/qa-project-${width}.png`, fullPage: true });
  });
}

test("archive, case study, adjacent navigation and exact external URLs", async ({ page }) => {
  await page.goto("/projects");
  for (const project of projects) {
    const article = page.locator("article").filter({ has: page.getByRole("heading", { name: project.name, exact: true }) });
    const external = article.getByRole("link", { name: "Live project" });
    await expect(external).toHaveAttribute("href", project.liveUrl);
    await expect(external).toHaveAttribute("target", "_blank");
    await expect(external).toHaveAttribute("rel", /noopener/);
    await article.getByRole("link", { name: "View case study" }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${project.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
    await expect(page.locator("main").getByRole("link", { name: "Live project" })).toHaveAttribute("href", project.liveUrl);
    await expect(page.getByRole("heading", { name: "Technical implementation" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "My role & responsibilities" })).toHaveCount(0);
    const index = projects.indexOf(project);
    await page.getByRole("link", { name: /Next project/ }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${projects[(index + 1) % projects.length].slug}$`));
    await page.getByRole("link", { name: /Previous project/ }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${project.slug}$`));
    await page.getByRole("link", { name: "All projects" }).click();
  }
  expect((await page.goto("/projects/not-a-project"))?.status()).toBe(404);
});

test("mobile menu and keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  const toggle = page.getByRole("button", { name: /Menu \+|Close -/ });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Work", exact: true }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#projects$/);
});

test("all internal links on project routes resolve", async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of ["/", "/projects", ...projects.map(project => `/projects/${project.slug}`)]) {
    await page.goto(route);
    for (const href of await page.locator("a[href]").evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute("href")!))) {
      if (href.startsWith("/")) links.add(href.split("#")[0] || "/");
      if (href.startsWith("#")) expect(await page.locator(`[id="${href.slice(1)}"]`).count()).toBe(1);
    }
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});
