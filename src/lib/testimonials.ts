export type Testimonial = {
  name: string;
  clientType: string;
  project: string;
  quote: string;
};

/**
 * true while the testimonials below are invented sample content.
 * Replace the list with approved client reviews and set this to false.
 */
export const TESTIMONIALS_ARE_SAMPLES = true;

export const SAMPLE_LABEL = "Illustrative Testimonials — Sample Content";

export const testimonials: Testimonial[] = [
  {
    name: "Sarah James",
    clientType: "Homeowner",
    project: "Residential Renovation",
    quote:
      "We needed help updating our renovation drawings, and ADERON made the process much easier to understand. The team communicated clearly, paid attention to the details, and kept everything organized from beginning to end.",
  },
  {
    name: "Michael Turner",
    clientType: "General Contractor",
    project: "Structural Drawing Support",
    quote:
      "Working with ADERON was a smooth experience. The drawings were well organized, communication was straightforward, and the attention to structural details made coordinating the project much easier.",
  },
  {
    name: "Rebecca Collins",
    clientType: "Residential Builder",
    project: "New Home Construction Plans",
    quote:
      "I appreciated the team's professionalism and understanding of what we needed. The plans were clearly presented, and the overall coordination helped us move through the design process with confidence.",
  },
  {
    name: "Daniel Foster",
    clientType: "Property Developer",
    project: "Commercial Design Coordination",
    quote:
      "ADERON took a practical and organized approach to our project. Their attention to architectural and engineering coordination made the documentation process easier to manage.",
  },
  {
    name: "Olivia Brooks",
    clientType: "Architectural Designer",
    project: "Structural & Architectural Coordination",
    quote:
      "Good coordination is essential when working across different design disciplines. I appreciated ADERON's organized communication and the attention given to keeping the drawings consistent.",
  },
  {
    name: "Andrew Miller",
    clientType: "Remodeling Contractor",
    project: "Permit Drawing Revisions",
    quote:
      "The team understood the drawing revisions we needed and communicated clearly throughout the process. I particularly appreciated their attention to detail and organized approach to the work.",
  },
];
