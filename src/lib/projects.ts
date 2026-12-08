import adu1 from "@/assets/projects/adu-1.jpg.asset.json";
import adu2 from "@/assets/projects/adu-2.jpg.asset.json";
import adu3 from "@/assets/projects/adu-3.jpg.asset.json";
import adu4 from "@/assets/projects/adu-4.jpg.asset.json";
import adu5 from "@/assets/projects/adu-5.jpg.asset.json";
import adu9 from "@/assets/projects/adu-9.jpg.asset.json";
import adu11 from "@/assets/projects/adu-11.jpg.asset.json";
import adu12 from "@/assets/projects/adu-12.jpg.asset.json";
import adu14 from "@/assets/projects/adu-14.jpg.asset.json";
import pmDtArch from "@/assets/projects/permit-dt-arch.jpg.asset.json";
import pmDtFrame from "@/assets/projects/permit-dt-frame.jpg.asset.json";
import pmDtPt from "@/assets/projects/permit-dt-pt.jpg.asset.json";
import pmDtStruct from "@/assets/projects/permit-dt-struct.jpg.asset.json";
import pmPlElev1 from "@/assets/projects/permit-pl-elev1.jpg.asset.json";
import pmPlElev2 from "@/assets/projects/permit-pl-elev2.jpg.asset.json";
import pmPlFire from "@/assets/projects/permit-pl-fire.jpg.asset.json";
import pmPlFloor from "@/assets/projects/permit-pl-floor.jpg.asset.json";
import pmPlFound from "@/assets/projects/permit-pl-found.jpg.asset.json";
import pmPlFrame from "@/assets/projects/permit-pl-frame.jpg.asset.json";
import pmPlInt from "@/assets/projects/permit-pl-int.jpg.asset.json";
import pmPlSect from "@/assets/projects/permit-pl-sect.jpg.asset.json";
import carport3 from "@/assets/projects/carport-3.jpg.asset.json";
import carport4 from "@/assets/projects/carport-4.jpg.asset.json";
import carport5 from "@/assets/projects/carport-5.jpg.asset.json";
import carport6 from "@/assets/projects/carport-6.jpg.asset.json";
import carport7 from "@/assets/projects/carport-7.jpg.asset.json";
import carportRender from "@/assets/projects/carport-render.jpg.asset.json";
import condoDoors from "@/assets/projects/condo-doors.jpg.asset.json";
import condoElev from "@/assets/projects/condo-elev.jpg.asset.json";
import condoGround from "@/assets/projects/condo-ground.jpg.asset.json";
import condoRestaurant from "@/assets/projects/condo-restaurant.jpg.asset.json";
import condoSections from "@/assets/projects/condo-sections.jpg.asset.json";
import condoSite from "@/assets/projects/condo-site.jpg.asset.json";
import condoTypical from "@/assets/projects/condo-typical.jpg.asset.json";
import condoUnit from "@/assets/projects/condo-unit.jpg.asset.json";
import deck2 from "@/assets/projects/deck-2.jpg.asset.json";
import deck3 from "@/assets/projects/deck-3.jpg.asset.json";
import deck4 from "@/assets/projects/deck-4.jpg.asset.json";
import deck5 from "@/assets/projects/deck-5.jpg.asset.json";
import deck7 from "@/assets/projects/deck-7.jpg.asset.json";
import deck8 from "@/assets/projects/deck-8.jpg.asset.json";
import deck9 from "@/assets/projects/deck-9.jpg.asset.json";
import pergola2 from "@/assets/projects/pergola-2.jpg.asset.json";
import pergola3 from "@/assets/projects/pergola-3.jpg.asset.json";
import pergola4 from "@/assets/projects/pergola-4.jpg.asset.json";
import pergola5 from "@/assets/projects/pergola-5.jpg.asset.json";
import solar2 from "@/assets/projects/solar-2.jpg.asset.json";
import solar3 from "@/assets/projects/solar-3.jpg.asset.json";
import solar6 from "@/assets/projects/solar-6.jpg.asset.json";
import solar7 from "@/assets/projects/solar-7.jpg.asset.json";
import solar8 from "@/assets/projects/solar-8.jpg.asset.json";
import wall1 from "@/assets/projects/wall-1.jpg.asset.json";
import wall2 from "@/assets/projects/wall-2.jpg.asset.json";
import wall4 from "@/assets/projects/wall-4.jpg.asset.json";
import wall5 from "@/assets/projects/wall-5.jpg.asset.json";

export type Sector = "Residential" | "Commercial";
export type Discipline = "Architectural" | "Civil" | "Structural" | "Mechanical" | "Electrical" | "Plumbing";

export type Drawing = {
  src: string;
  w: number;
  h: number;
  title: string;
  alt: string;
  /** Sheet group shown as a tab on the project page. */
  group?: string | undefined;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  sectors: Sector[];
  disciplines: Discipline[];
  location?: string;
  summary: string;
  /** The challenge or objective the drawing set addresses. */
  objective: string;
  overview: string[];
  scope: string[];
  deliverables: string[];
  facts: { label: string; value: string }[];
  /** Total sheets in the original drawing package (not all are displayed). */
  packageSheets: number;
  /** Pages of supporting calculations / technical reports (not displayed). */
  calcPages?: number;
  cover: Drawing;
  drawings: Drawing[];
};

const d = (asset: { url: string }, w: number, h: number, title: string, alt: string, group?: string): Drawing => ({
  src: asset.url,
  w,
  h,
  title,
  alt,
  group,
});

export const projects: Project[] = [
  {
    slug: "two-story-single-family-permit-set",
    title: "Two-Story Single-Family Home — Permit Drawing Set",
    category: "Residential Permit Package",
    sectors: ["Residential"],
    disciplines: ["Architectural", "Structural"],
    location: "Southern California",
    summary:
      "A 36-sheet permit package for a two-story production home: floor plans, elevations, interior elevations, foundation and framing plans, sections and construction details.",
    objective:
      "Organize a large, multi-option production-home design into a permit package a plan reviewer can follow in order — with alternate plans, a post-tensioned slab foundation and the structural details builders need on site.",
    overview: [
      "A complete permit drawing set for a two-story, single-family detached home with a two-car garage, four bedrooms and alternate plan options. The package is organized into three sections — general notes, plans and details — so plan reviewers and builders can move through it in order.",
      "The plans section covers alternate first and second floor plans, all four exterior elevations with a Spanish bungalow front, interior elevations, a post-tensioned slab foundation plan, roof and floor framing plans and building sections. The details section collects architectural details, structural details, typical framing and post-tension slab details.",
    ],
    scope: [
      "Cover sheet, sheet index, code information and general notes",
      "Alternate first and second floor plans with floor area calculations",
      "Front, rear, left and right exterior elevations",
      "Interior elevations for kitchen, baths and laundry",
      "Post-tensioned slab foundation plan",
      "Roof and floor framing plans",
      "Building sections A and B",
      "Architectural, structural, typical framing and post-tension details",
    ],
    deliverables: [
      "General notes section (5 sheets)",
      "Plans section (14 sheets)",
      "Details section (17 sheets)",
    ],
    facts: [
      { label: "Sheets", value: "36 across 3 sections" },
      { label: "Living area", value: "≈ 2,299 sq ft + 2-car garage" },
      { label: "Stories", value: "2" },
      { label: "Foundation", value: "Post-tensioned slab" },
    ],
    packageSheets: 36,
    cover: d(pmPlElev1, 1985, 1497, "Front & left elevations", "Front Spanish bungalow elevation and left elevation of a two-story home", "Elevations"),
    drawings: [
      d(pmPlFloor, 1984, 1498, "First & second floor plans", "First and second floor plans of a two-story single-family home", "Plans"),
      d(pmPlElev1, 1985, 1497, "Front & left elevations", "Front Spanish bungalow elevation and left elevation of a two-story home", "Elevations"),
      d(pmPlElev2, 1983, 1511, "Right, rear & patio elevations", "Right, rear and covered patio elevations", "Elevations"),
      d(pmPlInt, 1985, 1504, "Interior elevations", "Interior elevations of kitchen, bathrooms and laundry", "Elevations"),
      d(pmPlSect, 1121, 1116, "Building sections", "Building sections A and B through the two-story home", "Plans"),
      d(pmPlFound, 1984, 1503, "Foundation plan", "Post-tensioned slab foundation plan with tendon layout", "Structural"),
      d(pmPlFrame, 1985, 1520, "Framing plan", "Roof and floor framing plans", "Structural"),
      d(pmPlFire, 1854, 1355, "Fire sprinkler layout", "Residential fire sprinkler layout plan", "Plans"),
      d(pmDtArch, 1985, 1514, "Architectural details", "Sheet of architectural details including eaves, flashing and guardrails", "Details"),
      d(pmDtStruct, 1978, 1514, "Structural details", "Sheet of structural connection details", "Details"),
      d(pmDtFrame, 1980, 1513, "Typical framing details", "Typical framing cross section and framing elevation details", "Details"),
      d(pmDtPt, 1985, 1520, "Post-tension slab details", "Post-tensioned slab foundation details", "Details"),
    ],
  },
  {
    slug: "adu-unit-construction-drawings",
    title: "Two-Level ADU — Multidisciplinary Construction Drawings",
    category: "Accessory Dwelling Unit",
    sectors: ["Residential"],
    disciplines: ["Architectural", "Structural", "Electrical", "Plumbing"],
    summary:
      "A 14-sheet new-build drawing set for a compact 20′ × 16′ accessory dwelling unit with a loft bedroom, covered porch and deck — architectural, structural, electrical and plumbing sheets in one package.",
    objective:
      "Document a small two-level dwelling completely — layout, foundation, framing, elevations and building systems — so every trade works from one coordinated set.",
    overview: [
      "A new-build accessory dwelling unit with a ground floor of bath, kitchen and living area, a spiral stair to a loft bedroom with walkway and deck, and a covered front porch on pressure-treated 6×6 posts.",
      "The package combines architectural plans and elevations, a foundation plan with footing and wall-section details, floor and roof framing plans, a building section, and ground-floor electrical and plumbing layouts with legends and notes.",
    ],
    scope: [
      "Ground floor and loft (first floor) plans",
      "Floor foundation plan with footing detail and wall section",
      "First-floor framing plan with post-to-beam detail",
      "Front, rear, left and right elevations",
      "Building section with insulation and framing notes",
      "Roof plan and roof framing plan",
      "Electrical plans with legend and notes",
      "Plumbing plan with supply, sewer and fixture legend",
    ],
    deliverables: [
      "Architectural sheets A001–A011",
      "Electrical sheets E001–E002",
      "Plumbing sheet P001",
    ],
    facts: [
      { label: "Footprint", value: "20′-0″ × 16′-0″ + porch" },
      { label: "Levels", value: "Ground floor + loft" },
      { label: "Framing", value: "2×10 joists @ 16″, 2×8 rafters @ 24″" },
      { label: "Disciplines", value: "Arch / Structural / Electrical / Plumbing" },
    ],
    packageSheets: 14,
    cover: d(adu1, 1800, 1200, "Ground floor plan", "ADU ground floor plan with bath, kitchen, living area, spiral stair and porch", "Architectural"),
    drawings: [
      d(adu1, 1800, 1200, "Ground floor plan", "ADU ground floor plan with bath, kitchen, living area, spiral stair and porch", "Architectural"),
      d(adu2, 1800, 1200, "Loft floor plan", "ADU first floor plan with loft bedroom, walkway and deck", "Architectural"),
      d(adu5, 1800, 1200, "Front elevation", "ADU front elevation with level markers", "Architectural"),
      d(adu9, 1800, 1200, "Building section", "ADU building section with framing and insulation notes", "Architectural"),
      d(adu3, 1800, 1200, "Foundation plan & footing details", "Floor foundation plan with footing detail and wall section", "Structural"),
      d(adu4, 1800, 1200, "First-floor framing plan", "First floor framing plan with joists, beams and post-to-beam detail", "Structural"),
      d(adu11, 1800, 1200, "Roof framing plan", "Roof framing plan with ridge beam and rafters at 24 inches on center", "Structural"),
      d(adu12, 1800, 1200, "Electrical plan", "Ground floor electrical plan with lighting, outlets and legend", "MEP"),
      d(adu14, 1800, 1200, "Plumbing plan", "Plumbing plan with hot, cold and sewer lines and fixture legend", "MEP"),
    ],
  },
  {
    slug: "multifamily-condominium-amenities",
    title: "Multifamily Condominium & Amenities Building",
    category: "Architectural Drawing Package",
    sectors: ["Residential", "Commercial"],
    disciplines: ["Architectural"],
    location: "New Jersey",
    summary:
      "A 20-sheet architectural set for a four-story condominium building with ground-floor restaurants, event rooms and an owner lounge.",
    objective:
      "Document a mixed residential and amenity building so that unit layouts, shared ground-floor spaces, sections and elevations read as one consistent architectural set.",
    overview: [
      "This architectural package documents a long-bar, four-story condominium building with residential units on the upper floors and shared amenities at ground level — two restaurants, two event rooms and an owner lounge for movies and gaming.",
      "The set moves from the site plan through each floor plan, the roof plan, building sections and full elevations, and finishes with enlarged amenity plans, unit layouts, door and window schedules and stair details.",
    ],
    scope: [
      "Site plan with building footprint and landscape layout",
      "Ground, typical (first to third) floor and roof plans",
      "Enlarged unit plans and amenity space layouts",
      "Building sections A–A′ and B–B′",
      "Front, back and side elevations",
      "Door and window schedules and stair details",
    ],
    deliverables: [
      "Cover sheet with drawing index, symbols and code references",
      "20 coordinated architectural sheets (A0–A19)",
      "Door & window schedules",
    ],
    facts: [
      { label: "Sheets", value: "20 (A0–A19)" },
      { label: "Stories", value: "4" },
      { label: "Codes referenced", value: "2021 IBC / IRC, ASCE 7-16" },
      { label: "Discipline", value: "Architectural" },
    ],
    packageSheets: 20,
    cover: d(condoElev, 1800, 812, "Front & back elevations", "Front and back elevation drawings of a four-story condominium building"),
    drawings: [
      d(condoElev, 1800, 812, "Front & back elevations", "Front and back elevation drawings of a four-story condominium building"),
      d(condoGround, 1800, 553, "Ground floor plan", "Ground floor plan showing restaurants, event rooms and owner lounge"),
      d(condoTypical, 1800, 581, "First to third floor plan", "Typical upper floor plan with repeated residential units"),
      d(condoSections, 1800, 986, "Building sections", "Building sections A to A′ and B to B′"),
      d(condoSite, 1017, 1570, "Site plan", "Site plan with the building footprint and landscaped grounds"),
      d(condoUnit, 1057, 1424, "Enlarged unit plan", "Enlarged plan of a residential condominium unit"),
      d(condoRestaurant, 1800, 1020, "Restaurant plan", "Enlarged ground-floor restaurant plan"),
      d(condoDoors, 1550, 1536, "Door & window schedule", "Door and window elevations with schedule table"),
    ],
  },
  {
    slug: "freestanding-steel-carport",
    title: "25′ × 25′ Freestanding Steel Carport",
    category: "Steel Carport Design",
    sectors: ["Residential"],
    disciplines: ["Structural"],
    location: "Dallas, Texas",
    summary:
      "Permit drawing set for a freestanding steel carport with HSS posts, perimeter beams, C-purlins and a 26 ga R-panel roof.",
    objective:
      "Prepare a clear structural drawing set for a freestanding steel carport application, defining the framing, footings and every welded connection from client-provided information.",
    overview: [
      "A residential carport drawing set prepared for a building permit application, based on client-provided information. The open canopy uses HSS steel posts and perimeter beams, 8″ C-purlins at 3′-6″ on center and a 26 gauge R-panel roof sloping from the alley side to the house side.",
      "Sheets cover the framing layout, footing and column details, a full family of welded connection details, design loading and purlin details, with notes referencing the 2021 IBC, ASCE 7-16, AISC 360-16, AWS D1.1 and ACI 318-19.",
    ],
    scope: [
      "Floor plan with purlin and perimeter-beam layout",
      "Footing plan and column call-out details",
      "Welded connection details (corner, beam-to-post, purlin, base plate, splice)",
      "Design loading summary and framing elevations",
      "Purlin details and welded connection notes",
    ],
    deliverables: [
      "Cover sheet with project summary and general notes",
      "Structural plans, details and connection sheets",
      "Design criteria summary",
    ],
    facts: [
      { label: "Size", value: "25′-0″ × 25′-0″" },
      { label: "Frame", value: "HSS steel posts & beams" },
      { label: "Roof", value: "26 ga R-panel" },
      { label: "Codes referenced", value: "2021 IBC, ASCE 7-16, AISC 360-16" },
    ],
    packageSheets: 7,
    cover: d(carportRender, 1300, 868, "Proposed carport visualization", "Visualization of a dark steel carport with a wood-plank ceiling beside a brick house"),
    drawings: [
      d(carportRender, 1300, 868, "Proposed carport visualization", "Visualization of a dark steel carport with a wood-plank ceiling beside a brick house"),
      d(carport3, 1570, 1199, "Floor plan & column details", "Carport floor plan with purlins, perimeter beams and column details"),
      d(carport4, 1364, 850, "Footing plan & column details", "Footing plan with concrete footings and column call-out details"),
      d(carport5, 1395, 1279, "Connection details", "Family of welded steel connection details for the carport"),
      d(carport6, 1536, 1241, "Design summary & elevations", "Design loading tables and framing elevations"),
      d(carport7, 1554, 1045, "Purlin details", "C-purlin layout and welded purlin connection details"),
    ],
  },
  {
    slug: "solar-parking-canopy",
    title: "Solar Parking Canopy Structure",
    category: "Solar Carport / Canopy Design",
    sectors: ["Commercial"],
    disciplines: ["Structural"],
    summary:
      "Structural drawings for a cantilevered steel solar parking canopy carrying 580 W panels on C-purlins over concrete pedestals.",
    objective:
      "Show how a cantilevered steel canopy carries a solar array over parking, with design loading, framing and panel layout presented so fabricators and reviewers can follow the structure.",
    overview: [
      "A structural drawing set for a two-bay parking canopy that supports a 580 W solar panel array. Curved steel columns rise from concrete pedestals and cantilever rafters out to carry C-purlins at 24″ on center.",
      "The package includes general structural notes and design loading (175 mph design wind speed), a 3D aerial perspective, a structural isometric, the canopy cross section, a spot detail, and the roof framing and panel layout plans.",
    ],
    scope: [
      "General structural notes and design loading criteria",
      "Aerial perspective and structural isometric views",
      "Car parking cross section with apex, ceiling and bollard lines",
      "Spot detail of column, rafter and purlin assembly",
      "Roof framing plan and solar panel layout",
    ],
    deliverables: [
      "Structural notes sheet",
      "3D perspective & isometric sheets",
      "Section, detail and framing plan sheets",
    ],
    facts: [
      { label: "Panels", value: "580 W solar modules" },
      { label: "Purlins", value: "C-purlins @ 24″ o.c." },
      { label: "Design wind speed", value: "175 mph" },
      { label: "Discipline", value: "Structural" },
    ],
    packageSheets: 9,
    cover: d(solar2, 1755, 1070, "Aerial perspective", "3D aerial perspective of a steel solar parking canopy on concrete pedestals"),
    drawings: [
      d(solar2, 1755, 1070, "Aerial perspective", "3D aerial perspective of a steel solar parking canopy on concrete pedestals"),
      d(solar3, 1357, 1070, "Structural isometric", "Structural isometric of canopy columns, rafters and purlins"),
      d(solar6, 1800, 1011, "Car parking cross section", "Cross section of the canopy showing apex, ceiling and bollard lines"),
      d(solar7, 1238, 1055, "Spot detail", "Spot detail of the column and rafter assembly"),
      d(solar8, 1292, 1070, "Roof framing plan", "Roof framing plan with C-purlin spacing"),
    ],
  },
  {
    slug: "load-bearing-wall-modification",
    title: "Residential Load-Bearing Wall Modification",
    category: "Structural Alteration",
    sectors: ["Residential"],
    disciplines: ["Structural", "Architectural"],
    summary:
      "Interior reconfiguration with an 18 ft load-bearing wall portion replaced by an LVL beam, plus wall removals and additions.",
    objective:
      "Open up a home's main living level while keeping the structure sound — showing clearly which walls change and how the load is carried by a new beam and posts.",
    overview: [
      "This residential alteration opens up the main living level. Existing and proposed floor plans identify each wall to be removed, removed and replaced, or added — color-coded so contractors and reviewers can read the intent at a glance.",
      "The key structural move replaces an 18 ft portion of a load-bearing wall between the living and dining rooms with an LVL beam on new posts. Supporting sheets provide modification notes, wall framing notes and typical LVL and header details. Foyer steps are also reconfigured.",
    ],
    scope: [
      "Existing floor plan with color-coded wall modifications",
      "Proposed floor plan with new post and beam locations",
      "Modification and general notes",
      "Wall framing isometric and framing notes",
      "Typical LVL beam, header and connection details",
    ],
    deliverables: [
      "Existing & proposed floor plans",
      "Structural notes and framing details",
      "LVL beam and header detail sheet",
    ],
    facts: [
      { label: "Key element", value: "18 ft LVL beam replacement" },
      { label: "Sheets", value: "5" },
      { label: "Type", value: "Interior structural alteration" },
      { label: "Disciplines", value: "Structural / Architectural" },
    ],
    packageSheets: 5,
    cover: d(wall1, 1800, 987, "Existing floor plan — modifications", "Floor plan with color-coded walls to be removed, replaced and added"),
    drawings: [
      d(wall1, 1800, 987, "Existing floor plan — modifications", "Floor plan with color-coded walls to be removed, replaced and added"),
      d(wall2, 1800, 938, "Proposed floor plan", "Proposed floor plan with new post and LVL beam location"),
      d(wall4, 1640, 996, "Wall framing & notes", "Wall framing isometric with wall framing notes"),
      d(wall5, 1519, 1075, "Typical LVL & header details", "Typical LVL beam, header and connection details"),
    ],
  },
  {
    slug: "residential-deck-and-pergola",
    title: "Residential Deck & Pergola — Two Options",
    category: "Deck & Outdoor Structure",
    sectors: ["Residential"],
    disciplines: ["Structural"],
    summary:
      "A 27′ deck with stairs and guard rails, plus two alternative pergola framing options for the owner to choose from.",
    objective:
      "Give the owner two pergola framing approaches to compare, documented alongside a complete deck, stair and guard rail drawing set.",
    overview: [
      "A 13-sheet drawing set for a 27′ × 27′ L-shaped residential deck with two stairs, guard rail details and foundation post details — paired with two pergola options so the owner could compare framing approaches before construction.",
      "Pergola Option 1 uses 8″ × 8″ columns with doubled 2 × 8 beams and a dense rafter grid; Option 2 uses 6″ × 6″ posts with a simpler 2 × 8 rafter layout. Each option includes a framing plan, elevations, a section and framing-mount details.",
    ],
    scope: [
      "Structural general notes",
      "Deck plan with foundation post detail",
      "Side elevation with stair notes",
      "Deck framing plan and rail details",
      "Pergola Option 1 & Option 2 framing plans, elevations and sections",
    ],
    deliverables: [
      "13 structural sheets",
      "Two alternative pergola framing schemes",
      "Rail, stair and post-footing details",
    ],
    facts: [
      { label: "Deck", value: "27′-0″ × 27′-0″ L-shape" },
      { label: "Pergola", value: "27′-0″ span, two options" },
      { label: "Footings", value: "12″ × 12″ with 6 × 6 posts" },
      { label: "Discipline", value: "Structural" },
    ],
    packageSheets: 13,
    cover: d(deck4, 1347, 1044, "Deck framing plan", "Deck framing plan with joists and stairs"),
    drawings: [
      d(deck2, 1428, 1033, "Deck plan & post detail", "Proposed L-shaped deck plan with a post and footing detail"),
      d(deck4, 1347, 1044, "Deck framing plan", "Deck framing plan with joists and stairs"),
      d(deck3, 1800, 987, "Side elevation", "Deck side elevation with stairs and railing"),
      d(deck5, 1488, 1049, "Rail details", "Guard rail and stair rail details"),
      d(deck7, 1787, 943, "Pergola option 1 — framing plan", "Pergola option one framing plan with rafter grid"),
      d(deck8, 1754, 769, "Pergola option 1 — elevation", "Pergola option one front elevation"),
      d(deck9, 1700, 943, "Pergola option 1 — section", "Pergola section C-C with framing mount detail"),
    ],
  },
  {
    slug: "three-post-pergola",
    title: "Three-Post Attached Pergola",
    category: "Pergola Structural Design",
    sectors: ["Residential"],
    disciplines: ["Structural"],
    location: "California",
    summary:
      "Structural drawings and a supporting calculation package for a three-post pergola with rafters at 16″ on center.",
    objective:
      "Document a compact attached pergola on only three posts, with the layout, section, connections and framing tied to a supporting structural calculation package.",
    overview: [
      "A residential pergola supported on three posts, documented with a post and grid layout, a building section from site finish to top of roof, connection details and a rafter framing plan.",
      "The drawings were accompanied by a 24-page structural calculation package referencing the 2021 IBC and IRC, ASCE 7-22, the 2022 California Building Code and the 2018 NDS for wood construction.",
    ],
    scope: [
      "Structural general notes",
      "Post and grid layout plan",
      "Section with roof, floor slab and site finish levels",
      "Connection details A, B and C",
      "Rafter framing plan at 16″ o.c.",
      "Structural calculation package (24 pages)",
    ],
    deliverables: [
      "5 structural drawing sheets",
      "Structural calculation report",
    ],
    facts: [
      { label: "Supports", value: "3 posts" },
      { label: "Rafters", value: "16″ on center" },
      { label: "Codes referenced", value: "2021 IBC/IRC, ASCE 7-22, 2022 CBC" },
      { label: "Calculations", value: "24-page package" },
    ],
    packageSheets: 5, calcPages: 24,
    cover: d(pergola5, 1782, 1035, "Rafter framing plan", "Pergola rafter framing plan with rafters at 16 inches on center"),
    drawings: [
      d(pergola5, 1782, 1035, "Rafter framing plan", "Pergola rafter framing plan with rafters at 16 inches on center"),
      d(pergola2, 1433, 1045, "Post & grid layout", "Post and grid layout plan for the three-post pergola"),
      d(pergola3, 1800, 1050, "Section", "Section from site finish level to top of roof"),
      d(pergola4, 1309, 1064, "Connection details", "Pergola connection details A, B and C"),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const projectFilters = [
  "All",
  "Residential",
  "Commercial",
  "Architectural",
  "Civil",
  "Structural",
  "Mechanical",
  "Electrical",
  "Plumbing",
  "Multidisciplinary",
  "Calculations & Reports",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];

/** Three or more disciplines in one package counts as multidisciplinary. */
export const isMultidisciplinary = (p: Project) => p.disciplines.length >= 3;

export function matchesFilter(p: Project, f: ProjectFilter) {
  if (f === "All") return true;
  if (f === "Residential" || f === "Commercial") return p.sectors.includes(f);
  if (f === "Multidisciplinary") return isMultidisciplinary(p);
  if (f === "Calculations & Reports") return (p.calcPages ?? 0) > 0;
  return p.disciplines.includes(f);
}

/** Only filters that have at least one matching project are shown. */
export function availableFilters(list: Project[] = projects): ProjectFilter[] {
  return projectFilters.filter((f) => list.some((p) => matchesFilter(p, f)));
}

export function sheetTotals(list: Project[] = projects) {
  return {
    packageSheets: list.reduce((n, p) => n + p.packageSheets, 0),
    displayed: list.reduce((n, p) => n + p.drawings.length, 0),
    calcPages: list.reduce((n, p) => n + (p.calcPages ?? 0), 0),
  };
}
