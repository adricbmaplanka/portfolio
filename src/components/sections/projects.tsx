"use client";

import { FEATURED_PROJECT } from "@/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FaExternalLinkAlt } from "react-icons/fa";
import { jura } from "@/lib/fonts";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/ui/animated-section";

export function Projects() {
  const project = FEATURED_PROJECT;

  return (
    <AnimatedSection
      id="projects"
      className="py-24 md:py-32 scroll-mt-24"
      staggerChildren={0.2}
    >
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center">
        <AnimatedItem className="mb-12 text-center">
          <h2
            className={`text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl ${jura.className}`}
          >
            Projects
          </h2>
        </AnimatedItem>

        <AnimatedItem className="w-full max-w-6xl">
          <Card className="gap-0 p-6 md:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Left: Introduction */}
              <div className="flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    className={`text-3xl font-bold tracking-tighter md:text-4xl ${jura.className}`}
                  >
                    {project.title}
                  </h3>
                  <Badge variant="secondary">{project.status}</Badge>
                </div>
                <p className="mt-2 text-muted-foreground">
                  A product by {project.company}
                </p>
                <p className="mt-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                  {project.role}
                </p>
                <p className="mt-6 text-base leading-relaxed md:text-lg">
                  {project.description}
                </p>
                <Button asChild className="mt-8">
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.link.label}
                    <FaExternalLinkAlt className="size-3" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>

              {/* Right: Demo */}
              <figure className="w-full">
                <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted">
                  <video
                    className="h-full w-full object-contain"
                    controls
                    playsInline
                    preload="metadata"
                    poster={project.demo.poster}
                    aria-label={project.demo.label}
                  >
                    <source src={project.demo.src} type={project.demo.type} />
                    Your browser does not support embedded video.{" "}
                    <a href={project.demo.src}>Download the demo</a>.
                  </video>
                </div>
                <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                  22-second autofill demo
                </figcaption>
              </figure>
            </div>

            <Separator className="my-8 md:my-10" />

            <div>
              <h4
                className={`text-xl font-bold tracking-tight md:text-2xl ${jura.className}`}
              >
                {project.build.heading}
              </h4>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                {project.build.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge variant="outline">{tag}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
