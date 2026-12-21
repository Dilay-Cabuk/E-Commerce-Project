import { Link } from "react-router-dom";


// Weekly Favorite Reusable Card

export default function WeeklyFavoriteCard({ product }) {

    return (
        <article className={`relative overflow-hidden w-full ${product.id === 1 ? "h-[556px]" : "h-[398px]"}`}>
            {/* Responsive Product Image */}
            <picture className="block w-full h-full">
                <source media="(min-width: 64rem)" srcSet={product.desktopImage} />
                <img src={product.mobileImage} alt={product.title} className="w-full h-full object-cover" />
            </picture>
            {/* Product Content Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-[238px] bg-[#2D8BC0]/75 flex flex-col items-start pt-15 pl-[41px] gap-[26px] text-white">
                <h3 className="max-w-48 text-2xl font-bold leading-8 tracking-[0.1px]">{product.title}</h3>
                {/* Explore Items Button */}
                <Link className="w-[198px] h-13 flex justify-center items-center border border-white text-sm font-bold leading-[22px] tracking-[0.2px] rounded-[5px]"
                    to={product.to}>{product.buttonText}</Link>
            </div>

        </article>
    )
}