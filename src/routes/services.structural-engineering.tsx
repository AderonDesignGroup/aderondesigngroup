import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/structural-engineering")({
  head: () =>
    pageMeta({
      title: "Structural Engineering Services",
      description: "Framing plans, foundations, beam and column layouts, steel and wood connection details, carports, canopies and load-bearing wall modifications.",
      path: "/services/structural-engineering",
    }),
  component: () => <ServiceTemplate service={getService("structural-engineering")} />,
});
