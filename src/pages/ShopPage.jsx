import ShopHeader from "../components/ShopHeader";
import ShopCategories from "../components/ShopCategories";
import ShopFilter from "../components/ShopFilter";

export default function ShopPage() {

    return (
        <div className="w-full">
            <ShopHeader />
            <ShopCategories />
            <ShopFilter />
        </div>
    )
}