import tommy from "@/assets/team/tommy.jpg";
import daniel from "@/assets/team/daniel-brooks.jpg";
import olivia from "@/assets/team/olivia-bennett.jpg";
import marcus from "@/assets/team/marcus-reed.jpg";
import ethan from "@/assets/team/ethan-walker.jpg";
import sophia from "@/assets/team/sophia-martinez.jpg";
import james from "@/assets/team/james-carter.jpg";
import ava from "@/assets/team/ava-thompson.jpg";
import noah from "@/assets/team/noah-williams.jpg";
import isabella from "@/assets/team/isabella-chen.jpg";
import liam from "@/assets/team/liam-foster.jpg";
import grace from "@/assets/team/grace-patel.jpg";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  photo: string;
  /** Tommy is the confirmed founder; all other profiles are illustrative until approved. */
  illustrative: boolean;
};

export const founder: TeamMember = {
  slug: "tommy",
  name: "Tommy",
  role: "Founder & Project Director",
  discipline: "Leadership",
  bio: "Tommy founded ADERON Design Group to give homeowners, contractors and developers a single, organized point of contact for architectural and engineering documentation. He leads project intake, sets the scope with each client, coordinates the disciplines working on a drawing package and keeps communication clear from the first call to final delivery. His focus is simple: thoughtful design, practical documents and a process clients can follow.",
  photo: tommy,
  illustrative: false,
};

export const team: TeamMember[] = [
  {
    slug: "daniel-brooks",
    name: "Daniel Brooks",
    role: "Senior Project Manager",
    discipline: "Project Management",
    bio: "Daniel keeps multi-discipline packages on schedule — tracking scope, revision rounds and client decisions so every sheet in a set reflects the same agreed design.",
    photo: daniel,
    illustrative: true,
  },
  {
    slug: "olivia-bennett",
    name: "Olivia Bennett",
    role: "Architectural Design Lead",
    discipline: "Architectural",
    bio: "Olivia shapes floor plans, elevations and sections, translating a client's goals for a home, addition or tenant space into clear, buildable architectural drawings.",
    photo: olivia,
    illustrative: true,
  },
  {
    slug: "marcus-reed",
    name: "Marcus Reed",
    role: "Civil Engineering Coordinator",
    discipline: "Civil",
    bio: "Marcus coordinates site plans, grading and drainage documentation and utility layouts, making sure what happens on the site supports what happens in the building.",
    photo: marcus,
    illustrative: true,
  },
  {
    slug: "ethan-walker",
    name: "Ethan Walker",
    role: "Structural Design Lead",
    discipline: "Structural",
    bio: "Ethan develops framing plans, foundation drawings and connection details for wall removals, carports, canopies, decks and other structural scopes.",
    photo: ethan,
    illustrative: true,
  },
  {
    slug: "sophia-martinez",
    name: "Sophia Martinez",
    role: "MEP Design Coordinator",
    discipline: "MEP",
    bio: "Sophia brings mechanical, electrical and plumbing layouts together, resolving routing conflicts early so systems fit the architecture and the structure.",
    photo: sophia,
    illustrative: true,
  },
  {
    slug: "james-carter",
    name: "James Carter",
    role: "Construction & Contractor Liaison",
    discipline: "Construction",
    bio: "James is the bridge to the field — answering contractor questions, reviewing site conditions against the drawings and feeding practical lessons back into the design.",
    photo: james,
    illustrative: true,
  },
  {
    slug: "ava-thompson",
    name: "Ava Thompson",
    role: "Mechanical & HVAC Design Specialist",
    discipline: "Mechanical",
    bio: "Ava lays out HVAC equipment, ductwork and ventilation, and prepares the mechanical schedules that let installers and reviewers understand the system at a glance.",
    photo: ava,
    illustrative: true,
  },
  {
    slug: "noah-williams",
    name: "Noah Williams",
    role: "Electrical Design Specialist",
    discipline: "Electrical",
    bio: "Noah prepares electrical floor plans, lighting layouts and power distribution drawings, with equipment schedules that keep panels, circuits and fixtures organized.",
    photo: noah,
    illustrative: true,
  },
  {
    slug: "isabella-chen",
    name: "Isabella Chen",
    role: "Plumbing Design Specialist",
    discipline: "Plumbing",
    bio: "Isabella documents water supply and sanitary drainage layouts and fixture schedules, coordinating pipe routes with framing and finished spaces.",
    photo: isabella,
    illustrative: true,
  },
  {
    slug: "liam-foster",
    name: "Liam Foster",
    role: "CAD & BIM Manager",
    discipline: "CAD / BIM",
    bio: "Liam maintains drawing standards, templates and models, so every package leaves the studio with consistent layers, line weights, sheet numbering and title blocks.",
    photo: liam,
    illustrative: true,
  },
  {
    slug: "grace-patel",
    name: "Grace Patel",
    role: "Client Relations & Project Support",
    discipline: "Client Support",
    bio: "Grace is often the first voice clients hear — gathering project information, organizing uploaded files and keeping everyone updated on progress and next steps.",
    photo: grace,
    illustrative: true,
  },
];

export const allTeam: TeamMember[] = [founder, ...team];
