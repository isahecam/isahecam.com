import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ShadcnRegistry3 } from "@/components/og/shadcn-registry-3";
import { SITE_INFO } from "@/config/site";
import { routing } from "@/i18n/routing";

export const alt = `${SITE_INFO.displayName} — ${SITE_INFO.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori only decodes PNG, JPEG and GIF, so the OG uses a PNG copy of the avatar.
const [avatar, outfitRegular, outfitBold] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/images/isahecam-avatar-og.png"), "base64"),
  readFile(join(process.cwd(), "src/assets/fonts/outfit-latin-400-normal.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/outfit-latin-700-normal.ttf")),
]);

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });

  return new ImageResponse(
    <ShadcnRegistry3
      title={t("title")}
      credit={new URL(SITE_INFO.url).host}
      ghost={SITE_INFO.username}
      logo={`data:image/png;base64,${avatar}`}
    />,
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfitRegular, style: "normal", weight: 400 },
        { name: "Outfit", data: outfitBold, style: "normal", weight: 700 },
      ],
    },
  );
}
