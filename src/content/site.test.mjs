import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { mainNav } from "./site.ts";
import { amountImpact, donationAmounts, formatUsd } from "./donations.ts";

const appDir = fileURLToPath(new URL("../app/", import.meta.url));
const pageExists = (path) => existsSync(`${appDir}${path === "/" ? "" : path.slice(1) + "/"}page.tsx`);

describe("main navigation", () => {
  test("top-level order agreed with LHO", () => {
    assert.deepEqual(
      mainNav.map((item) => item.label),
      ["Home", "About", "Programmes", "Stories", "Get Involved", "Contact"],
    );
  });

  test("About dropdown holds the team, governance and safeguarding", () => {
    const about = mainNav.find((item) => item.label === "About");
    assert.deepEqual(
      about.children.map((child) => child.href),
      ["/about#who-we-are", "/about#vision", "/team", "/team#governance", "/team#safeguarding"],
    );
  });

  test("every menu link points to a page that exists", () => {
    for (const item of mainNav) {
      for (const href of [item.href, ...(item.children ?? []).map((c) => c.href)]) {
        assert.ok(pageExists(href.split("#")[0]), `no page for ${href}`);
      }
    }
  });
});

describe("donation amounts", () => {
  test("three suggested amounts", () => {
    assert.equal(donationAmounts.length, 3);
  });

  test("each suggested amount has a published impact example", () => {
    for (const amount of donationAmounts) assert.ok(amountImpact[amount], `no impact text for $${amount}`);
  });
});

describe("money formatting", () => {
  test("whole dollars have no cents, other amounts always two digits", () => {
    assert.equal(formatUsd(50), "$50");
    assert.equal(formatUsd(37.5), "$37.50");
    assert.equal(formatUsd(1250), "$1,250");
  });
});
