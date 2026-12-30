import ProductOverview from "../components/ProductOverview";
import ProductDescription from "../components/ProductDescription";
import ProductDetailBestsellers from "../components/ProductDetailBestsellers";

export default function ProductDetailPage() {
    return (
        <>
            <ProductOverview />
            <ProductDescription />
            <ProductDetailBestsellers />
        </>
    );
}