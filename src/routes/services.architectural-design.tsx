import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/architectural-design")({
  head: () =>
    pageMeta({
      title: "Architectural Design Services",
      description: "Residential and commercial architectural plans, floor plans, elevations, sections, remodeling and addition drawings, and permit drawing support.",
      path: "/services/architectural-design",
    }),
  component: () => <ServiceTemplate service={getService("architectural-design")} />,
});
