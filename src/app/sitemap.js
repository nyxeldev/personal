import { SITE_URL } from "@/lib/site";
import { PROJECT_SLUGS } from "@/lib/projects";

// output:"export" build-vaqtida bitta statik faylga aylantirilishini talab qiladi
export const dynamic = "force-static";

export default function sitemap() {
  // Bosh sahifa bitta — bo'lim lentalarini (anchor) alohida URL sifatida
  // kiritmaymiz, qidiruv tizimlari ularni mustaqil sahifa deb hisoblamaydi.
  // Loyiha sahifalari (/projects/[slug]) esa mustaqil route, shu uchun kiritiladi.
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECT_SLUGS.map((slug) => ({
      url: `${SITE_URL}/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
