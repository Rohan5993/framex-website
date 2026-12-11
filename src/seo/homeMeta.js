import { faqItems } from "../data/faq";

export const HOME_TITLE = "FrameX | LinkedIn Positioning-to-Pipeline System";
export const HOME_DESCRIPTION =
  "FrameX (TheFrameX) helps B2B companies turn LinkedIn into qualified pipeline with five connected systems: positioning, authority content, lead resources, buyers signal, and conversations.";
export const HOME_CANONICAL = "https://theframex.com/";

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildHomeBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: HOME_CANONICAL,
      },
    ],
  };
}
