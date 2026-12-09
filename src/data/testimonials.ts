/*
  Testimonials. The section is not rendered while this list is empty.

  Only add real quotes you have permission to publish, copied word for word.
  Example (delete the slashes to use it):

  {
    quote: "Exact words from the client.",
    name: "Their name",
    role: "Their title, Company",
    // Optional: where the quote can be checked, e.g. a Fiverr review or LinkedIn recommendation.
    source: { label: "Fiverr review", href: "https://..." },
  },
*/

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  source?: { label: string; href: string };
};

export const testimonials: Testimonial[] = [];
