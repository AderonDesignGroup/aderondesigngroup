import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SITE, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageMeta({
      title: "Privacy Policy",
      description: "How ADERON Design Group collects, uses, stores and protects contact form data and uploaded project files.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

const sections: [string, string[]][] = [
  ["Information we collect", [
    "When you submit a project inquiry, request a consultation or share feedback, we collect the details you provide: your name, email address, phone number, state, client type, service and project information, your message, and any files you choose to upload.",
    "Like most websites, our hosting provider may automatically record basic technical information such as IP address, browser type and pages visited for security and performance purposes.",
  ]],
  ["How we use your information", [
    "We use your information to respond to your inquiry, prepare quotations, schedule consultations, deliver agreed services and communicate with you about your project.",
    "We do not sell your personal information, and we do not use it for unsolicited marketing.",
  ]],
  ["Uploaded project files", [
    "Drawings, PDFs and other files you upload are stored in private, access-controlled storage. They are not publicly accessible and are only accessed by our team to review your project.",
    "Files are accepted in common drawing and document formats up to 20 MB. Please avoid uploading documents that contain information you do not want us to receive, such as financial account details.",
  ]],
  ["Portfolio content", [
    "Drawings shown in our portfolio are cropped previews. We remove client names, street addresses, signatures, seals and title-block details before publishing.",
  ]],
  ["Retention and security", [
    "We keep inquiry records and files for as long as needed to respond to you and to manage any resulting project, and as required for legitimate business or legal purposes. We use reasonable technical and organizational measures to protect your information.",
  ]],
  ["Your choices", [
    `You can ask us to access, correct or delete your information at any time by emailing ${SITE.email}.`,
  ]],
  ["Changes to this policy", [
    "We may update this policy from time to time. The latest version will always be available on this page.",
  ]],
];

function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy Policy" }]} />
      <article className="container-site max-w-3xl section-y">
        {sections.map(([h, ps]) => (
          <section key={h} className="mb-10">
            <h2 className="text-2xl font-bold text-foreground">{h}</h2>
            {ps.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
        <p className="text-sm text-muted-foreground">
          Questions? Contact us at{" "}
          <a className="text-royal hover:underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>{" "}
          or {SITE.phoneDisplay}.
        </p>
      </article>
    </>
  );
}
