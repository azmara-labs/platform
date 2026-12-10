import { describe, expect, it } from "vitest";
import { socialMetadata } from "./social-metadata";

describe("socialMetadata", () => {
  const meta = socialMetadata({ title: "Guide", description: "A guide.", url: "/docs/guide" });

  it("always carries the card image, so a page's own block cannot drop it", () => {
    expect(meta.openGraph).toMatchObject({
      url: "/docs/guide",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    });
    expect(meta.twitter).toMatchObject({ images: ["/opengraph-image"] });
  });

  it("asks X for the large card, not the small summary", () => {
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("keeps the site name and type the layout sets", () => {
    expect(meta.openGraph).toMatchObject({ type: "website", siteName: "Azmara Platform" });
  });
});
