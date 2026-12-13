import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { theme, pagePadX } from "@/lib/theme";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RequirementForm } from "@/components/site/requirement-form";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES, PREBUILD_CITY_SLUGS } from "@/lib/data/service-cities";
import { MATERIAL_PAGE_CONTENT, SPECIAL_MATERIAL_NAMES, resolveMaterialHeroImage } from "@/lib/material-pages";

type PageProps = {
  params: Promise<{ slug: string; application: string; city: string }>;
};

/**
 * Prebuilds every `/materials/<slug>/<application>/<location>` page for
 * PREBUILD_CITY_SLUGS (see that constant for why it's a curated subset of
 * every location, not all of them — crossed against every material
 * application that's ~1,350 pages here instead of ~7,900). Every other
 * location still works, just via the existing on-demand render + hourly
 * `revalidate` below, same as before any of this route had
 * generateStaticParams at all.
 *
 * One entry per material application (every real one from the database,
 * plus the "overview" placeholder city-coverage.tsx links to for a material
 * with none) crossed with every prebuilt location.
 */
export async function generateStaticParams() {
  const [materialApplications, materials] = await Promise.all([
    MaterialRepository.listMaterialApplicationSlugs(),
    MaterialRepository.findAll({ publishedOnly: true }),
  ]);

  const materialsWithApplications = new Set(materialApplications.map((m) => m.materialSlug));
  const entries = [
    ...materialApplications,
    ...materials
      .filter((m) => !materialsWithApplications.has(m.slug))
      .map((m) => ({ materialSlug: m.slug, applicationSlug: "overview" })),
  ];

  return entries.flatMap(({ materialSlug, applicationSlug }) =>
    PREBUILD_CITY_SLUGS.map((city) => ({ slug: materialSlug, application: applicationSlug, city }))
  );
}

export const revalidate = 3600;

/**
 * Resolves `/materials/<material>/<application>/<location>` — the
 * destination for both the Applications chips and the by-country/by-state/
 * by-city links on the material page (components/site/city-coverage.tsx),
 * none of which had a page to land on before this route existed.
 *
 * `applicationSlug` is resolved loosely on purpose: if it doesn't match one
 * of the material's real applications — including the "overview"
 * placeholder the material page passes when it has no applications at all,
 * since Next.js won't allow a sibling [application] and [city] dynamic
 * segment at the same path level — this still renders, just without an
 * application in the heading, rather than 404ing. Only an unknown material
 * or location 404s.
 *
 * `location` is checked against cities first, then states, then countries
 * (the three lists don't share any slug) — this one route segment (still
 * named [city], the original and narrowest level) covers all three levels
 * for the same sibling-dynamic-segment reason as `applicationSlug` above.
 *
 * `materialSlug` falls back the same way /materials/[slug]/page.tsx does
 * (MATERIAL_PAGE_CONTENT, then SPECIAL_MATERIAL_NAMES for GRC/FRP/
 * Terracotta) when there's no database row — this route used to skip that
 * fallback entirely and hard-404 for any material without one, which is why
 * e.g. "GRC Pillars in Indore" 404'd even though /materials/grc itself
 * didn't.
 */
// Every location variant of the same material (up to 146 of them, several
// applications each) needs the identical database row — generateMetadata
// and the page component each call resolve() too, doubling that again.
// Caching findBySlug's result per slug for the lifetime of the process
// turns what was ~2 database round trips per page into one per distinct
// material, total, which is most of why static generation was slow enough
// to blow past Vercel's build time limit.
const materialBySlugCache = new Map<string, ReturnType<typeof MaterialRepository.findBySlug>>();
function findMaterialBySlugCached(slug: string) {
  let pending = materialBySlugCache.get(slug);
  if (!pending) {
    pending = MaterialRepository.findBySlug(slug);
    materialBySlugCache.set(slug, pending);
  }
  return pending;
}

async function resolve(
  materialSlug: string,
  applicationSlug: string,
  locationSlug: string
) {
  const location =
    SERVICE_CITIES.find((c) => c.slug === locationSlug) ??
    SERVICE_STATE_LIST.find((s) => s.slug === locationSlug) ??
    SERVICE_COUNTRIES.find((c) => c.slug === locationSlug);
  if (!location) return null;

  const material = await findMaterialBySlugCached(materialSlug);
  const fallbackName = MATERIAL_PAGE_CONTENT[materialSlug]?.name ?? SPECIAL_MATERIAL_NAMES[materialSlug];
  if (!material && !fallbackName) return null;

  const materialName = material?.name ?? fallbackName!;
  const application = material?.applications.find((a) => a.slug === applicationSlug);
  const entityName = application ? `${materialName} ${application.label}` : materialName;

  // The identical photo the material's own /materials/<slug> page shows —
  // never a different or newly invented one, per request.
  const heroImage = resolveMaterialHeroImage(materialSlug, materialName, material?.heroImage ?? null);

  return { materialName, application, entityName, location, heroImage };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, application, city: locationSlug } = await params;
  const resolved = await resolve(slug, application, locationSlug);
  if (!resolved) return {};

  return buildMetadata({
    title: `${resolved.entityName} in ${resolved.location.name}`,
    description: `Premium ${resolved.entityName} in ${resolved.location.name} by By Devyora. Custom-made to your drawings with lasting quality for residential and commercial projects.`,
    path: `/materials/${slug}/${application}/${locationSlug}`,
  });
}

export default async function MaterialApplicationCityPage({
  params,
}: PageProps) {
  const { slug, application, city: locationSlug } = await params;
  const resolved = await resolve(slug, application, locationSlug);
  if (!resolved) notFound();

  const { materialName, entityName, location, heroImage } = resolved;

  return (
    <main
      style={{
        padding: `clamp(48px, 8vw, 110px) ${pagePadX} clamp(64px, 10vw, 160px)`,
      }}
    >
      <Breadcrumbs
        items={[
          { name: "Products", path: "/materials" },
          { name: materialName, path: `/materials/${slug}` },
          { name: location.name, path: `/materials/${slug}/${application}/${locationSlug}` },
        ]}
      />

      <h1
        style={{
          fontFamily: theme.font.serif,
          fontWeight: 400,
          fontSize: "clamp(36px, 5vw, 64px)",
          lineHeight: 1.02,
          letterSpacing: "-0.015em",
          margin: "0 0 12px",
        }}
      >
        {entityName} in {location.name}
      </h1>
      <p
        style={{
          fontSize: 15,
          color: theme.color.muted,
          maxWidth: "60ch",
          marginBottom: "clamp(32px, 5vw, 56px)",
          lineHeight: 1.55,
        }}
      >
        Looking for premium {entityName} in {location.name}? By Devyora crafts
        custom architectural elements made precisely to your drawings —
        combining refined detailing with durable performance for homes,
        commercial spaces and restoration projects across {location.name}.
      </p>

      {heroImage && (
        <div
          style={{
            width: "100vw",
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
            aspectRatio: "16/9",
            overflow: "hidden",
            position: "relative",
            background: "#F6F4F1",
            marginBottom: "clamp(40px, 6vw, 72px)",
          }}
        >
          <Image
            src={heroImage.url}
            alt={heroImage.alt}
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      )}

      <RequirementForm
        eyebrow={`${entityName} in ${location.name}`}
        description={`Share your drawing, reference image, dimensions or project requirement with By Devyora to discuss ${entityName} in ${location.name}.`}
        idPrefix={`${slug}-${application}-${locationSlug}`}
      />
    </main>
  );
}
