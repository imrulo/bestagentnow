import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", (route) => {
    const request = route.request();
    return new URL(request.url()).origin === origin && ["GET", "HEAD"].includes(request.method())
      ? route.continue()
      : route.abort();
  });
});

test("home renders the domain offer", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("BestAgent.Now | Premium AI Agent Domain For Sale");
  await expect(page.getByRole("heading", { level: 1, name: "Own the Future of Intelligence" })).toBeVisible();
  const hero = page.getByRole("region", { name: "Own the Future of Intelligence" });
  await expect(hero.getByRole("link", { name: "Secure This Domain" })).toBeVisible();
});

test("navigate to the offer, inspect the contact handoff, and open the FAQ", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Opportunity", exact: true }).click();
  await expect(page).toHaveURL(/#opportunity$/);
  const offer = page.getByRole("region", { name: "Exclusive opportunity" });
  const acquire = offer.getByRole("link", { name: "Acquire BestAgent.Now" });
  await expect(acquire).toBeVisible();
  // Inspect the destination; never open a WhatsApp conversation or submit anything.
  const destination = new URL((await acquire.getAttribute("href"))!);
  expect(destination.origin + destination.pathname).toBe("https://wa.me/381641409093");
  expect(destination.searchParams.get("text")).toBe("Hello, I'm interested in acquiring BestAgent.Now");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "FAQ", exact: true }).click();
  const question = page.getByRole("button", { name: "Can I negotiate the price?" });
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("region", { name: "Can I negotiate the price?" })).toContainText("discuss terms");
});
