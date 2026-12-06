import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { Scales } from "@/components/scales";
import { SectionHeading } from "@/components/section-heading";
import { Subheading } from "@/components/subheading";
import { companies } from "@/constants/experience";
import { site } from "@/constants/site";
import { IconDownload } from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Lakshay Jain has worked and what he built there.",
};

export default function ExperiencePage() {
  return (
    <Container className="min-h-screen px-6 pb-16 md:px-10 md:pt-20">
      <Scales />
      <Heading>Experience</Heading>
      <Subheading>
        Where I&apos;ve worked so far, from building websites to setting up the environments that LLM coding
        agents are evaluated in.
      </Subheading>

      <div className="mt-5 flex px-4">
        <a
          href={site.resume}
          download
          className="bg-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
        >
          <IconDownload size={16} />
          Download Resume
        </a>
      </div>

      <div className="mt-10 space-y-12 px-4">
        {companies.map((company) => (
          <section key={company.name}>
            <h2 className="text-primary text-lg font-semibold tracking-tight md:text-xl">{company.name}</h2>
            <div className="mt-4 space-y-8 border-l border-neutral-200 pl-5">
              {company.roles.map((role) => (
                <article key={role.title} className="relative">
                  <span className="absolute top-2 -left-[25px] h-2 w-2 rounded-full bg-neutral-400" />
                  <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                    <h3 className="font-semibold text-neutral-800">
                      {role.title} <span className="font-normal text-neutral-500">· {role.type}</span>
                    </h3>
                    <p className="text-xs text-neutral-500 md:text-sm">{role.dates}</p>
                  </div>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-600 md:text-base">
                    {role.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap">
                    {role.skills.map((skill) => (
                      <SectionHeading className="mr-3 rounded-sm border bg-neutral-100 p-1" key={skill}>
                        {skill}
                      </SectionHeading>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
