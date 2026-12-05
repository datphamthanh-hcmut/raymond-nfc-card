import { profile } from "@/app/data/profile";
import { cardPath, getPrivateCard } from "@/lib/private-card";

export const dynamic = "force-static";

/** Install-as-app manifest for the card (Raymond on the home screen). */
export async function GET() {
  const home = cardPath();
  const manifest = {
    id: home,
    name: profile.name,
    short_name: profile.nickname,
    description: `Contact card of ${profile.name} (${profile.nickname}).`,
    lang: "en",
    start_url: home,
    scope: `${home}`,
    display: "standalone",
    background_color: "#f7f8f3",
    theme_color: "#172f2c",
    icons: [
      { src: "/assets/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/assets/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],

  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { "Content-Type": "application/manifest+json", "X-Robots-Tag": "noindex" },
  });
}
