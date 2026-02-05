import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
}

export const SEO = ({
    title = "IrisAthena | Clinical-Grade AI for Facial & Dental Analysis | Orthodontic & Rhinoplasty Planning",
    description = "Clinical-grade AI facial AND dental analysis for aesthetic medicine, orthodontics, and rhinoplasty planning. The only platform combining 15 facial + 3 dental measurements (midline, gingival, buccal) with IPD-calibrated precision. Trusted by 500+ clinics worldwide.",
    image = "https://irisathena.co/feature-pro.png",
    url,
}: SEOProps) => {
    const location = useLocation();
    const currentUrl = url || `https://irisathena.co${location.pathname}`;

    useEffect(() => {
        // Update Title
        document.title = title;

        // Helper to update meta tags
        const updateMeta = (name: string, content: string, attribute = "name") => {
            let element = document.querySelector(`meta[${attribute}="${name}"]`);
            if (!element) {
                element = document.createElement("meta");
                element.setAttribute(attribute, name);
                document.head.appendChild(element);
            }
            element.setAttribute("content", content);
        };

        // Update Meta Tags
        updateMeta("description", description);
        updateMeta("title", title); // Some crawlers use this

        // Open Graph
        updateMeta("og:title", title, "property");
        updateMeta("og:description", description, "property");
        updateMeta("og:url", currentUrl, "property");
        updateMeta("og:image", image, "property");

        // Twitter
        updateMeta("twitter:title", title, "property");
        updateMeta("twitter:description", description, "property");
        updateMeta("twitter:url", currentUrl, "property");
        updateMeta("twitter:image", image, "property");

        // Canonical
        let canonical = document.querySelector("link[rel='canonical']");
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", currentUrl);

    }, [title, description, image, currentUrl]);

    return null;
};
