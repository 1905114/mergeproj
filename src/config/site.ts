export const siteConfig = {
    name: process.env.NEXT_PUBLIC_SITE_NAME || "Sri Sidhi Vinaayagar Meditation Academy",
    description: "Discover our curated collection of energized crystals and reiki tools designed to balance your energy and elevate your soul.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://aanmegabalaratna.com",
    ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || "https://aanmegabalaratna.com"}/og.jpg`,
    links: {
        twitter: "https://twitter.com/spiritual",
        github: "https://github.com/spiritual",
    },
};

export type SiteConfig = typeof siteConfig;
