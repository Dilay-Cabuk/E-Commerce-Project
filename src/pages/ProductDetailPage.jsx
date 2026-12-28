import { useParams } from "react-router-dom";
import ProductGallery from "../components/ProductGallery";


export default function ProductDetailPage() {

    const { id } = useParams();

    return (
        <div className="w-full">
            <h1>Product Detail Page {id}</h1>
        </div>
    )
}