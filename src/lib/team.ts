import { Building2, Cable, Droplets, FileCheck2, Fan, Landmark, Layers3, Waypoints } from "lucide-react";
import adu12 from "@/assets/projects/adu-12.jpg.asset.json";
import adu14 from "@/assets/projects/adu-14.jpg.asset.json";
import adu1 from "@/assets/projects/adu-1.jpg.asset.json";
import condoSite from "@/assets/projects/condo-site.jpg.asset.json";
import carport5 from "@/assets/projects/carport-5.jpg.asset.json";
import condoSections from "@/assets/projects/condo-sections.jpg.asset.json";
import pmPlFloor from "@/assets/projects/permit-pl-floor.jpg.asset.json";
import adu9 from "@/assets/projects/adu-9.jpg.asset.json";

export const founder = {
  name: "Tommy",
  role: "Founder & Project Director",
  bio: "Tommy founded ADERON Design Group to give homeowners, contractors and developers a single, organized point of contact for architectural and engineering documentation. He leads project intake, sets the scope with each client, coordinates the disciplines working on a drawing package and keeps communication clear from the first call to final delivery. His focus is simple: thoughtful design, practical documents and a process clients can follow.",
  /** Set to an approved photograph of Tommy when one is supplied. */
  photo: null as string | null,
};

export type Capability = {
  title: string;
  icon: typeof Building2;
  text: string;
  items: string[];
  to: string;
  image: string;
  imageAlt: string;
};

export const capabilities: Capability[] = [
  {
    title: "Architectural Design",
    icon: Building2,
    text: "Floor plans, elevations, sections and schedules that define the design and read clearly at plan review.",
    items: ["Floor & roof plans", "Elevations & sections", "Door & window schedules"],
    to: "/services/architectural-design",
    image: pmPlFloor.url,
    imageAlt: "Architectural floor plans from a residential permit set",
  },
  {
    title: "Civil Engineering",
    icon: Landmark,
    text: "Site layout, grading, drainage and utility documentation, prepared where qualified and authorized.",
    items: ["Site plans", "Grading & drainage", "Utility layouts"],
    to: "/services/civil-engineering",
    image: condoSite.url,
    imageAlt: "Site plan showing a building footprint and landscaped grounds",
  },
  {
    title: "Structural Engineering",
    icon: Layers3,
    text: "Foundations, framing and connection details for alterations, decks, carports, canopies and new homes.",
    items: ["Foundation plans", "Framing plans", "Connection details"],
    to: "/services/structural-engineering",
    image: carport5.url,
    imageAlt: "Welded steel connection details for a carport",
  },
  {
    title: "Mechanical Engineering",
    icon: Fan,
    text: "HVAC layouts, equipment locations and ventilation documentation coordinated with the architecture.",
    items: ["HVAC layouts", "Ductwork routing", "Equipment schedules"],
    to: "/services/mep-engineering",
    image: adu9.url,
    imageAlt: "Building section used to coordinate building systems",
  },
  {
    title: "Electrical Engineering",
    icon: Cable,
    text: "Lighting, power and device layouts with legends and notes that installers can follow.",
    items: ["Lighting & power plans", "Device legends", "Panel coordination"],
    to: "/services/mep-engineering",
    image: adu12.url,
    imageAlt: "Ground floor electrical plan with legend",
  },
  {
    title: "Plumbing Engineering",
    icon: Droplets,
    text: "Water supply, sanitary drainage and fixture layouts coordinated with framing and finishes.",
    items: ["Supply & waste layouts", "Fixture legends", "Riser coordination"],
    to: "/services/mep-engineering",
    image: adu14.url,
    imageAlt: "Plumbing plan with hot, cold and sewer lines",
  },
  {
    title: "CAD & BIM Documentation",
    icon: Waypoints,
    text: "Consistent drawing standards, sheet organization and coordinated models across every discipline.",
    items: ["Drafting standards", "Sheet indexing", "Coordinated sets"],
    to: "/projects",
    image: condoSections.url,
    imageAlt: "Building sections from an architectural drawing set",
  },
  {
    title: "Permit Drawing Support",
    icon: FileCheck2,
    text: "Organized drawing packages and revision support for plan-review comments — approval always rests with the jurisdiction.",
    items: ["Permit drawing sets", "Plan-review revisions", "Document organization"],
    to: "/services/permit-drawings",
    image: adu1.url,
    imageAlt: "Ground floor plan from a construction drawing set",
  },
];
