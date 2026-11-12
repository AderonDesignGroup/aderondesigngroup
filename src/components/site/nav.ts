export const serviceLinks = [
  { to: "/services/architectural-design", label: "Architectural Design", code: "A" },
  { to: "/services/civil-engineering", label: "Civil Engineering", code: "C" },
  { to: "/services/structural-engineering", label: "Structural Engineering", code: "S" },
  { to: "/services/mep-engineering", label: "MEP Engineering", code: "M" },
  { to: "/services/permit-drawings", label: "Permit Drawing Support", code: "P" },
] as const;

export const companyLinks = [
  { to: "/about", label: "About Us" },
  { to: "/team", label: "Our Team" },
  { to: "/process", label: "Our Process" },
  { to: "/testimonials", label: "Client Experience" },
  { to: "/faq", label: "FAQ" },
  { to: "/book", label: "Book a Consultation" },
] as const;
