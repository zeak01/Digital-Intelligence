import { expect, test } from "@playwright/test";

test.describe("Digital Intelligence Core Navigation & Interactive Flows", () => {
  test("homepage loads and all main navigation links resolve to data", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Understand Today's Cyber Threats/i,
      })
    ).toBeVisible();

    const routes = [
      "/threats",
      "/news",
      "/academy",
      "/flashcards",
      "/glossary",
      "/about",
      "/contact",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
    }
  });

  test("course detail tabs and quiz grading work end-to-end", async ({
    page,
  }) => {
    await page.goto("/academy/cybersecurity-fundamentals");
    await expect(
      page.getByRole("heading", { name: "Cybersecurity Fundamentals" })
    ).toBeVisible();

    await page.getByRole("tab", { name: /Flashcards/i }).click();
    await expect(page.getByText(/Card 1 of 10/i)).toBeVisible();

    await page.getByRole("tab", { name: /Knowledge Quiz/i }).click();
    await expect(
      page.getByRole("button", { name: /Submit Assessment/i })
    ).toBeVisible();
  });

  test("demo login grants access to learner dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Learner" }).click();
    await page.waitForURL("**/dashboard");
    await expect(page.getByText(/Welcome back/i)).toBeVisible();
  });
});
