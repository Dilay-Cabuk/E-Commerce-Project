import { useParams } from "react-router-dom";
import ProductGallery from "../components/ProductGallery";

export default function ProductDetailPage() {
    const { id } = useParams();

    return (
        <div className="w-full px-4">
            <div className="flex flex-col w-full max-w-87 md:max-w-126.5 lg:max-w-262.5 mx-auto lg:flex-row">
                <ProductGallery />
            </div>
        </div>
    );
}