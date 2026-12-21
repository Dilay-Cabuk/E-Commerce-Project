import NewCollection from "../components/NewCollection";
import BrandLogos from "../components/BrandLogos";
import WeeklyFavorites from "../components/WeeklyFavorites";
import BestsellerProducts from "../components/BestsellerProducts";

export default function HomePage() {
    return (
        <div>
            {/* New Collection */}
            <NewCollection/>

            {/* Brand Logos */}
            <BrandLogos/>

            {/* Weekly Favorites */}
            <WeeklyFavorites/>

            {/* Bestseller Products */}
            <BestsellerProducts/>
        </div>
    ) 
}