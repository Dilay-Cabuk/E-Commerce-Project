import { Link } from "react-router-dom";



// Reusable Product Card

export default function ProductCard({ product, variant = "home" }) {

    const isShop = variant === "shop";

    return (

        <article className={`flex flex-col w-full bg-white ${isShop ? "max-w-[348px] lg:max-w-[239px]" : "max-w-[295px] lg:max-w-[183px]"}`}>
            <Link to={`/product/${product.id}`} className="flex flex-col w-full">
                {/* Product Image */}
                {product.mobileImage && (
                    <img src={product.mobileImage} alt={product.mobileAlt} className="w-full h-[427px] object-cover lg:hidden" />
                )}
                <img src={product.image} alt={product.alt || product.title} className={`w-full object-cover ${isShop ? "h-[427px] lg:h-[300px]" : "h-90 lg:h-[238px]"} ${product.mobileImage ? "hidden lg:block" : ""}`} />
                {/* Product Details */}
                <div className={`flex flex-col items-center gap-2.5 pt-[25px] px-[25px] pb-[35px] w-full ${isShop ? "" : "lg:px-3"}`}>
                    <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-text">{product.title}</h3>
                    <p className="text-sm font-bold leading-6 tracking-[0.2px] text-secondary text-center">{product.category}</p>
                    {/* Product Prices */}
                    <div className={`flex items-center gap-[5px] py-[5px] ${isShop ? "px-[3px]" : ""}`}>
                        <span className="text-base font-bold leading-6 tracking-[0.1px] text-[#BDBDBD]">${product.originalPrice}</span>
                        <span className="text-base font-bold leading-6 tracking-[0.1px] text-[#23856D]">${product.discountedPrice}</span>
                    </div>
                    {/* Product Colors */}
                    {isShop && (
                        <div className="flex items-center gap-1.5">
                            <span className="size-4 rounded-full bg-[#23A6F0]"></span>
                            <span className="size-4 rounded-full bg-[#23856D]"></span>
                            <span className="size-4 rounded-full bg-[#E77C40]"></span>
                            <span className="size-4 rounded-full bg-[#252B42] lg:bg-[#23856D]"></span>
                        </div>
                    )}
                </div>
            </Link>
        </article>
    )
}