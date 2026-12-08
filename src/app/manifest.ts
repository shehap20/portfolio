import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shehap El-Din Hussein — Autotronics & SolidWorks CAD",
    short_name: "SHEHAP.ENG",
    description:
      "Engineering portfolio of Shehap El-Din Hussein: SolidWorks 3D CAD, Formula Student suspension & steering prototypes.",
    start_url: "/en",
    display: "standalone",
    background_color: "#0F1012",
    theme_color: "#E11D2E",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
