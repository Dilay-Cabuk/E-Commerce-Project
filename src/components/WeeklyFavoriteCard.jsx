import { Link } from "react-router-dom";


// Weekly Favorite Reusable Card

export default function WeeklyFavoriteCard({ product }) {

    return (
        <article className={`relative overflow-hidden w-full ${product.id === 1
            ? "h-[556px] lg:h-[572px] lg:w-[51.56%] lg:shrink-0"
            : product.id === 2
                ? "h-[398px] lg:h-[289px]"
                : "h-[398px] lg:h-[261px]"
            }`}>

            {/* Responsive Product Image */}
            <picture className="block w-full h-full">
                <source media="(min-width: 64rem)" srcSet={product.desktopImage} />
                <img src={product.mobileImage} alt={product.title} className="w-full h-full object-cover" />
            </picture>
            {/* Product Content Overlay */}
            <div className={`absolute bottom-0 left-0 w-full h-[238px] bg-[#2D8BC0]/75 flex flex-col items-start pt-15 pl-[41px] gap-[26px] text-white
            ${product.id === 1 ? "lg:w-[420px] lg:h-[238px] lg:pl-[66px] lg:pt-15 lg:gap-5"
                    : product.id === 2
                        ? "lg:w-[347px] lg:h-[173px] lg:pl-9 lg:pt-10 lg:gap-[22px]"
                        : "lg:w-[360px] lg:h-[153px] lg:pl-9 lg:pt-7 lg:gap-5"}`}>
                <h3 className={`max-w-48 text-2xl font-bold leading-8 tracking-[0.1px] ${product.id === 1 ? "" : "lg:max-w-65 lg:text-xl lg:font-normal lg:leading-[30px] lg:tracking-[0.2px]"}`}>{product.title}</h3>
                {/* Explore Items Button */}
                <Link className="w-[198px] h-13 flex justify-center items-center border border-white text-sm font-bold leading-[22px] tracking-[0.2px] rounded-[5px]"
                    to={product.to}>{product.buttonText}</Link>
            </div>
        </article>
    )
}