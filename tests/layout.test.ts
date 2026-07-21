import { readFileSync } from "node:fs";

describe("RootLayout hydration boundary", () => {
  it("accepts browser-extension attributes injected onto body before hydration", () => {
    const layoutSource = readFileSync("app/layout.tsx", "utf8");

    expect(layoutSource).toContain("<body suppressHydrationWarning>{children}</body>");
    expect(layoutSource).not.toContain("<html suppressHydrationWarning");
  });
});
