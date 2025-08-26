
import { Metadata } from 'next';
import { MetaDataDetails } from './seo-mata-data-details';

// Define a type for the page-specific metadata object for type safety
type PageMeta = {
    Page: string;
    metaTitle: string;
    metaDescription: string;
    metaKeywords?: string | string[];
    url?: string;
    canonical?: string;
    ogImage?: string;
};

// The centralized helper function
export function generatePageMetadata(pageMeta: PageMeta): Metadata {

    // Use the specific image provided, or fall back to the default
    const imageUrl = pageMeta.ogImage || MetaDataDetails.defaultOgImage;

    return {
        // Basic SEO
        title: pageMeta.metaTitle,
        description: pageMeta.metaDescription,
        keywords: pageMeta.metaKeywords,

        // Robots Tag (you can make this dynamic if needed)
        robots: {
            index: true,
            follow: true,
        },

        // Canonical URL
        alternates: {
            canonical: pageMeta.canonical,
        },

        // Open Graph (for Facebook, LinkedIn, etc.)
        openGraph: {
            title: pageMeta.metaTitle,
            description: pageMeta.metaDescription,
            url: pageMeta.url,
            siteName: MetaDataDetails.siteName,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: pageMeta.metaTitle, // Use the page title as alt text
                },
            ],
            type: 'website',
        },

        // Twitter Card
        twitter: {
            card: 'summary_large_image',
            title: pageMeta.metaTitle,
            description: pageMeta.metaDescription,
            images: [imageUrl], // Twitter can use the same image
        },
    };
}