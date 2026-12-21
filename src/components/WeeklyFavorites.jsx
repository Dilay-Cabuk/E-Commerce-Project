import weekly1Mobile from "../assets/home/weekly-favorites/weekly-1-mobile.webp";
import weekly1Desktop from "../assets/home/weekly-favorites/weekly-1-desktop.webp";
import weekly2Mobile from "../assets/home/weekly-favorites/weekly-2-mobile.webp";
import weekly2Desktop from "../assets/home/weekly-favorites/weekly-2-desktop.webp";
import weekly3Mobile from "../assets/home/weekly-favorites/weekly-3-mobile.webp";
import weekly3Desktop from "../assets/home/weekly-favorites/weekly-3-desktop.webp";
import WeeklyFavoriteCard from "./WeeklyFavoriteCard";

// Weekly Favorites Data

const weeklyFavorites = [
    {
        id: 1,
        title: "Top Product Of the Week",
        mobileImage: weekly1Mobile,
        desktopImage: weekly1Desktop,
        buttonText: "EXPLORE ITEMS",
        to: "/shop"
    },
    {
        id: 2,
        title: "Top Product Of the Week",
        mobileImage: weekly2Mobile,
        desktopImage: weekly2Desktop,
        buttonText: "EXPLORE ITEMS",
        to: "/shop"
    },
    {
        id: 3,
        title: "Top Product Of the Week",
        mobileImage: weekly3Mobile,
        desktopImage: weekly3Desktop,
        buttonText: "EXPLORE ITEMS",
        to: "/shop"
    },
];


export default function WeeklyFavorites() {
    return (
        <section className="flex flex-col items-center gap-[15px] py-6 max-w-[345px] mx-auto w-full
            lg:flex-row lg:max-w-[1185px] lg:py-20 lg:items-start">

            {/* Featured Weekly Product */}
            <WeeklyFavoriteCard product={weeklyFavorites[0]} />

            {/* Additional Weekly Products */}
            <div className="flex flex-col w-full gap-[15px] lg:gap-[22px]">
                {weeklyFavorites.slice(1).map((product) => {
                    return (
                        <WeeklyFavoriteCard
                            key={product.id}
                            product={product}
                        />
                    );
                })}
            </div>

        </section>
    );
}