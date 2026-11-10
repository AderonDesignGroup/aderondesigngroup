import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/civil-engineering")({
  head: () =>
    pageMeta({
      title: "Civil Engineering Services",
      description: "Site plan drafting, grading and drainage documentation, utility layout coordination and site development drawing packages.",
      path: "/services/civil-engineering",
    }),
  component: () => <ServiceTemplate service={getService("civil-engineering")} />,
});
