import architectural from "@/assets/service-architectural.jpg";
import civil from "@/assets/service-civil.jpg";
import structural from "@/assets/service-structural.jpg";
import mep from "@/assets/service-mep.jpg";

export type ServiceGroup = { title: string; items: { name: string; text: string }[] };

export type Service = {
  slug: "architectural-design" | "civil-engineering" | "structural-engineering" | "mep-engineering";
  path:
    | "/services/architectural-design"
    | "/services/civil-engineering"
    | "/services/structural-engineering"
    | "/services/mep-engineering";
  code: string;
  title: string;
  short: string;
  image: string;
  imageAlt: string;
  intro: string[];
  projectTypes: string[];
  groups: ServiceGroup[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  note?: string;
};

const LICENSE_NOTE =
  "Regulated engineering work, including sealed or stamped documents, is provided only where appropriately qualified and authorized professionals are engaged for the project's jurisdiction.";

export const services: Service[] = [
  {
    slug: "architectural-design",
    path: "/services/architectural-design",
    code: "A",
    title: "Architectural Design",
    short:
      "Floor plans, elevations, sections and construction drawings for new homes, additions, renovations and tenant spaces.",
    image: architectural,
    imageAlt: "Architectural floor plans and elevations on a design desk with a scale ruler",
    intro: [
      "Good architecture starts with a clear plan. We translate your goals — more space, a better layout, a new building — into organized architectural drawings that contractors can price, reviewers can read and owners can understand.",
      "From a single-room remodel to a multi-story residential building, we prepare drawing sets scaled to the project, coordinated with structural and MEP information where the scope requires it.",
    ],
    projectTypes: [
      "New single-family homes",
      "Residential additions",
      "Kitchen, bath & whole-house remodels",
      "Multifamily & mixed-use buildings",
      "Commercial tenant spaces",
      "Change-of-use documentation",
    ],
    groups: [
      {
        title: "Design & planning",
        items: [
          { name: "Residential architectural plans", text: "Complete plan sets for new homes and major renovations." },
          { name: "Floor plans", text: "Dimensioned layouts showing walls, doors, windows, fixtures and room uses." },
          { name: "Space planning", text: "Test-fits and layout options before you commit to a design." },
          { name: "Residential additions", text: "Plans that tie new space cleanly into the existing structure." },
        ],
      },
      {
        title: "Documentation",
        items: [
          { name: "Elevations", text: "Exterior and interior elevations describing heights, materials and openings." },
          { name: "Building sections", text: "Cuts through the building that explain floor-to-floor relationships." },
          { name: "Renovation & remodeling drawings", text: "Existing and proposed conditions shown side by side." },
          { name: "Construction drawing preparation", text: "Coordinated sheets, schedules and notes ready for pricing and building." },
        ],
      },
      {
        title: "Permit & drafting support",
        items: [
          { name: "Permit application drawing support", text: "Drawing sets organized for local plan review submittals." },
          { name: "Architectural drafting", text: "CAD drafting from sketches, markups or existing records." },
        ],
      },
    ],
    deliverables: [
      "Cover sheet with drawing index & code summary",
      "Site plan (where in scope)",
      "Existing & proposed floor plans",
      "Roof plan",
      "Exterior elevations",
      "Building sections",
      "Door & window schedules",
      "Enlarged plans & details",
    ],
    faqs: [
      {
        q: "Can you work from my hand sketch or an old set of plans?",
        a: "Yes. Sketches, photos, measurements and existing drawings are all useful starting points. We'll tell you if a site measure or additional information is needed.",
      },
      {
        q: "Do you prepare drawings for permit submittal?",
        a: "We prepare drawing sets organized for permit submittal and can revise them in response to plan-review comments within the agreed scope. Approval decisions are made by the reviewing authority.",
      },
      {
        q: "Can the architectural set include structural and MEP sheets?",
        a: "Yes — we coordinate architectural, structural and MEP documentation in one package when the project needs it.",
      },
    ],
    related: ["multifamily-condominium-amenities", "load-bearing-wall-modification"],
  },
  {
    slug: "civil-engineering",
    path: "/services/civil-engineering",
    code: "C",
    title: "Civil Engineering",
    short: "Site plans, grading and drainage documentation, utility layouts and site development drawing packages.",
    image: civil,
    imageAlt: "Aerial view of a graded residential site with new roads, drainage inlets and utility trenches",
    intro: [
      "What happens outside the building matters as much as what happens inside. Our civil drafting and coordination services document how a project sits on its site — access, grading, drainage and utilities.",
      "We prepare clear site documentation for residential lots and smaller commercial sites, and coordinate it with the architectural and structural drawings so the whole package tells one consistent story.",
    ],
    projectTypes: [
      "Residential lot development",
      "Additions affecting site coverage",
      "Driveways, parking & site access",
      "Small commercial sites",
      "Accessory structures & carports",
      "Drainage improvements",
    ],
    groups: [
      {
        title: "Site documentation",
        items: [
          { name: "Site plan drafting", text: "Property lines, setbacks, building footprint and site features." },
          { name: "Site layout coordination", text: "Locating structures, parking and access within site constraints." },
          { name: "Site development drawings", text: "Organized drawings describing proposed site work." },
        ],
      },
      {
        title: "Grading, drainage & utilities",
        items: [
          { name: "Grading & drainage documentation", text: "Spot elevations, slopes and drainage paths shown clearly." },
          { name: "Utility layout coordination", text: "Water, sewer, storm and electrical service routing." },
          { name: "Civil drawing packages", text: "Site sheets assembled and coordinated with the full set." },
          { name: "Site-related permit documentation", text: "Site information organized for permit and plan review." },
        ],
      },
    ],
    deliverables: [
      "Site plan with setbacks & coverage",
      "Grading & drainage plan",
      "Utility layout plan",
      "Site details",
      "Erosion control notes (where required)",
    ],
    faqs: [
      {
        q: "Do I need a survey before you start a site plan?",
        a: "Often, yes. Many jurisdictions require site plans based on a current boundary or topographic survey. If you have one, upload it with your inquiry; if not, we'll explain what's typically needed.",
      },
      {
        q: "Do you provide sealed civil engineering drawings?",
        a: "Sealed civil engineering documents are provided only where an appropriately licensed professional is engaged for the project's state. We'll confirm what your jurisdiction requires before work begins.",
      },
    ],
    related: ["freestanding-steel-carport", "multifamily-condominium-amenities"],
    note: LICENSE_NOTE,
  },
  {
    slug: "structural-engineering",
    path: "/services/structural-engineering",
    code: "S",
    title: "Structural Engineering",
    short:
      "Framing plans, foundations, beam and column layouts, connection details and structural documentation for wood and steel.",
    image: structural,
    imageAlt: "Steel structural frame of a commercial building under construction against a blue sky",
    intro: [
      "Structural drawings tell a builder exactly how loads travel from the roof to the ground. We document that load path with framing plans, foundation drawings and the connection details that hold it together.",
      "Our structural work spans wall removals and beam replacements, decks and pergolas, steel carports and solar parking canopies, and residential and light commercial framing.",
    ],
    projectTypes: [
      "Load-bearing wall removal",
      "Beam & header replacement",
      "Steel carports & canopies",
      "Solar parking structures",
      "Decks & pergolas",
      "Residential & light commercial framing",
    ],
    groups: [
      {
        title: "Framing & foundations",
        items: [
          { name: "Structural framing plans", text: "Joist, rafter, beam and post layouts with sizes and spacing." },
          { name: "Foundation drawings", text: "Footings, piers, slabs and anchorage shown in plan and detail." },
          { name: "Beam and column layouts", text: "Load-bearing elements located and sized on the drawings." },
          { name: "Load-bearing wall modifications", text: "Removal and replacement of bearing walls with new beams and posts." },
        ],
      },
      {
        title: "Steel & wood details",
        items: [
          { name: "Steel framing details", text: "HSS posts, beams, purlins, base plates and welded connections." },
          { name: "Wood framing details", text: "LVL beams, headers, posts and fastening requirements." },
          { name: "Structural connection details", text: "Enlarged details for every critical joint." },
          { name: "Carport and canopy designs", text: "Freestanding and cantilevered structures, including solar canopies." },
        ],
      },
      {
        title: "Analysis & documentation",
        items: [
          { name: "Structural calculations & review coordination", text: "Calculation packages prepared or coordinated as the scope requires." },
          { name: "Residential & commercial structural documentation", text: "General notes, design criteria and structural sheets." },
        ],
      },
    ],
    deliverables: [
      "Structural general notes & design criteria",
      "Foundation plan & details",
      "Framing plans",
      "Beam, header & column schedules",
      "Connection details",
      "Calculation package (where in scope)",
    ],
    faqs: [
      {
        q: "Can you help me remove a load-bearing wall?",
        a: "Yes. We document the existing condition, the wall to be removed and the new beam, post and support details needed to carry the load.",
      },
      {
        q: "Will my structural drawings be stamped?",
        a: "Stamping depends on your jurisdiction and project. Where a seal is required, it is provided only by a professional engineer licensed in that state and engaged for the project.",
      },
      {
        q: "Do you design solar carports and canopies?",
        a: "Yes — our portfolio includes a freestanding steel carport and a cantilevered solar parking canopy.",
      },
    ],
    related: ["solar-parking-canopy", "freestanding-steel-carport", "load-bearing-wall-modification", "residential-deck-and-pergola"],
    note: LICENSE_NOTE,
  },
  {
    slug: "mep-engineering",
    path: "/services/mep-engineering",
    code: "M",
    title: "MEP Engineering",
    short: "Mechanical, electrical and plumbing layouts, schedules and system coordination for residential and commercial projects.",
    image: mep,
    imageAlt: "Mechanical room with HVAC air handlers, copper piping and electrical panels",
    intro: [
      "Mechanical, electrical and plumbing systems are what make a building work day to day. We prepare MEP drawings that show where equipment goes, how systems are routed and how they fit together with the architecture and structure.",
      "Coordinating the three systems early avoids the costly field conflicts that happen when ducts, pipes and conduit compete for the same space.",
    ],
    projectTypes: [
      "New homes & additions",
      "Remodels & tenant improvements",
      "Restaurants & amenity spaces",
      "Multifamily buildings",
      "Small commercial buildings",
      "Equipment replacements",
    ],
    groups: [
      {
        title: "Mechanical",
        items: [
          { name: "HVAC layouts", text: "Equipment, ductwork, diffusers and returns shown on plan." },
          { name: "Mechanical equipment coordination", text: "Locations, clearances and connections for units and fans." },
          { name: "Ventilation drawings", text: "Exhaust and outdoor-air paths documented clearly." },
          { name: "Mechanical schedules", text: "Equipment schedules that summarize capacities and connections." },
        ],
      },
      {
        title: "Electrical",
        items: [
          { name: "Electrical floor plans", text: "Receptacles, switches, devices and circuiting." },
          { name: "Lighting layouts", text: "Fixture locations and controls coordinated with ceilings." },
          { name: "Power distribution layouts", text: "Panels, feeders and service equipment locations." },
          { name: "Electrical equipment schedules", text: "Panel and fixture schedules for installers and reviewers." },
        ],
      },
      {
        title: "Plumbing",
        items: [
          { name: "Water supply layouts", text: "Hot and cold water distribution to every fixture." },
          { name: "Sanitary drainage layouts", text: "Waste and vent routing with slopes and connections." },
          { name: "Plumbing fixture schedules", text: "Fixture types, connections and counts." },
          { name: "Plumbing system coordination", text: "Pipe routes coordinated with framing and finishes." },
        ],
      },
    ],
    deliverables: [
      "Mechanical (HVAC) plans & schedules",
      "Electrical power & lighting plans",
      "Panel schedules",
      "Plumbing supply & drainage plans",
      "Fixture schedules",
      "MEP general notes",
    ],
    faqs: [
      {
        q: "Can you provide only electrical or only plumbing drawings?",
        a: "Yes. MEP disciplines can be provided individually or together, depending on what your project and jurisdiction require.",
      },
      {
        q: "Do MEP drawings need an engineer's seal?",
        a: "It depends on the project type and local rules. Where sealed MEP documents are required, they are provided only by appropriately licensed professionals engaged for that state.",
      },
    ],
    related: ["multifamily-condominium-amenities"],
    note: LICENSE_NOTE,
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((s) => s.slug === slug)!;
}
