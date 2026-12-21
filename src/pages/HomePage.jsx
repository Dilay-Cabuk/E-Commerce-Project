import NewCollection from "../components/NewCollection";
import BrandLogos from "../components/BrandLogos";
import WeeklyFavorites from "../components/WeeklyFavorites";


export default function HomePage() {
    return (
        <div>
            {/* New Collection */}
            <NewCollection/>

            {/* Brand Logos */}
            <BrandLogos/>

            {/* Weekly Favorites */}
            <WeeklyFavorites/>
        </div>
    ) 
}