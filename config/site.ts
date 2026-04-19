const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const defaultSiteUrl = `https://ayankumar8777.github.io${basePath}`;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;

export const siteConfig = {
  name: "Ayan | Banking Android Engineer",
  shortName: "Ayan",
  title: "Ayan Kumar Jana | Android Engineer Portfolio",
  description:
    "Android engineer portfolio of Ayan Kumar Jana featuring experience at Standard Chartered, Commonwealth Bank, and Mantra Labs across banking, insurance, payments, and Android product delivery.",
  url: siteUrl,
  basePath,
  email: "work.ayan236@gmail.com",
  location: "Bengaluru, Karnataka, India",
  ogImage: "/og-image.svg",
  release: {
    versionName: "v1.0.0",
    branchName: "release/v1.0.0"
  },
  keywords: [
    "Ayan Kumar Jana",
    "Android Engineer",
    "Android Portfolio",
    "Kotlin Developer",
    "Standard Chartered Android Engineer",
    "Commonwealth Bank Android Developer",
    "Banking App Developer",
    "Jetpack Compose"
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/ayan-kumar-jana-66b551139/",
    github: ""
  }
} as const;
