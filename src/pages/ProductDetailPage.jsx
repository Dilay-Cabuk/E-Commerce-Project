import { useParams } from "react-router-dom";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";

export default function ProductDetailPage() {
    const { id } = useParams();

    return (
        <section className="w-full bg-[#FAFAFA] px-4">

            <div className="flex flex-col w-full max-w-87 md:max-w-126.5 lg:max-w-262.5 mx-auto pt-12 lg:pt-0 lg:flex-row lg:items-start lg:pb-[52px]">

                <div className="w-full lg:w-[48.190476%] lg:shrink-0">
                    <ProductGallery />
                </div>

                <div className="w-full lg:flex-1 min-w-0">
                    <ProductInfo />
                </div>

            </div>

        </section>
    );
}