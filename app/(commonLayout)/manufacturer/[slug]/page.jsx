import ManufacturerProductsPage from "@/app/components/Generic/ManufacturerProductsPage";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);
    const displayName = decodedSlug
        .split(/[\s-]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

    return {
        title: `${displayName} Collection | Master Lather`,
        description: `Explore the finest ${displayName} leather goods collection at Master Lather. Premium quality and craftsmanship.`,
    };
}

export default async function ManufacturerPage({ params }) {
    const { slug } = await params;
    return <ManufacturerProductsPage manufacturerSlug={slug} />;
}
