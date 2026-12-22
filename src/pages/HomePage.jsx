import NewCollection from "../components/NewCollection";
import BrandLogos from "../components/BrandLogos";
import WeeklyFavorites from "../components/WeeklyFavorites";
import BestsellerProducts from "../components/BestsellerProducts";
import AboutContent from "../components/AboutContent";
import ServicesContent from "../components/ServicesContent";
import Posts from "../components/Posts";

export default function HomePage() {
    return (
        <div>
            {/* New Collection */}
            <NewCollection />

            {/* Brand Logos */}
            <BrandLogos />

            {/* Weekly Favorites */}
            <WeeklyFavorites />

            {/* Bestseller Products */}
            <BestsellerProducts />

            {/* About Content */}
            <AboutContent />

            {/* Services Content */}
            <ServicesContent />

            {/* Featured Posts */}
            <Posts/>

        </div>
    )
}