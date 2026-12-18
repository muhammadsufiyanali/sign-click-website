import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/site/Section";
import ProjectGallery from "@/components/site/ProjectGallery";
import { getProjects } from "@/lib/data";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Project Portfolio",
  description: "Signage, 3D letters, branch branding, ACM cladding, vehicle branding, acrylic displays and printing projects by Sign Click Graphix.",
  alternates: { canonical: "/portfolio" },
};

export default async function Portfolio() {
  const [s, projects] = await Promise.all([getSettings(), getProjects()]);
  return (
    <>
      <PageHero title="Our project portfolio" eyebrow="Selected work" text={s.portfolioNote} image="/images/projects/salt-entrance-signage.jpg" crumbs={[{ label: "Portfolio" }]} />
      <section className="py-24">
        <div className="container-x">
          <ProjectGallery projects={projects} syncUrl />
        </div>
      </section>
      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
