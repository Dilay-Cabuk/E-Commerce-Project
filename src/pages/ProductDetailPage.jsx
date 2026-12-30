import ProductOverview from "../components/ProductOverview";
import ProductDescription from "../components/ProductDescription";
import ProductDetailBestsellers from "../components/ProductDetailBestsellers";
import BrandLogos from "../components/BrandLogos";

export default function ProductDetailPage() {
    return (
        <>
            <ProductOverview />
            <ProductDescription />
            <ProductDetailBestsellers />
            <BrandLogos variant="detail" />
        </>
    );
}