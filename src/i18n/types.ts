export interface HomeContent {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  hero: {
    title: string;
    subtitle: string;
    badges: string[];
  };
  imageCta: {
    heading: string;
    text: string;
    button: string;
  };
  whatIs: {
    heading: string;
    paragraphs: string[];
    formatsHeading: string;
    formats: { name: string; description: string }[];
  };
  ways: {
    heading: string;
    cards: { title: string; bodyHtml: string }[];
  };
  howTo: {
    heading: string;
    intro: string;
    steps: { step: string; title: string; text: string }[];
  };
  otherTools: {
    heading: string;
    cards: { title: string; description: string }[];
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
}
