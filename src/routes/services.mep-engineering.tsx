import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/mep-engineering")({
  head: () =>
    pageMeta({
      title: "MEP Engineering Services",
      description: "Mechanical HVAC, electrical power and lighting, and plumbing supply and drainage layouts, schedules and system coordination.",
      path: "/services/mep-engineering",
    }),
  component: () => <ServiceTemplate service={getService("mep-engineering")} />,
});
