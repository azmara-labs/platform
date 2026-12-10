import type { Metadata } from "next";

/**
 * The openGraph and twitter blocks for a page.
 *
 * Next.js replaces the layout's openGraph and twitter objects wholesale when a page sets its own,
 * so a page that only passes a title and description loses the card image and the large-card
 * setting. Every page builds these through here so link previews on X, LinkedIn, Slack and
 * Hacker News always show the same 1200x630 card (app/opengraph-image.tsx).
 */

const siteName = "Azmara Platform";
const cardImage = "/opengraph-image";

type SocialInput = { title: string; description?: string; url: string };

export function socialMetadata({
  title,
  description,
  url,
}: SocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url,
      images: [{ url: cardImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [cardImage],
    },
  };
}
