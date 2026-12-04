import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Shopify AEO & AI Search Optimisation AU | AEObility",
  description: "Improve how Search and AI platforms read and recommend your Shopify store with product schema, collection structure, and sprints from $495.",
  alternates: {
    canonical: "https://aeobility.com.au/services/aeo/shopify",
  },
  openGraph: {
    title: "Shopify AEO & AI Search Optimisation AU | AEObility",
    description: "Improve how Search and AI platforms read and recommend your Shopify store with product schema, collection structure, and sprints from $495.",
    url: "https://aeobility.com.au/services/aeo/shopify",
    type: "website",
    siteName: "AEObility",
  },
  keywords: [
    "Shopify AEO Australia",
    "Shopify AI Search Marketing",
    "Product Schema Optimisation",
    "Shopify Collection Page Structure",
    "E-commerce AI Search Strategy",
    "Shopify Micro-Sprints Perth"
  ]
};

export default function ShopifyAeoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
