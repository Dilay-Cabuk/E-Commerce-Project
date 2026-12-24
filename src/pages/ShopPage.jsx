import ShopHeader from "../components/ShopHeader";
import ShopCategories from "../components/ShopCategories";
import ShopFilter from "../components/ShopFilter";
import ShopProducts from "../components/ShopProducts";
import Pagination from "../components/Pagination";
import BrandLogos from "../components/BrandLogos";



export default function ShopPage() {

    return (
        <div className="w-full">
            <ShopHeader />
            <ShopCategories />
            <ShopFilter />
            <ShopProducts />
            <Pagination />
            <BrandLogos variant="shop"/>
        </div>
    )
}