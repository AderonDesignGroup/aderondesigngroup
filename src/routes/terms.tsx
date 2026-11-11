import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SITE, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageMeta({
      title: "Terms of Use",
      description: "Terms governing use of the ADERON Design Group website, its content, portfolio drawings and inquiry forms.",
      path: "/terms",
    }),
  component: TermsPage,
});

const sections: [string, string][] = [
  ["Use of this website", "This website provides general information about ADERON Design Group and its services. By using it, you agree to these terms."],
  ["No professional advice", "Content on this website is general information only and is not professional architectural or engineering advice for any specific project. A professional relationship begins only when a written agreement is signed."],
  ["Licensing and jurisdiction", `${SITE.licensingNote} Where sealed or stamped documents are required, they are provided only by professionals licensed in the relevant state and engaged for that project.`],
  ["Permits", "Permit approvals are decided solely by the reviewing authority. ADERON Design Group does not guarantee permit approval and is not affiliated with any government agency, municipality or permitting software provider."],
  ["Portfolio drawings", "Drawings shown on this website are cropped previews provided for portfolio purposes only. They are not for construction and may not be copied, reused or relied upon."],
  ["Submissions", "When you submit an inquiry, booking or feedback, you confirm that the information and files you provide are accurate and that you have the right to share them."],
  ["Intellectual property", "Website content, including text, graphics and layouts, belongs to ADERON Design Group or its licensors and may not be reproduced without permission."],
  ["Limitation of liability", "To the fullest extent permitted by law, ADERON Design Group is not liable for any loss arising from use of this website or reliance on its content."],
  ["Changes", "We may update these terms at any time. Continued use of the website means you accept the current version."],
];

function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" crumbs={[{ label: "Terms of Use" }]} />
      <article className="container-site max-w-3xl section-y">
        {sections.map(([h, p]) => (
          <section key={h} className="mb-10">
            <h2 className="text-2xl font-bold text-foreground">{h}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p}</p>
          </section>
        ))}
        <p className="text-sm text-muted-foreground">Contact: {SITE.email} · {SITE.phoneDisplay}</p>
      </article>
    </>
  );
}
